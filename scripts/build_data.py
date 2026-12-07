"""Convert the Excel workbooks in data/ into site/assets/data.js.

Run:  python scripts/build_data.py
Needs: pip install openpyxl

Sources
  data/evidence_tables.xlsx  - evidence map, strengths & weaknesses, references
  data/site_content.xlsx     - page text, method explanations, chart inputs
"""
import json
import re
import urllib.parse
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
EVIDENCE = ROOT / "data" / "evidence_tables.xlsx"
CONTENT = ROOT / "data" / "site_content.xlsx"
OUT = ROOT / "site" / "assets" / "data.js"


def rows(ws):
    """Rows as lists of cleaned strings, trailing empty cells dropped."""
    out = []
    for r in ws.iter_rows(values_only=True):
        vals = ["" if v is None else str(v).strip() for v in r]
        while vals and vals[-1] == "":
            vals.pop()
        out.append(vals)
    return out


def find_sheet(wb, *keywords):
    for ws in wb.worksheets:
        if all(k.lower() in ws.title.lower() for k in keywords):
            return ws
    raise KeyError(f"No sheet containing {keywords} in {[w.title for w in wb.worksheets]}")


def num(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


# ---------------------------------------------------------------- references
def load_references(wb, extra_links):
    rs = rows(find_sheet(wb, "reference"))
    header = rs[0]
    idx = {h: i for i, h in enumerate(header)}
    refs = []
    for r in rs[1:]:
        if not r or not r[0]:
            continue
        g = lambda col: r[idx[col]] if idx.get(col, 99) < len(r) else ""
        doi = g("DOI")
        if doi and not doi.startswith("http"):
            doi = "https://doi.org/" + doi.split("doi.org/")[-1]
        rid = g("ID")
        if doi:
            link, label = doi, "Abstract"
        elif rid in extra_links:
            link, label = extra_links[rid]
        elif g("Source type").lower().startswith(("project document", "own draft")):
            link, label = "", ""
        else:
            q = re.sub(r"\[.*?\]", "", g("Full reference"))[:220]
            link = "https://scholar.google.com/scholar?q=" + urllib.parse.quote(q)
            label = "Search"
        year = g("Year")
        refs.append({
            "id": rid,
            "cite": g("Short cite"),
            "full": g("Full reference"),
            "year": year[:4] if year else "",
            "hazard": g("Hazard modelled"),
            "model": g("Type of model used"),
            "scale": g("Scale of effect"),
            "family": g("Method family"),
            "source": g("Source type"),
            # "Flag or note" holds private working notes: deliberately not published
            "link": link,
            "linkLabel": label,
        })
    return refs


def make_linkifier(refs):
    """Split free text into plain parts and reference citations."""
    by_base = {}
    for ref in refs:
        cite = ref["cite"]
        m = re.match(r"^(.*?)\s*\((.*)\)\s*$", cite)
        base, qual = (m.group(1), m.group(2)) if m else (cite, "")
        by_base.setdefault(base, []).append((qual.lower(), ref["id"]))
    bases = sorted(by_base, key=len, reverse=True)
    pattern = re.compile(r"(?<![\w-])(" + "|".join(re.escape(b) for b in bases) + r")(?![\w])")

    def pick(base, after):
        cands = by_base[base]
        window = after[:40].lower()
        if len(cands) == 1 and re.search(r"\d", base):
            return cands[0][1]
        for qual, rid in cands:
            words = [w for w in re.split(r"[\s,]+", qual) if len(w) > 2]
            if words and any(w in window for w in words):
                return rid
        # A bare name without a year (e.g. "HAZUS") only links when its qualifier follows
        if not re.search(r"\d", base):
            return None
        return cands[0][1]

    def linkify(text):
        parts, pos = [], 0
        for m in pattern.finditer(text):
            if m.start() > pos:
                parts.append({"t": text[pos:m.start()]})
            rid = pick(m.group(1), text[m.end():])
            parts.append({"t": m.group(1), "ref": rid} if rid else {"t": m.group(1)})
            pos = m.end()
        if pos < len(text):
            parts.append({"t": text[pos:]})
        return parts

    return linkify


# ---------------------------------------------------------------- evidence map
def load_evidence_map(wb, linkify):
    rs = rows(find_sheet(wb, "evidence map"))
    header = rs[0][:6]
    main, counts, note = [], None, ""
    i = 1
    while i < len(rs):
        r = rs[i]
        if r and r[0].lower().startswith("count of papers"):
            counts = {"title": r[0], "header": rs[i + 1], "rows": []}
            for r2 in rs[i + 2:]:
                if not r2 or not r2[0]:
                    continue
                if len(r2) == 1:
                    note = r2[0]
                    continue
                counts["rows"].append([r2[0]] + [int(float(v)) if num(v) is not None else v for v in r2[1:]])
            break
        if r and r[0]:
            cells = []
            for v in (r + [""] * 6)[1:6]:
                if not v or v.lower() == "no study in library":
                    cells.append(None)
                else:
                    cells.append([linkify(item.strip()) for item in v.split(";") if item.strip()])
            main.append({"method": r[0], "cells": cells})
        i += 1
    return {"header": header, "rows": main, "counts": counts, "countsNote": note}


# ---------------------------------------------------------------- strengths
def load_strengths(wb, linkify):
    rs = rows(find_sheet(wb, "strength"))
    header = rs[0]
    out = []
    for r in rs[1:]:
        if not r or not r[0]:
            continue
        r = r + [""] * (len(header) - len(r))
        cells = []
        for h, v in zip(header[1:], r[1:]):
            m = re.match(r"^(Strong|Partly|Weak|Not covered)\s*(?:\((.*)\))?\s*$", v, re.S)
            if m:
                cells.append({"rating": m.group(1), "why": linkify(m.group(2) or "")})
            else:
                cells.append({"rating": "", "why": linkify(v)})
        out.append({"method": r[0], "cells": cells})
    return {"header": header, "rows": out}


def load_not_added(wb):
    try:
        rs = rows(find_sheet(wb, "not added"))
    except KeyError:
        return []
    return [{"ref": r[0], "why": r[1] if len(r) > 1 else ""} for r in rs[1:] if r and r[0]]


# ---------------------------------------------------------------- site content
def load_content(wb, linkify):
    text = {r[0]: (r[1] if len(r) > 1 else "") for r in rows(wb["Text"])[1:] if r and r[0]}

    methods = []
    for r in rows(wb["Methods"])[1:]:
        if not r or not r[0]:
            continue
        r = r + [""] * 8
        methods.append({
            "id": r[0], "name": r[1],
            "aliases": [a.strip() for a in r[2].split(";") if a.strip()],
            "plain": r[3], "strength": r[4], "weakness": r[5],
            "example": linkify(r[6]), "fit": r[7] or "all",
        })

    scope = []
    for r in rows(wb["Scope chart"])[1:]:
        if len(r) >= 5 and num(r[2]) is not None:
            scope.append({"id": r[0], "label": r[1], "y": num(r[2]), "x0": num(r[3]), "x1": num(r[4])})

    mrows = rows(wb["Hazard matrix"])
    matrix = {"hazards": mrows[0][2:], "rows": [
        {"id": r[0], "label": r[1], "values": r[2:]} for r in mrows[1:] if r and r[0]]}

    tree = []
    for r in rows(wb["Decision tree"])[1:]:
        if not r or not r[0]:
            continue
        r = r + [""] * 7
        tree.append({"id": r[0], "parent": r[1], "answer": r[2], "label": r[3],
                     "kind": r[4], "method": r[5], "fit": r[6]})
    finder = load_finder(wb)
    return text, methods, scope, matrix, tree, finder


def load_column_help(wb):
    if "Column help" not in wb.sheetnames:
        return {}
    out = {}
    for r in rows(wb["Column help"])[1:]:
        if len(r) >= 2 and r[0] and r[1]:
            out[r[0]] = {"what": r[1], "why": r[2] if len(r) > 2 else ""}
    return out


def load_explainer(wb, linkify):
    """Method family tree, the step-by-step ladder and the side tracks."""
    out = {"families": [], "ladder": [], "side": []}
    if "Method families" in wb.sheetnames:
        for r in rows(wb["Method families"])[1:]:
            if not r or not r[0] or (len(r) < 3):
                continue
            r = r + [""] * 7
            if not r[2]:
                continue
            out["families"].append({"id": r[0], "parent": r[1], "label": r[2], "desc": r[3],
                                    "best": r[4], "colour": r[5] or "grey", "method": r[6]})
    if "Method ladder" in wb.sheetnames:
        for r in rows(wb["Method ladder"])[1:]:
            if len(r) >= 4 and num(r[0]) is not None:
                r = r + [""] * 6
                out["ladder"].append({"step": int(num(r[0])), "name": r[1], "method": r[2], "adds": r[3],
                                      "diff": r[4], "example": r[5]})
    if "Method side tracks" in wb.sheetnames:
        for r in rows(wb["Method side tracks"])[1:]:
            if len(r) >= 3 and r[0] and r[2]:
                r = r + [""] * 5
                out["side"].append({"name": r[0], "method": r[1], "adds": r[2], "diff": r[3], "example": r[4]})
    return out


def load_finder(wb):
    """Questions + per-method scores (sheet 'Method finder') and data needs (sheet 'Finder data')."""
    if "Method finder" not in wb.sheetnames:
        return None
    rs = rows(wb["Method finder"])
    ids = rs[0][4:]
    questions = []
    for r in rs[1:]:
        if len(r) < 3 or not r[0] or not r[2]:
            continue
        r = r + [""] * (4 + len(ids) - len(r))
        if not questions or questions[-1]["q"] != r[0]:
            questions.append({"q": r[0], "type": (r[1] or "multi").lower(), "options": []})
        questions[-1]["options"].append({
            "label": r[2], "hint": r[3],
            "scores": {m: (num(v) or 0) for m, v in zip(ids, r[4:4 + len(ids)])},
        })
    data = []
    if "Finder data" in wb.sheetnames:
        dr = rows(wb["Finder data"])
        dids = dr[0][4:]
        for r in dr[1:]:
            if len(r) < 2 or not r[0] or not any(v.strip().lower() == "x" for v in r[4:]):
                continue
            data.append({"label": r[0], "needed": [m for m, v in zip(dids, r[4:]) if v.strip().lower() == "x"]})
    return {"questions": questions, "data": data}


def main():
    ev = openpyxl.load_workbook(EVIDENCE, data_only=True)
    ct = openpyxl.load_workbook(CONTENT, data_only=True)

    extra = {}
    if "Extra links" in ct.sheetnames:
        for r in rows(ct["Extra links"])[1:]:
            if len(r) >= 2 and r[0].startswith("R") and r[1].startswith("http"):
                extra[r[0]] = (r[1], r[2] if len(r) > 2 and r[2] else "Link")

    refs = load_references(ev, extra)
    linkify = make_linkifier(refs)
    text, methods, scope, matrix, tree, finder = load_content(ct, linkify)

    data = {
        "text": text,
        "textRich": {k: linkify(v) for k, v in text.items() if any(p.get("ref") for p in linkify(v))},
        "methods": methods,
        "scope": scope,
        "matrix": matrix,
        "tree": tree,
        "finder": finder,
        "explainer": load_explainer(ct, linkify),
        "columnHelp": load_column_help(ct),
        "evidenceMap": load_evidence_map(ev, linkify),
        "strengths": load_strengths(ev, linkify),
        "references": refs,
        "notAdded": load_not_added(ev),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}: {len(refs)} references, {len(methods)} methods, "
          f"{len(data['evidenceMap']['rows'])} evidence-map rows")


if __name__ == "__main__":
    main()
