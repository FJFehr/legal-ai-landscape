# What IQdoc's market survey means for verifiable legal reasoning

*Every figure and claim below comes from IQdoc and links to the sentence it rests on; links open IQdoc's page with that sentence highlighted. Sources: "The State of Legal AI, August 2026" (`iqdoc-state-2026`), its evidence-score method post (`iqdoc-evidence-score`) and its benchmark review (`iqdoc-benchmarks`). The figures are stored in [data/market/iqdoc-2026-08.yaml](../data/market/iqdoc-2026-08.yaml). IQdoc covers 95 funded AI-native companies, excludes incumbents such as Thomson Reuters and LexisNexis, and sells its own legal AI product.*

## 1. Where the money and the companies are

- **Largest by capital:** Firm platform. Four companies ([Harvey](../data/companies/harvey.yaml), [Legora](../data/companies/legora.yaml), [Noxtua](../data/companies/noxtua.yaml) and Newcode) hold $2.16B, "more than a third of all tracked capital" ([Report, ch. 1](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=more%20than%20a%20third%20of%20all%20tracked%20capital)).
- **Largest by number of companies:** Contracts & in-house, "the segment with the most companies by a wide margin, 32 of 95" ([Report, ch. 1](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=the%20segment%20with%20the%20most%20companies%20by%20a%20wide%20margin%2C%2032%20of%2095)).
- **Research & knowledge:** 9 companies and $174M, under 3% of the $6.20B ([Report, ch. 1, segment table](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Research%20%26%20knowledge)).
- **Tax:** one company, [Blue J](../data/companies/blue-j.yaml): "Tax has one company because Blue J is the only tax-first AI-native company" ([Report, ch. 1](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Tax%20has%20one%20company%20because%20Blue%20J%20is%20the%20only%20tax%2Dfirst%20AI%2Dnative%20company)).
- **UK:** 18 companies and $734M; the UK has "less capital per company than any major region on the list" ([Report, ch. 1](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=less%20capital%20per%20company%20than%20any%20major%20region%20on%20the%20list)).

## 2. Partial credit hides whole-task failure

- **Partial credit against all-pass:** on Vals' Legal Research Bench, "the leading model scores 90.6% under partial credit and 55.3% when every required element must be present" ([Report, ch. 18](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=the%20leading%20model%20scores%2090.6%25%20under%20partial%20credit%20and%2055.3%25%20when%20every%20required%20element%20must%20be%20present)).
- **Whole tasks:** on Harvey's LAB, "models satisfy roughly 90% of individual rubric criteria but complete around 20% of whole tasks" ([Report, ch. 18](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=models%20satisfy%20roughly%2090%25%20of%20individual%20rubric%20criteria%20but%20complete%20around%2020%25%20of%20whole%20tasks)).
- **The hardest category:** reconciliation, "synthesising authorities that conflict", scored 20.7% all-pass ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=synthesising%20authorities%20that%20conflict)).
- **Why the gap matters:** "legal work is conjunctive" ([Report, ch. 18](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=legal%20work%20is%20conjunctive)); "A memo that gets nine things right and misses the tenth is not 90% correct" ([Report, ch. 18](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=A%20memo%20that%20gets%20nine%20things%20right%20and%20misses%20the%20tenth%20is%20not%2090%25%20correct)).

## 3. Statutory research and hallucination

- **Statutory research:** a February 2026 Stanford follow-up "found Lexis+ AI at 64% and Westlaw at 58%, against a generic retrieval baseline at 70%" ([Report, ch. 19](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=found%20Lexis%2B%20AI%20at%2064%25%20and%20Westlaw%20at%2058%25%2C%20against%20a%20generic%20retrieval%20baseline%20at%2070%25)).
- **Hallucination:** in Stanford RegLab's study, "Lexis+ AI hallucinated 17% of the time" and Westlaw's AI-Assisted Research 33% ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=Lexis%2B%20AI%20hallucinated%2017%25%20of%20the%20time)).
- **Retrieval helps but is not enough:** "Retrieval reduces hallucination substantially. It does not eliminate it" ([Report, ch. 19](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Retrieval%20reduces%20hallucination%20substantially)).

## 4. Who marks the exam

- **Vendor benchmarks:** "Four vendors built their own and all four won" ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=Four%20vendors%20built%20their%20own%20and%20all%20four%20won)). For BigLaw Bench, "Harvey wrote the tasks, wrote the rubrics, ran the evaluation and reported the result" ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=Harvey%20wrote%20the%20tasks%2C%20wrote%20the%20rubrics%2C%20ran%20the%20evaluation%20and%20reported%20the%20result)).
- **IQdoc's verdict on them:** buyers should treat vendor-run results as "marketing with arithmetic attached" ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=marketing%20with%20arithmetic%20attached)).
- **Who opts out:** "the ones with the most to lose choose not to be" measured ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=the%20ones%20with%20the%20most%20to%20lose%20choose%20not%20to%20be)).
- **What accuracy misses:** "Knowing when to stop and flag something is not an accuracy metric" ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=Knowing%20when%20to%20stop%20and%20flag%20something%20is%20not%20an%20accuracy%20metric)).

## 5. Evidence is scarce

