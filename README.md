# ReSURE2 · Indirect losses: methods and evidence

A small website for stakeholders of the ReSURE2 PhD project. It shows:

- a **plain-language explanation of the methods**: a family tree of all methods and a step-by-step comparison that follows one example (a flooded port factory) and says what each method adds
- the **methods chart** (spatial scale × economy complexity). Click a method for a short explanation.
- the **method finder**: tick-box questions (scale, hazard, data, effort, economic effects, communication) that rank the methods live, with reasons, and copy the answers as Markdown
- the **yes/no guide** for choosing a method, with result boxes coloured by hazard fit
- the **method-by-hazard** matrix
- the **evidence map** (paper counts plus the studies per method and scale)
- the **strengths and weaknesses** table
- the **reference list**, searchable and filterable, with a link to each abstract

The Excel files are the back-end. You edit Excel, push, and GitHub rebuilds the site.

```
data/
  evidence_tables.xlsx   ← evidence map, strengths & weaknesses, references (your tables)
  site_content.xlsx      ← page text, method explanations, chart inputs, decision tree
scripts/build_data.py    ← converts both workbooks into site/assets/data.js
site/                    ← the website (index.html, assets/)
.github/workflows/       ← builds and publishes the site on every push
```

## Put it on GitHub (one time)

1. On github.com click **New repository**, for example `resure2-indirect-losses`. On a free account, keep it **Public**, because GitHub Pages needs a public repo on free plans.
2. On the empty repo page click **uploading an existing file**. Drag in **everything inside this folder**, including the hidden `.github` folder, then click **Commit changes**.
   - If the `.github` folder doesn't upload by dragging, use **Add file → Create new file**, type `.github/workflows/pages.yml` as the name, and paste in the file's contents.
3. Open **Settings → Pages**. Under *Build and deployment → Source*, choose **GitHub Actions**.
4. Open the **Actions** tab. After about a minute the site is live at
   `https://<your-username>.github.io/<repo-name>/`.

## Update the content

| You want to… | Edit | Where |
|---|---|---|
| Add or fix a study or reference | `data/evidence_tables.xlsx` | sheets 1–3 (same layout as now) |
| Change a method's explanation | `data/site_content.xlsx` | sheet **Methods** |
| Move a bar in the methods chart | `data/site_content.xlsx` | sheet **Scope chart** (scale 1 = asset, 2 = city, 3 = regional, 4 = global) |
| Change a rating in the hazard matrix | `data/site_content.xlsx` | sheet **Hazard matrix** |
| Change the yes/no guide | `data/site_content.xlsx` | sheet **Decision tree** (each row names its parent node and the answer yes/no) |
| Change the method family tree | `data/site_content.xlsx` | sheet **Method families** |
| Change the step-by-step comparison | `data/site_content.xlsx` | sheets **Method ladder** and **Method side tracks** (the example text is `ladder_example` in **Text**) |
| Change a finder question, option or score | `data/site_content.xlsx` | sheet **Method finder** (one row per option; scores per method from −3 = rules it out to 2 = strong fit) |
| Change which data a method needs | `data/site_content.xlsx` | sheet **Finder data** (x = needed) |
| Change the info pop-ups on the Strengths table columns | `data/site_content.xlsx` | sheet **Column help** |
| Change titles, captions or intro text | `data/site_content.xlsx` | sheet **Text** |
| Link a reference that has no DOI | `data/site_content.xlsx` | sheet **Extra links** |

Then upload the changed file on GitHub with **Add file → Upload files** and choose the same file name to replace it. The site rebuilds automatically.

**How reference links work.** A reference with a DOI links to its publisher page (the abstract). One without a DOI uses its row in **Extra links**. If it has neither, it gets a Google Scholar search link, marked “Search”. Project documents get no link.

**How studies are linked in the tables.** In the evidence map and the strengths table, a study name such as `Koks 2015` becomes clickable when it matches the *Short cite* column of the References sheet. If a new study doesn't become clickable, check that the two names are written the same way.

## Preview on your own computer

```
pip install openpyxl
python scripts/build_data.py
```

Then open `site/index.html` in your browser. No server is needed.

**Private notes.** The *Flag or note* column of the References sheet is never published: the build script leaves it out of the site data.
