# Legal AI Landscape

An open, collaborative, source-backed database of companies building AI for the legal industry, with a public website for exploring it. The key question for every company is **what do they actually do?**

**The data is the product; the website is a view of it.** The records are plain YAML and CSV files, so they stay useful even if the website changes.

## What it should help answer

- What does each company do, and where do products and legal workflows overlap?
- Which areas of law does it cover, and how does it ground and expose its reasoning?
- Who do they sell to: law firms, in-house teams, consumers, others?
- Where are they based, and how old are they?
- What are their *reported* valuations and funding, and when were those reported?
- How reliable is each claim, and what has changed over time?

## Principles

- **Easy contribution.** Adding a company means copying one template and filling in a few required fields. It all works in GitHub's web editor.
- **One source of truth.** The data files are the database. Nobody maintains a separate HTML table.
- **Traceable.** Every significant number has a date, a basis (company-reported, independently reported or estimated) and a source. Primary sources first; [`data/source_catalog.yaml`](data/source_catalog.yaml) ranks where to look.
- **No invented values.** Unknown is `null`, never `0`.
- **Comparable.** Consistent field names, agreed labels from [`data/vocabulary.yaml`](data/vocabulary.yaml), USD amounts, ISO dates.
- **Historically accurate.** A reported valuation is not a live price. Funding events are kept, never overwritten.
- **Facts apart from opinion.** Analyst judgments live in their own `competitive` block, and the site labels them as opinion.
- **Low friction, free to run.** No server, accounts or paid database: GitHub Pages plus static files.

## Repository layout

```
data/
├── companies/              one YAML file per company: the main record
│   ├── harvey.yaml
│   └── …
├── funding_rounds.csv      every funding event, one row each (append, don't overwrite)
├── sources.yaml            every source we cite, keyed by id
├── source_catalog.yaml     the outlets we research from, by reliability tier
├── vocabulary.yaml         the agreed labels (categories, capabilities, basis, …)
└── company-template.yaml   copy this to add a company
analysis/                   opinion, kept apart from the data
├── verifiable-reasoning-profile.yaml   reference profile of verifiable legal reasoning
├── overlap.js              scores every company against it: market overlap × verifiability
├── overlap.md              generated table (node analysis/overlap.js --write)
└── market-analysis.md      competitor analysis for verifiable UK tax reasoning
website/
├── index.html              the whole site: table, search, sort, filters, detail view
└── checks.js               data checks, shared by the site and CI
.github/workflows/site.yml  checks every PR; publishes to GitHub Pages on main
legal-ai-companies.md       the longlist, grouped by market segment
research-queue.csv          companies not yet in data/, ranked by research priority
```

The commented template is the schema: it lists every field, which ones are required, and the allowed values.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: copy `data/company-template.yaml` to `data/companies/<id>.yaml`, fill in verified facts with sources, leave unknowns `null`, and open a pull request. Automated checks run on the pull request, and the site updates after it's merged.

## How the site works

- `website/index.html` loads the YAML and CSV directly in the browser, with [js-yaml](https://github.com/nodeca/js-yaml) and [Papa Parse](https://www.papaparse.com/) from a CDN. There's no build step.
- `website/filters.js` defines the table's filters: founding era, AI-native, category, product type, practice area, customers and approach. Chips within a filter are combined with OR, and different filters with AND. Each chip shows how many companies it would match. Companies with no data for a filter appear under its **Unknown** chip, so research gaps stay visible.
- `website/analysis.js` builds the opinion tabs and the Benchmarks tab. The **Analysis** and **IQdoc** tabs are hidden for now (see `VIEWS` in that file to restore them). **Analysis** shows the overlap ranking and `analysis/market-analysis.md`. **IQdoc** presents IQdoc's survey "The State of Legal AI, August 2026". It charts the survey's figures (`data/market/iqdoc-2026-08.yaml`) and renders `analysis/iqdoc-takeaways.md`. **Benchmarks** lists legal AI benchmarks from `data/benchmarks.yaml`: who builds and marks each, what it tests, how it is scored, the jurisdiction and language it covers, how widely it is used, the licence of its data and code (linked to where it is stated), and links to papers, Hugging Face datasets, code and leaderboards. Every IQdoc figure links to the exact sentence it rests on with a text fragment (`#:~:text=…`), built from the `citations` in the YAML.
- `website/checks.js` holds the data rules. CI runs it on every pull request, and the site runs it too, showing anything it finds under **Data checks** at the bottom of the page. It covers:
  - required fields and agreed labels
  - source ids that actually exist
  - an id that matches its filename
  - duplicate companies
  - well-formed funding rows
  - a headline latest round that matches the newest row in `funding_rounds.csv`
- Pushing to `main` publishes `website/` and `data/` to GitHub Pages.

**Run locally:**

```bash
python3 -m http.server            # from the repo root, then open http://localhost:8000/website/
npm install --no-save js-yaml@4.1.0 papaparse@5.4.1 && node website/checks.js   # run the data checks
node analysis/overlap.js --write  # rescore companies against analysis/verifiable-reasoning-profile.yaml
python3 scripts/benchmark_popularity.py  # refresh benchmark citations, downloads, stars (dated) and licences
```

**One-time setup:** in the repo, go to Settings → Pages → Build and deployment and set Source to **GitHub Actions**.

## Status

The first version works: 83 companies, the website (with category and practice-area filters), automated checks and the deploy workflow. Records now also describe each product's practice areas and reasoning approach (`market.practice_areas`, `approach`). It is **not yet published**; that happens on the first push to `main` after Pages is enabled. [legal-ai-companies.md](legal-ai-companies.md) is the longlist of companies to add next, and [research-queue.csv](research-queue.csv) ranks the ones still missing.

## Planned later

- Charts: valuation, funding, founding year, headcount, geography. `loadLandscape()` in `website/index.html` already returns all the parsed data, ready to reuse.
- Side-by-side comparison and product-overlap filters
- Funding histories over time
- Data completeness and source-freshness indicators, and a change log
- CSV/JSON export

## Scope and limitations

This is a research and competitive-intelligence project, not investment advice. It covers AI-native companies and established legal-tech providers; the `ai_native` field marks the difference. Private-company valuations, funding, revenue and headcount are often incomplete or out of date, so every published number keeps its source and date.