- **The score:** six signals, "all observable from a public website", scored mechanically out of 10 ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=Six%20signals%2C%20all%20observable%20from%20a%20public%20website)). "Mean 1.99. Median 2. The highest score in the field is 7" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=Mean%201.99.%20Median%202.%20The%20highest%20score%20in%20the%20field%20is%207)).
- **Independent research:** "0 of 95 have independent research published measuring their product" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=0%20of%2095%20have%20independent%20research%20published%20measuring%20their%20product)).
- **Open benchmarks:** "2 of 95 publish a benchmark with the tasks and rubrics open: Harvey and Paxton AI" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=2%20of%2095%20publish%20a%20benchmark%20with%20the%20tasks%20and%20rubrics%20open)); "30 of 95 publish a score with no method attached" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=30%20of%2095%20publish%20a%20score%20with%20no%20method%20attached)), and such a closed benchmark "scores zero rather than negative" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=scores%20zero%20rather%20than%20negative)).
- **Prices and models:** "Seventy-three of 95 publish no price at all" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=Seventy%2Dthree%20of%2095%20publish%20no%20price%20at%20all)); "Forty-five companies selling AI legal work will not say whose AI it is" ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=Forty%2Dfive%20companies%20selling%20AI%20legal%20work%20will%20not%20say%20whose%20AI%20it%20is)).
- **Money does not buy disclosure:** "The ten best-funded companies average 3.10", against 1.86 for the other 85 ([Evidence post](https://www.iqdoc.app/blog/nobody-can-check-any-of-it#:~:text=The%20ten%20best%2Dfunded%20companies%20average%203.10)).

## 6. Legal data and verification layers get acquired

- **Twelve exits:** "Twelve companies in or adjacent to this market have been acquired since 2023" ([Report, ch. 5](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Twelve%20companies%20in%20or%20adjacent%20to%20this%20market%20have%20been%20acquired%20since%202023)). The largest: "vLex to Clio at $1.0B in November 2025 is the largest" ([Report, ch. 5](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=vLex%20to%20Clio%20at%20%241.0B%20in%20November%202025%20is%20the%20largest)) ([vLex](../data/companies/vlex.yaml), [Clio](../data/companies/clio.yaml)).
- **Legora:** "Legora made five acquisitions between March and July 2026" ([Report, Part VI](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Legora%20made%20five%20acquisitions%20between%20March%20and%20July%202026)), including [Qura](../data/companies/qura.yaml) and [Wexler AI](../data/companies/wexler-ai.yaml), which is "Being folded in as Legora's fact layer" ([Report, ch. 5](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Being%20folded%20in%20as%20Legora%27s%20fact%20layer)).
- **IQdoc's forecast:** "at least four more legal AI companies from this survey are acquired before August 2027" ([Report, Part VI](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=at%20least%20four%20more%20legal%20AI%20companies%20from%20this%20survey%20are%20acquired%20before%20August%202027)).

Beyond IQdoc: we traced 25 deals, including all twelve IQdoc lists, and found that legal content and structured data, new verticals and AI products are bought far more often than verification layers. See [acquisitions.md](acquisitions.md).

## 7. "Agents"

- Of 50 agent products, "thirteen are renamed chat assistants" ([Report, ch. 10](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=thirteen%20are%20renamed%20chat%20assistants)).
- Nobody measures whether they finish the task correctly: "no independent party publishes the number either" ([Report, ch. 14](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=no%20independent%20party%20publishes%20the%20number%20either)), so "agentic" "describes an architecture and not a result" ([Report, ch. 14](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=describes%20an%20architecture%20and%20not%20a%20result)).

## 8. Price anchors

| Product | Published price | Source |
|---|---|---|
| [Midpage](../data/companies/midpage.yaml) | $30 and $80 a month | ([Report, ch. 8](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=%2430%20and%20%2480%20a%20month)) |
| Microsoft Legal Agent | $99 per user per month, via E7 | ([Report, ch. 15](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=%2499%20per%20user%20per%20month)) |
| [Paxton AI](../data/companies/paxton-ai.yaml) | $499 a month per seat | ([Report, ch. 8](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=%24499%20a%20month%20per%20seat)) |
| [GC AI](../data/companies/gc-ai.yaml) | $500 a month | ([Report, ch. 8](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=GC%20AI%20%24500%20a%20month)) |
| [Blue J](../data/companies/blue-j.yaml) | $1,498 a year per user | ([Report, ch. 8](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=%241%2C498%20a%20year%20per%20user)) |

"midpage's $30 is the lowest published price anywhere in the 95" ([Report, ch. 8](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=midpage%27s%20%2430%20is%20the%20lowest%20published%20price%20anywhere%20in%20the%2095)).

## What IQdoc tells buyers to ask

- "Ask for the strict one": the all-pass number, not the partial-credit one ([Benchmarks post](https://www.iqdoc.app/blog/who-is-marking-the-exam#:~:text=Ask%20for%20the%20strict%20one)).
- "Which practice area and which jurisdiction was it measured in" ([Report, ch. 19](https://www.iqdoc.app/research/state-of-legal-ai#:~:text=Which%20practice%20area%20and%20which%20jurisdiction%20was%20it%20measured%20in)).
