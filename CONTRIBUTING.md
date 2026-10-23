# Contributing to Legal AI Landscape

Our goal is to make adding or updating a company simple, consistent, and auditable. Everything can be done in GitHub's web editor.

## Which file do I edit?

| I want to… | Edit |
|---|---|
| Pick a company to research | Take the highest-priority `todo` row in `research-queue.csv` (see [Research queue](#research-queue)) |
| Add a company | Copy `data/company-template.yaml` to `data/companies/<id>.yaml` |
| Correct or update a company's facts | `data/companies/<id>.yaml` |
| Record a funding round, acquisition or other funding event | Add a row to `data/funding_rounds.csv`; also update `capital` in the company file if it's the newest |
| Cite a new article, filing or page | Add an entry to `data/sources.yaml`, then reference its id in `source_ids` |
| Use a category, capability or other label that doesn't exist yet | Add it to `data/vocabulary.yaml` in the same pull request. A new capability must also go in one `capability_groups` family (the "Product type" filter) |

## Add a company

1. Check `data/companies/` for duplicates or records under a former name.
2. Copy `data/company-template.yaml` to `data/companies/<id>.yaml`. The id is lowercase and hyphen-separated, and must match the filename (`paxton-ai.yaml` → `id: paxton-ai`).
3. Complete the required fields at the top of the template: `id`, `name`, `website`, `headquarters.country`, `what_they_do`, `classification.primary_category` and `research.status`.
4. Add sources for quantitative and material claims. Record when each metric was observed or announced.
5. Leave unavailable facts as `null`. Never estimate without setting `basis: estimate`.
6. Open a pull request. In the web editor, choose "Create a new branch… and start a pull request".

## Research queue

[`research-queue.csv`](research-queue.csv) lists companies that are not in `data/companies/` yet. It is built from the longlist ([legal-ai-companies.md](legal-ai-companies.md)) and IQdoc's list of 95 funded companies (`iqdoc-state-2026`), and sorted by `priority`:

| Points | When |
|---|---|
| +3 | Research, tax or compliance focus (longlist §2, §7, §8a; IQdoc "Research & knowledge", "Tax", "Compliance") |
| +2 | General legal AI, litigation or IP |
| +1 | Any other segment |
| +1 | Reasoning-adjacent: rules, reasoning, verification, citations, knowledge, research, tax, compliance, regulation or analytics |
| +1 | Based in the UK |
| +1 | Reported funding of $50M or more |
| −2 | Defunct, left the legal market, or gone quiet (`known_status`) |

To work on a row:

1. Set `status` to `in_progress` and `owner` to your name.
2. Check `known_status` first. Renamed, acquired or merged companies are recorded under their current name, with the old one in `aliases`, or as `status: acquired`.
3. When the record is merged, set `status` to `done`, or to `skip` with a reason in `notes`.

**Directories like LegalTech Atlas.** Their terms forbid bulk scraping and republishing substantial parts of their listings. You may look up a single company's listing while researching it, and cite it as a `database` source, but never copy their list wholesale.

## Update a company

- Edit only the fields that have changed, and add or update the matching sources.
- Keep historical financing information. A new round is a **new row** in `funding_rounds.csv`, never an edit of an old one. The `capital.latest_round` date in the company file must match the newest row; the checks enforce this.
- Don't change a company's `id` after publication. Other records refer to it.
- Explain the change and its source in the pull request description.

## Funding rounds (`data/funding_rounds.csv`)

Columns: `company_id, date, round_type, amount_usd, valuation_usd, lead_investors, source_ids, note`

- Amounts are plain USD numbers. Leave a value empty if it wasn't disclosed, and put the original currency in `note` (e.g. `EUR 50M`).
- Separate multiple investors or source ids with `;`.
- `round_type` comes from `vocabulary.yaml` (`seed`, `series_a`, `growth`, `acquisition`, …).
- Every row needs at least one source id.

## Practice areas and approach

Two optional fields describe *what law* a product covers and *how* it reasons. Both are facts and need `source_ids`.

- `market.practice_areas`: the areas of law the product covers (`tax`, `litigation`, `ip`, …). Use `general` for products not aimed at any one area.
- `approach`:
  - `grounding` lists how answers are tied to legal sources (`retrieval_citations`, `citator`, `knowledge_graph`, `rules_as_code`, `formal_verification`, …).
  - `verification` lists how conclusions are checked before anyone relies on them, from `human_review` and `citation_check` up to `deterministic_rules`, `evidence_gating` and `formal_proof`.
  - `reasoning_trace` is the highest level of inspectable reasoning the company *documents*, from `cited_answer` up to `exportable_audit_log`.
  - `owns_legal_content`, `own_models` and `model_partners` are recorded only when stated publicly.

Record only what the company documents or reporting confirms. A claim of "explainable AI" with no description of how is not enough for `full_trace`; leave the field `null` and note it in `research.notes`.

## Source quality

Prefer official announcements, regulatory filings, investor announcements and first-party product documentation. Use reputable reporting or databases when primary sources aren't available. Don't cite unsourced aggregators as definitive evidence.

### Where to look

[`data/source_catalog.yaml`](data/source_catalog.yaml) lists the outlets we use. For each one it gives what it's good for, how to use it, and which `source_type` and `basis` to record.

| Tier | Outlets | Use for |
|---|---|---|
| 1 · Primary | Company websites and official announcements; [SEC EDGAR](https://www.sec.gov/edgar/search/) (Form D); [Companies House](https://find-and-update.company-information.service.gov.uk/) | Cite directly. Filings confirm legal name, incorporation date and round amounts, but never valuations |
| 2 · Reporting | [Artificial Lawyer](https://www.artificiallawyer.com), supplemented by [Legal IT Insider](https://legaltechnology.com) and [LawSites](https://www.lawnext.com) | Cite directly. Prefer the press release they quote, if there is one |
| 3 · Discovery | [Stanford CodeX TechIndex](https://techindex.law.stanford.edu/), [IQdoc](https://www.iqdoc.app/research/state-of-legal-ai), [LegalTech Atlas](https://legaltechatlas.com/map) | Finding companies and cross-checking. Cite only for facts no tier 1–2 source covers, with `basis: third_party_estimate` |

To propose a new outlet, add it to the catalog in a pull request.

Every significant metric records its value, its `as_of` date, its `source_ids`, and a **basis**:

| basis | Meaning |
|---|---|
| `company_reported` | Stated by the company itself |
| `independently_reported` | Reported by press or a filing with its own sourcing |
| `third_party_estimate` | Taken from a database or aggregator (Dealroom, Sacra, …) |
| `estimate` | Our own estimate; explain it in `research.notes` |

The website marks `third_party_estimate` and `estimate` figures with "est.".

Each source in `sources.yaml` has a `url`, plus `title`, `publisher`, `source_type` (`company_website`, `announcement`, `filing`, `official_guidance`, `news` or `database`), `published_date` and `accessed_date` where known. Publication date and access date are different fields.

## Review checklist

- [ ] No duplicate company record
- [ ] Required fields filled in; field names match the template
- [ ] Labels come from `vocabulary.yaml`; any new label is added there in this PR
- [ ] URLs valid and relevant
- [ ] Important numbers have a date, a basis and sources
- [ ] Unknown values are `null`, not zero
- [ ] New funding events are added as new CSV rows; past rows are untouched
- [ ] No subjective conclusions presented as verified facts (opinion goes in `competitive`)
- [ ] Automated checks pass (they run on every pull request)

## Editorial guidance

Write neutral descriptions of what products do, without marketing superlatives. `what_they_do` is the most-read field: 1–3 plain sentences on what the product does and for whom. `what_sets_them_apart` is shown first when someone opens a company: 1–2 factual, sourced sentences on what makes it different from others in its segment. Give each main product a one-line `does` description where a source supports it. Clearly distinguish a company, its products (`product.product_names`), its parent organization (`parent_company`) and former names (`aliases`). Don't present a historical funding-round valuation as a live valuation; it is always shown with its date.
