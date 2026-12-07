/* ReSURE2 evidence site. All content comes from assets/data.js,
   which scripts/build_data.py generates from the Excel files in data/. */
(function () {
  "use strict";
  const D = window.SITE_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const SVGNS = "http://www.w3.org/2000/svg";

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null) el.append(k instanceof Node ? k : document.createTextNode(k));
    return el;
  }
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null) el.append(k instanceof Node ? k : document.createTextNode(k));
    return el;
  }
  const norm = (t) => (t || "").toLowerCase().replace(/[^a-z0-9]/g, "");

  /* ---------- lookups ---------- */
  const refById = Object.fromEntries(D.references.map((r) => [r.id, r]));
  const methodById = Object.fromEntries(D.methods.map((m) => [m.id, m]));
  const aliasMap = {};
  D.methods.forEach((m) => [m.name, ...m.aliases].forEach((a) => (aliasMap[norm(a)] = m.id)));
  const methodIdFor = (name) => aliasMap[norm(name)] || null;

  /* ---------- text ---------- */
  const T = D.text || {};
  const setText = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    const rich = (D.textRich || {})[key];
    if (rich) el.replaceChildren(richText(rich)); else el.textContent = T[key] || "";
  };
  [["site-title", "site_title"], ["site-subtitle", "site_subtitle"], ["status-note", "status_note"], ["intro", "intro"],
   ["scope-title", "scope_title"], ["scope-caption", "scope_caption"], ["tree-title", "tree_title"], ["tree-caption", "tree_caption"],
   ["matrix-title", "matrix_title"], ["matrix-caption", "matrix_caption"], ["footer", "footer"],
   ["methods-title", "methods_title"], ["methods-intro", "methods_intro"], ["families-title", "families_title"], ["families-caption", "families_caption"],
   ["ladder-title", "ladder_title"], ["ladder-caption", "ladder_caption"], ["ladder-example", "ladder_example"], ["side-title", "side_title"]].forEach(([i, k]) => setText(i, k));
  if (T.site_title) document.title = T.site_title;

  /* ---------- rich text with citation buttons ---------- */
  function richText(parts) {
    const frag = document.createDocumentFragment();
    (parts || []).forEach((p) => {
      if (p.ref && refById[p.ref]) {
        frag.append(h("a", { class: "cite", href: "#ref-" + p.ref, role: "button", title: refById[p.ref].full,
          onclick: (e) => { e.preventDefault(); e.stopPropagation(); openRef(p.ref); } }, p.t));
      } else frag.append(p.t);
    });
    return frag;
  }
  function methodButton(label, id, cls) {
    if (!id) return h("span", { class: cls || "" }, label);
    return h("button", { class: (cls || "linkish") + " mbtn", type: "button", onclick: () => openMethod(id) }, label);
  }

  /* ---------- drawer ---------- */
  const drawer = $("#drawer"), body = $("#drawer-body"), backdrop = $("#drawer-backdrop");
  let lastFocus = null, history = [];
  function showDrawer(content) {
    body.replaceChildren(content);
    if (!drawer.classList.contains("open")) lastFocus = document.activeElement;
    drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); backdrop.hidden = false;
    $("#drawer-close").focus();
  }
  function closeDrawer() {
    drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); backdrop.hidden = true;
    document.querySelectorAll(".scope-bar.on").forEach((b) => b.classList.remove("on"));
    history = [];
    if (lastFocus) lastFocus.focus();
  }
  $("#drawer-close").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer(); });

  const RATING_CLASS = { "best fit": "r-best", "applicable": "r-applicable", "less natural": "r-less" };
  const ratingClass = (v) => RATING_CLASS[(v || "").toLowerCase()] || "r-needs";
  const FIT_TEXT = { all: "All hazards", sudden: "Sudden events (flood, storm)", slow: "Slow-onset or supply shortage (drought, heat)", flood: "Flood only" };

  function countFor(id) {
    const c = D.evidenceMap.counts;
    if (!c) return null;
    const row = c.rows.find((r) => methodIdFor(r[0]) === id);
    return row ? row[row.length - 1] : null;
  }

  function openMethod(id) {
    const m = methodById[id];
    if (!m) return;
    history = [{ type: "method", id }];
    document.querySelectorAll(".scope-bar").forEach((b) => b.classList.toggle("on", b.dataset.id === id));
    const mrow = D.matrix.rows.find((r) => r.id === id);
    const n = countFor(id);
    const dl = h("dl", {},
      h("dt", {}, "In plain words"), h("dd", { class: "plain" }, m.plain),
      h("dt", {}, "Strength"), h("dd", {}, m.strength),
      h("dt", {}, "Weakness"), h("dd", {}, m.weakness),
      m.example && m.example.length ? [h("dt", {}, m.example.length > 2 ? "Examples" : "Example"), h("dd", {}, richText(m.example))] : null,
      mrow ? [h("dt", {}, "Fit by hazard"), h("dd", {}, h("div", { class: "fitrow" },
        D.matrix.hazards.map((hz, i) => h("span", { class: ratingClass(mrow.values[i]) }, `${hz}: ${mrow.values[i]}`))))] : null,
      n != null ? [h("dt", {}, "Studies in my library"), h("dd", {}, `${n} `, h("a", { href: "#evidence", onclick: closeDrawer }, "see evidence map"))] : null
    );
    showDrawer(h("div", {}, h("p", { class: "kicker" }, "Method"), h("h3", { id: "drawer-title" }, m.name), dl));
  }

  function openRef(rid) {
    const r = refById[rid];
    if (!r) return;
    const prev = history.length && history[history.length - 1].type === "method" ? history[history.length - 1] : null;
    const back = prev ? h("button", { class: "linkish back", type: "button", onclick: () => openMethod(prev.id) }, `← Back to ${methodById[prev.id].name}`) : null;
    const field = (k, v) => (v ? [h("dt", {}, k), h("dd", {}, v)] : null);
    const link = r.link ? h("a", { class: "btn" + (r.linkLabel === "Search" ? " search" : ""), href: r.link, target: "_blank", rel: "noopener" },
      r.linkLabel === "Search" ? "Search for this reference ↗" : r.linkLabel === "Abstract" ? "Read the abstract ↗" : r.linkLabel + " ↗") : null;
    showDrawer(h("div", {}, back, h("p", { class: "kicker" }, "Reference"), h("h3", { id: "drawer-title" }, r.cite),
      h("dl", {}, field("Full reference", r.full), field("Hazard modelled", r.hazard), field("Model used", r.model),
        field("Scale of effect", r.scale), field("Method family", r.family), field("Source type", r.source)),
      link,
      h("p", {}, h("a", { href: "#ref-" + r.id, onclick: () => { closeDrawer(); flashRow(r.id); } }, "Show in reference list"))));
    if (prev) history.push({ type: "ref", id: rid });
  }
  function flashRow(id) {
    const row = document.getElementById("ref-" + id);
    if (!row) { $("#ref-search").value = ""; $("#ref-family").value = ""; renderRefs(); }
    setTimeout(() => { const r = document.getElementById("ref-" + id); if (r) { r.classList.remove("flash"); void r.offsetWidth; r.classList.add("flash"); } }, 50);
  }

  /* ---------- overview tiles ---------- */
  (function tiles() {
    const c = D.evidenceMap.counts;
    const total = c ? c.rows[c.rows.length - 1].slice(-1)[0] : D.references.length;
    const items = [
      [total, "papers in the evidence map"],
      [D.evidenceMap.rows.length, "method families mapped"],
      [D.methods.length, "methods explained"],
      [D.matrix.hazards.length, "hazards compared"],
    ];
    $("#tiles").append(...items.map(([n, l]) => h("div", { class: "tile" }, h("div", { class: "num" }, String(n)), h("div", { class: "lbl" }, l))));
  })();


  /* ---------- methods explained: family tree ---------- */
  function fitToWidth(box, width, height) {
    const outer = box.parentElement;
    function fit() {
      const k = Math.max(0.8, Math.min(1, outer.clientWidth / width));
      box.style.transform = `scale(${k})`; box.style.transformOrigin = "0 0";
      box.style.marginBottom = `${(k - 1) * height}px`;
      box.style.marginRight = `${(k - 1) * width}px`;
    }
    fit(); window.addEventListener("resize", fit);
  }
  (function families() {
    const E = D.explainer, box = $("#families");
    if (!E || !E.families.length || !box) { const sec = $("#methods .card"); if (sec && !(E && E.families.length)) sec.remove(); return; }
    const nodes = E.families, kids = {};
    nodes.forEach((n) => (kids[n.id] = []));
    nodes.forEach((n) => { if (n.parent && kids[n.parent]) kids[n.parent].push(n); });
    const root = nodes.find((n) => !n.parent);
    const COLX = [0, 236, 494], COLW = [196, 218, 196], LEAFX = 740, LEAFW = 390, LH = 98, GAP = 10, GROUP = 14, NH = 66;
    let y = 4;
    (function place(n, depth, fam) {
      n.depth = depth; n.fam = depth === 1 ? n : fam;
      const ch = kids[n.id];
      if (!ch.length) { n.x = LEAFX; n.w = LEAFW; n.h = LH; n.yc = y + LH / 2; y += LH + GAP; return; }
      ch.forEach((c) => place(c, depth + 1, depth === 0 ? null : n.fam));
      if (depth === 1) y += GROUP;
      n.x = COLX[Math.min(depth, 2)]; n.w = COLW[Math.min(depth, 2)]; n.h = depth === 0 ? 104 : NH;
      n.yc = (ch[0].yc + ch[ch.length - 1].yc) / 2;
    })(root, 0, null);
    const width = LEAFX + LEAFW + 4, height = y - GROUP;
    box.style.width = width + "px"; box.style.height = height + "px";
    const svg = s("svg", { width, height, "aria-hidden": "true" });
    nodes.forEach((n) => {
      if (!n.parent) return;
      const p = nodes.find((q) => q.id === n.parent);
      const px = p.x + p.w, mx = px + 22;
      svg.append(s("path", { class: "edge c-" + (p.parent ? n.colour || "grey" : "grey"), d: `M${px},${p.yc} H${mx} V${n.yc} H${n.x}` }));
    });
    box.append(svg);
    nodes.forEach((n) => {
      const style = `left:${n.x}px;top:${n.yc - n.h / 2}px;width:${n.w}px;height:${n.h}px`;
      const leaf = !kids[n.id].length;
      if (leaf) {
        const inner = [h("strong", {}, n.label), h("span", { class: "d" }, n.desc), n.best ? h("em", { class: "b" }, "Best for: " + n.best) : null];
        box.append(n.method && methodById[n.method]
          ? h("button", { class: `fnode leaf c-${n.colour} mbtn`, style, type: "button", title: "Click for more detail", onclick: () => openMethod(n.method) }, inner)
          : h("div", { class: `fnode leaf c-${n.colour}`, style }, inner));
      } else {
        box.append(h("div", { class: `fnode ${n.depth === 0 ? "root" : "group"} c-${n.colour}`, style },
          h("strong", {}, n.label), n.desc ? h("span", { class: "d" }, n.desc) : null));
      }
    });
    fitToWidth(box, width, height);
  })();

  /* ---------- methods explained: ladder ---------- */
  (function ladder() {
    const E = D.explainer, ol = $("#ladder");
    if (!E || !ol) return;
    const nameBtn = (name, id) => (id && methodById[id] ? h("button", { class: "linkish mbtn", type: "button", onclick: () => openMethod(id) }, name) : h("span", {}, name));
    E.ladder.forEach((st) => ol.append(h("li", {},
      h("span", { class: "step" }, String(st.step)),
      h("div", { class: "lm" }, h("div", { class: "name" }, nameBtn(st.name, st.method)), h("div", { class: "adds" }, st.step === 1 ? "Starts with: " : "Adds: ", h("strong", {}, st.adds))),
      h("div", { class: "ld" }, st.diff),
      h("div", { class: "lx" }, h("span", { class: "tag" }, "In the example"), st.example))));
    const side = $("#side");
    E.side.forEach((st) => side.append(h("div", { class: "sidebox" },
      h("div", { class: "name" }, nameBtn(st.name, st.method)),
      h("div", { class: "adds" }, "Adds: ", h("strong", {}, st.adds)),
      h("p", {}, st.diff), h("p", { class: "lx" }, h("span", { class: "tag" }, "In the example"), st.example))));
    if (!E.side.length) $("#side-title").remove();
  })();

  /* ---------- scope chart ---------- */
  (function scope() {
    const W = 860, H = 660, L = 120, R = 840, TOP = 70, BOT = 560;
    const x = (v) => L + ((v - 0.1) / (5.05 - 0.1)) * (R - L);
    const ys = D.scope.map((d) => d.y);
    const ymax = Math.max(10, ...ys);
    const y = (v) => BOT - 30 - (v / ymax) * (BOT - 30 - TOP - 30);
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": T.scope_title || "Methods by scale and complexity" });
    svg.append(s("defs", {}, s("marker", { id: "arw", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "9", markerHeight: "9", orient: "auto-start-reverse" },
      s("path", { d: "M0,0 L10,5 L0,10 z", fill: "#1d2733" }))));
    svg.append(s("line", { class: "axis-line", x1: L, y1: BOT, x2: R + 10, y2: BOT, "marker-end": "url(#arw)" }));
    svg.append(s("line", { class: "axis-line", x1: L, y1: BOT, x2: L, y2: TOP - 30, "marker-end": "url(#arw)" }));
    [[1, ["Asset/", "local"]], [2, ["City"]], [3, ["Regional/", "National"]], [4, ["Global"]]].forEach(([v, lines]) => {
      svg.append(s("line", { x1: x(v), x2: x(v), y1: BOT, y2: BOT + 8, stroke: "#1d2733", "stroke-width": 2 }));
      const t = s("text", { class: "axis-label", x: x(v), y: BOT + 32, "text-anchor": "middle" });
      lines.forEach((ln, i) => t.append(s("tspan", { x: x(v), dy: i ? 22 : 0 }, ln)));
      svg.append(t);
    });
    svg.append(s("text", { class: "axis-label", transform: `translate(${L - 40},${(TOP + BOT) / 2}) rotate(-90)`, "text-anchor": "middle", "font-size": 19 }, "Economy complexity"));
    svg.append(s("text", { class: "axis-label", x: (L + R) / 2, y: H - 6, "text-anchor": "middle", "font-size": 15, fill: "#66757a", "font-style": "italic" }, "Spatial scale"));

    D.scope.forEach((d) => {
      const x0 = x(d.x0), x1 = x(d.x1), yc = y(d.y), bh = 32;
      const g = s("g", { class: "scope-bar", tabindex: "0", role: "button", "data-id": d.id, "aria-label": `${d.label}: show explanation` });
      g.append(s("title", {}, `${d.label}: click for an explanation`));
      g.append(s("rect", { class: "bar", x: x0, y: yc - bh / 2, width: x1 - x0, height: bh }));
      g.append(s("text", { x: (x0 + x1) / 2 - 11, y: yc + 6, "text-anchor": "middle" }, d.label));
      g.append(s("rect", { class: "mark", x: x1 - 22, y: yc - bh / 2, width: 22, height: bh }));
      g.append(s("text", { class: "i", x: x1 - 11, y: yc + 5, "text-anchor": "middle" }, "i"));
      const open = () => openMethod(d.id);
      g.addEventListener("click", open);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      svg.append(g);
    });
    $("#scope-chart").append(svg);
  })();

  /* ---------- decision tree ---------- */
  (function tree() {
    const nodes = D.tree, byId = {}, kids = {};
    nodes.forEach((n) => { byId[n.id] = n; kids[n.id] = []; });
    nodes.forEach((n) => { if (n.parent && kids[n.parent]) kids[n.parent].push(n); });
    const root = nodes.find((n) => !n.parent);
    if (!root) return;
    const COL = 198, BW = 154, BH = 70, ROW = 80, PAD = 8;
    let leaf = 0;
    (function place(n, depth) {
      n.depth = depth;
      const ch = kids[n.id];
      if (!ch.length) { n.yc = PAD + leaf * ROW + BH / 2; leaf++; }
      else { ch.forEach((c) => place(c, depth + 1)); n.yc = (ch[0].yc + ch[ch.length - 1].yc) / 2; }
    })(root, 0);
    const maxDepth = Math.max(...nodes.map((n) => n.depth));
    const width = maxDepth * COL + BW + 4, height = leaf * ROW + PAD;
    const box = $("#tree");
    box.style.width = width + "px"; box.style.height = height + "px";
    const svg = s("svg", { width, height, "aria-hidden": "true" });
    nodes.forEach((n) => {
      if (!n.parent) return;
      const p = byId[n.parent];
      const px = p.depth * COL + BW, py = p.yc, cx = n.depth * COL, cy = n.yc, mx = px + (cx - px) / 2;
      svg.append(s("path", { class: "edge", d: `M${px},${py} H${mx} V${cy} H${cx}` }));
      if (n.answer) svg.append(s("text", { class: "ans " + n.answer.toLowerCase(), x: cx - 4, y: cy - 6, "text-anchor": "end" }, n.answer));
    });
    box.append(svg);
    nodes.forEach((n) => {
      const style = `left:${n.depth * COL}px;top:${n.yc - BH / 2}px;width:${BW}px;height:${BH}px`;
      const kind = n.kind || "question";
      if (kind === "result") {
        const id = n.method || methodIdFor(n.label);
        box.append(h("button", { class: `tnode result fit-${n.fit || "all"} mbtn`, style, type: "button", title: "Click for an explanation",
          onclick: () => id && openMethod(id) }, n.label));
      } else box.append(h("div", { class: `tnode ${kind}`, style }, n.label));
    });
    // shrink to fit the card (down to 80 %), otherwise scroll sideways
    const outer = box.parentElement;
    function fit() {
      const k = Math.max(0.8, Math.min(1, outer.clientWidth / width));
      box.style.transform = `scale(${k})`; box.style.transformOrigin = "0 0";
      box.style.marginBottom = `${(k - 1) * height}px`;
      box.style.marginRight = `${(k - 1) * width}px`;
    }
    fit(); window.addEventListener("resize", fit);
    const lg = $("#tree-legend");
    lg.append(h("span", { class: "ttl" }, "Result box colour = hazard fit"));
    Object.entries(FIT_TEXT).forEach(([k, v]) => lg.append(h("span", {}, h("span", { class: `sw fit-${k}` }), v)));
  })();

  /* ---------- hazard matrix ---------- */
  (function matrix() {
    const m = $("#matrix");
    m.append(h("div", {}), ...D.matrix.hazards.map((hz) => h("div", { class: "hz" }, hz)));
    D.matrix.rows.forEach((r) => {
      m.append(methodButton(r.label, r.id || methodIdFor(r.label), "rowhead"));
      r.values.forEach((v) => m.append(h("div", { class: "cell " + ratingClass(v) }, v)));
    });
  })();


  /* ---------- method finder ---------- */
  (function finder() {
    const F = D.finder;
    if (!F) { const sec = document.getElementById("finder"); if (sec) sec.remove(); document.querySelector('a[href="#finder"]')?.remove(); return; }
    const NR = /^not (relevant|sure)/i;
    // questions in display order: data question goes third
    const Qs = F.questions.map((q) => ({ ...q, kind: "score" }));
    if (F.data && F.data.length) {
      Qs.splice(Math.min(2, Qs.length), 0, {
        q: "Which data can you get?", type: "multi", kind: "data",
        options: [...F.data.map((d) => ({ label: d.label, needed: d.needed })), { label: "Not sure yet" }],
      });
    }
    const form = $("#finder-form");
    Qs.forEach((q, qi) => {
      const fs = h("fieldset", {}, h("legend", {}, h("span", { class: "qno" }, `Q${qi + 1}.`), q.q,
        h("span", { class: "qtype" }, q.type === "single" ? "Choose one" : "Tick all that apply")));
      const opts = h("div", { class: "opts" });
      q.options.forEach((o, oi) => {
        const id = `fq${qi}o${oi}`;
        const inp = h("input", { type: q.type === "single" ? "radio" : "checkbox", name: `fq${qi}`, id, "data-q": qi, "data-o": oi });
        inp.addEventListener("change", () => {
          if (inp.checked && q.type !== "single") {
            const isNR = NR.test(o.label);
            form.querySelectorAll(`input[name="fq${qi}"]`).forEach((x) => {
              const other = q.options[+x.dataset.o];
              if (x !== inp && (isNR || NR.test(other.label))) x.checked = false;
            });
          }
          update();
        });
        opts.append(h("label", { for: id, class: NR.test(o.label) ? "nr" : "" }, inp,
          h("span", {}, o.label, o.hint ? h("span", { class: "hint" }, o.hint) : null)));
      });
      fs.append(opts);
      form.append(fs);
    });

    const picked = () => Qs.map((q, qi) => [...form.querySelectorAll(`input[name="fq${qi}"]:checked`)].map((x) => q.options[+x.dataset.o]));

    function rank() {
      const sel = picked();
      const answered = sel.some((a) => a.length);
      const res = D.methods.map((m) => ({ m, score: 0, pros: [], cons: [], out: [], missing: [] }));
      sel.forEach((opts, qi) => {
        const q = Qs[qi];
        if (q.kind === "data") {
          if (!opts.length || opts.some((o) => NR.test(o.label))) return;
          const have = new Set(opts.map((o) => o.label));
          q.options.forEach((o) => {
            if (!o.needed || have.has(o.label)) return;
            res.forEach((r) => { if (o.needed.includes(r.m.id)) { r.score -= 2; r.missing.push(o.label); } });
          });
          return;
        }
        opts.forEach((o) => res.forEach((r) => {
          const v = Number(o.scores[r.m.id] || 0);
          r.score += v;
          if (v <= -3) r.out.push(o.label);
          else if (v >= 2) r.pros.push(o.label);
          else if (v < 0) r.cons.push(o.label);
        }));
      });
      res.sort((a, b) => (a.out.length > 0) - (b.out.length > 0) || b.score - a.score);
      return { answered, res, sel };
    }

    const short = (t) => t.replace(/\s*\(.*?\)\s*/g, " ").replace(/:.*$/, "").trim();
    function update() {
      const { answered, res } = rank();
      const box = $("#finder-result");
      box.replaceChildren();
      if (!answered) { box.append(h("p", { class: "fr-empty" }, "Tick at least one answer to see which methods fit best.")); return; }
      const ok = res.filter((r) => !r.out.length);
      const best = ok[0];
      if (best) {
        box.append(h("div", { class: "fr-best" }, h("span", { class: "k" }, "Best match"),
          h("button", { class: "linkish n mbtn", type: "button", onclick: () => openMethod(best.m.id) }, best.m.name),
          h("p", {}, best.m.plain), ok[1] && ok[1].score === best.score ? h("p", {}, h("em", {}, `Tied with ${ok[1].m.name}.`)) : null));
      }
      const max = Math.max(1, ...res.map((r) => r.score));
      box.append(h("ol", { class: "fr-list" }, res.map((r, i) => {
        const why = [];
        if (r.out.length) why.push(h("span", { class: "con" }, "Ruled out: " + r.out.map(short).join(", ")));
        else {
          if (r.pros.length) why.push(h("span", { class: "pro" }, "+ " + r.pros.map(short).join("; ")));
          if (r.cons.length) why.push(h("span", { class: "con" }, (why.length ? " · " : "") + "− " + r.cons.map(short).join("; ")));
          if (r.missing.length) why.push(h("span", { class: "con" }, (why.length ? " · " : "") + "Needs: " + r.missing.map(short).join("; ")));
        }
        return h("li", { class: r.out.length ? "out" : r === best ? "top" : "" },
          h("span", { class: "rk" }, r.out.length ? "–" : String(i + 1)),
          h("button", { class: "linkish mbtn", type: "button", onclick: () => openMethod(r.m.id) }, r.m.name),
          h("span", { class: "sc" }, r.out.length ? "out" : String(r.score)),
          r.out.length ? null : h("span", { class: "bar" }, h("span", { style: `width:${Math.max(0, r.score) / max * 100}%` })),
          why.length ? h("p", { class: "why" }, why) : null);
      })));
    }

    function markdown() {
      const { res, sel } = rank();
      const L = ["# Method finder: answers", ""];
      Qs.forEach((q, qi) => {
        L.push(`## Q${qi + 1}. ${q.q}`, "");
        q.options.forEach((o) => L.push(`- [${sel[qi].includes(o) ? "x" : " "}] ${o.label}`));
        L.push("");
      });
      L.push("## Ranking", "");
      res.forEach((r, i) => L.push(r.out.length ? `- ${r.m.name}: ruled out (${r.out.join(", ")})` : `${i + 1}. **${r.m.name}** (score ${r.score})`));
      L.push("", `_Generated from ${location.href.split("#")[0]}_`);
      return L.join("\n");
    }
    $("#finder-copy").addEventListener("click", async () => {
      const md = markdown(), msg = $("#finder-copied");
      try { await navigator.clipboard.writeText(md); msg.textContent = "Copied."; }
      catch (e) {
        const ta = h("textarea", { style: "position:fixed;opacity:0" }); ta.value = md; document.body.append(ta); ta.select();
        try { document.execCommand("copy"); msg.textContent = "Copied."; } catch (e2) { msg.textContent = "Copy failed."; }
        ta.remove();
      }
      setTimeout(() => (msg.textContent = ""), 2500);
    });
    $("#finder-reset").addEventListener("click", () => { form.reset(); update(); });
    update();
    window.ReSURE_finderMarkdown = markdown;
  })();

  /* ---------- evidence map: counts heatmap ---------- */
  (function counts() {
    const c = D.evidenceMap.counts;
    if (!c) return;
    $("#counts-note").textContent = D.evidenceMap.countsNote || "";
    const t = $("#counts");
    const head = c.header.slice();
    t.append(h("thead", {}, h("tr", {}, head.map((x, i) => h("th", { class: i ? "" : "rowh" }, i ? x : "")))));
    const body = h("tbody");
    const cellMax = Math.max(1, ...c.rows.slice(0, -1).flatMap((r) => r.slice(1, -1)).filter((v) => typeof v === "number"));
    c.rows.forEach((r, ri) => {
      const isTotal = ri === c.rows.length - 1 && /column/i.test(r[0]);
      const id = methodIdFor(r[0]);
      const tr = h("tr", { class: isTotal ? "total" : "" }, h("th", { class: "rowh" }, isTotal ? r[0] : methodButton(r[0], id)));
      r.slice(1).forEach((v, i) => {
        const last = i === r.length - 2;
        if (isTotal || last) { tr.append(h("td", { class: "total", title: `${r[0]} · ${head[i + 1]}: ${v}` }, String(v))); return; }
        const k = typeof v === "number" ? v / cellMax : 0;
        const bg = v ? `rgba(27,127,94,${0.12 + 0.88 * k})` : "#f4f6f8";
        const fg = k > 0.5 ? "#fff" : v ? "#17322a" : "#b3b9c1";
        tr.append(h("td", { style: `background:${bg};color:${fg}`, title: `${r[0]} · ${head[i + 1]}: ${v} paper${v === 1 ? "" : "s"}` }, String(v)));
      });
      body.append(tr);
    });
    t.append(body);
  })();

  /* ---------- evidence map: studies ---------- */
  (function evidence() {
    const em = D.evidenceMap, t = $("#evidence-map");
    t.append(h("thead", {}, h("tr", {}, em.header.map((x) => h("th", {}, x)))));
    const body = h("tbody");
    em.rows.forEach((r) => {
      body.append(h("tr", {}, h("th", {}, methodButton(r.method, methodIdFor(r.method))),
        r.cells.map((cell) => h("td", {}, cell ? h("ul", {}, cell.map((item) => h("li", {}, richText(item.map((p) => p.ref ? p : { t: p.t })))))
          : h("span", { class: "none" }, "no study in library")))));
    });
    t.append(body);
    // render the non-citation text in a softer colour
    t.querySelectorAll("li").forEach((li) => li.childNodes.forEach((n) => { if (n.nodeType === 3) li.replaceChild(h("span", { class: "qual" }, n.textContent), n); }));
  })();


  /* ---------- column info pop-ups ---------- */
  const pop = h("div", { class: "popover", role: "dialog", hidden: true });
  document.body.append(pop);
  let popBtn = null;
  function hideHelp() {
    pop.hidden = true;
    if (popBtn) { popBtn.setAttribute("aria-expanded", "false"); popBtn = null; }
  }
  function showHelp(btn, title, info) {
    if (popBtn === btn) { hideHelp(); return; }
    hideHelp();
    pop.replaceChildren(
      h("button", { class: "pop-close", type: "button", "aria-label": "Close", onclick: hideHelp }, "×"),
      h("p", { class: "pop-title" }, title),
      h("p", {}, info.what),
      info.why ? h("p", { class: "pop-why" }, h("strong", {}, "Why it matters: "), info.why) : null);
    pop.hidden = false;
    const r = btn.getBoundingClientRect(), w = Math.min(340, window.innerWidth - 24);
    pop.style.width = w + "px";
    pop.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + window.scrollX + "px";
    pop.style.top = r.bottom + 8 + window.scrollY + "px";
    btn.setAttribute("aria-expanded", "true");
    popBtn = btn;
  }
  document.addEventListener("click", (e) => { if (!pop.hidden && !pop.contains(e.target)) hideHelp(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideHelp(); });
  window.addEventListener("resize", hideHelp);
  document.querySelectorAll(".scroll-x").forEach((el) => el.addEventListener("scroll", hideHelp, { passive: true }));

  /* ---------- strengths & weaknesses ---------- */
  (function strengths() {
    const st = D.strengths, t = $("#strengths-table");
    const lg = $("#rating-legend");
    [["Strong", "Strong"], ["Partly", "Partly"], ["Weak", "Weak"], ["Not", "Not covered"]].forEach(([k, l]) =>
      lg.append(h("span", { class: `rating rt-${k}` }, l)));
    const help = D.columnHelp || {};
    t.append(h("thead", {}, h("tr", {}, st.header.map((x) => h("th", {}, x,
      help[x] ? h("button", { class: "info", type: "button", "aria-label": `What does “${x}” mean?`, "aria-expanded": "false",
        onclick: (e) => { e.stopPropagation(); showHelp(e.currentTarget, x, help[x]); } }, "i") : null)))));
    const body = h("tbody");
    st.rows.forEach((r) => {
      body.append(h("tr", {}, h("th", {}, methodButton(r.method, methodIdFor(r.method))),
        r.cells.map((c) => h("td", {}, c.rating ? [h("span", { class: `rating rt-${c.rating.split(" ")[0]}` }, c.rating),
          c.why && c.why.length ? h("span", { class: "why" }, richText(c.why)) : null] : richText(c.why)))));
    });
    t.append(body);
  })();

  /* ---------- references ---------- */
  const fam = $("#ref-family");
  [...new Set(D.references.map((r) => r.family).filter(Boolean))].sort().forEach((f) => fam.append(h("option", { value: f }, f)));
  let sortKey = "cite", sortDir = 1;
  const COLS = [["cite", "Study"], ["full", "Full reference"], ["hazard", "Hazard modelled"], ["model", "Model used"], ["scale", "Scale"], ["family", "Method family"], [null, "Abstract"]];
  function renderRefs() {
    const q = norm($("#ref-search").value), f = fam.value;
    const list = D.references
      .filter((r) => (!f || r.family === f) && (!q || norm([r.cite, r.full, r.hazard, r.model, r.scale, r.family].join(" ")).includes(q)))
      .sort((a, b) => (a[sortKey] || "").localeCompare(b[sortKey] || "", undefined, { numeric: true }) * sortDir);
    const t = $("#ref-table");
    t.replaceChildren(
      h("thead", {}, h("tr", {}, COLS.map(([k, l]) => h("th", k ? { class: "sortable", onclick: () => { sortDir = sortKey === k ? -sortDir : 1; sortKey = k; renderRefs(); } } : {},
        l, k === sortKey ? (sortDir > 0 ? " ▲" : " ▼") : "")))),
      h("tbody", {}, list.map((r) => h("tr", { id: "ref-" + r.id },
        h("th", {}, h("button", { class: "linkish", type: "button", onclick: () => openRef(r.id) }, r.cite)),
        h("td", {}, h("span", { class: "full" }, r.full)),
        h("td", {}, r.hazard), h("td", {}, r.model), h("td", {}, r.scale), h("td", {}, r.family),
        h("td", {}, r.link ? h("a", { class: "abs" + (r.linkLabel === "Search" ? " search" : ""), href: r.link, target: "_blank", rel: "noopener",
          title: r.linkLabel === "Search" ? "No DOI recorded: opens a Google Scholar search" : r.link },
          r.linkLabel === "Abstract" ? "Abstract ↗" : r.linkLabel + " ↗") : h("span", { class: "muted" }, "—")))))
    );
    $("#ref-count").textContent = `${list.length} of ${D.references.length} references`;
  }
  $("#ref-search").addEventListener("input", renderRefs);
  fam.addEventListener("change", renderRefs);
  renderRefs();
  if (D.notAdded && D.notAdded.length) {
    $("#not-added").append(h("strong", {}, "Screened but not added: "), ...D.notAdded.map((n, i) => [i ? "; " : "", `${n.ref} (${n.why})`]).flat());
  }

  /* ---------- nav highlight ---------- */
  const links = [...document.querySelectorAll(".site-nav a")];
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section").forEach((sec) => io.observe(sec));
  window.ReSURE = { openMethod, openRef };
})();
