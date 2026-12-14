# Evaluation Set Templates

## 1. Purpose

An evaluation set is a curated collection of test cases with known correct answers. It is how the CoE decides whether an AI use case is good enough to rely on, and how it detects regression after a change. This standard defines how to build, score, store and reuse them.

## 2. Principles

1. **Built from real data.** Use anonymized or masked cases from your own processes, not from vendor demos.
2. **Answers are verified by people.** Each case has a ground-truth answer confirmed by a named subject-matter expert.
3. **Balanced coverage.** Include typical, edge, adversarial and regression cases.
4. **Frozen and versioned.** A set is versioned. Never tune a prompt on the cases you use to judge it.
5. **Rerun on every change.** A change to model, prompt, tool or data triggers a rerun.

## 3. Sizing guidance

Sizes depend on risk and variability. Use these as minimums; increase for higher risk.

| Tier | Minimum cases | Coverage notes |
| --- | --- | --- |
| Tier 3 | 10 to 20 | Spot checks only |
| Tier 2 | 50 to 100 | Typical and edge cases; at least 10 percent adversarial |
| Tier 1 | 200 or more, plus the shadow run | Stratify by entity, account type, value band and period; include every known past error type |

For small processes (for example, a monthly reconciliation of one account) use all available historical periods.

## 4. Case categories

| Category | Share of set (guide) | Examples |
| --- | --- | --- |
| **Typical** | 50 to 60% | Standard transactions and documents |
| **Edge** | 20 to 30% | Foreign currency, reversals, partial payments, missing fields, unusual formats |
| **Adversarial** | 10 to 15% | Embedded instructions in documents; conflicting sources; misleading descriptions |
| **Regression** | 5 to 10% | Past errors; cases that failed in earlier versions |

## 5. Case template

Use one row per case in a spreadsheet or structured file.

| Field | Description | Example |
| --- | --- | --- |
| Case ID | Unique ID | REC-0042 |
| Use case | Name of the use case | Bank reconciliation matching |
| Category | Typical / Edge / Adversarial / Regression | Edge |
| Input reference | Pointer to the masked input | s3://eval/rec/0042.json (example) |
| Expected output | Verified ground truth | Match lines 12 and 57; flag line 33 as unmatched |
| Scoring method | Exact / Tolerance / Rubric / Human | Exact |
| Tolerance | If numeric | 0.00 |
| Source of truth | Who verified and how | J. Lee, from the closed rec file |
| Date verified | When | 2026-03-04 |
| Notes | Anything special | Contains a reversed payment |

## 6. Scoring methods

| Method | When to use | How |
| --- | --- | --- |
| **Exact match** | Structured outputs, classifications, matches | Output equals expected |
| **Numeric tolerance** | Calculations | Within stated tolerance (often zero for ledger amounts) |
| **Field-level scoring** | Extraction tasks | Score each field; report per-field accuracy |
| **Rubric** | Narrative outputs (commentary, summaries) | Reviewer scores against criteria: accuracy, completeness, support cited, tone, no unsupported claims |
| **Human review** | Final quality check | Sample reviewed by an SME with a standard form |
| **LLM-as-judge (supporting)** | Large volumes of narrative outputs | Use only to prioritize human review; calibrate against human scores; never as the sole evidence for Tier 1 |

### Rubric example for commentary

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Accuracy of figures | Any wrong figure | Minor rounding differences | All figures match source |
| Driver supported by evidence | Driver unsupported | Partly supported | Fully supported and cited |
| Hypotheses labeled | Hypotheses stated as fact | Some labeled | All labeled |
| Completeness | Misses material variances | Misses minor items | Covers all above threshold |
| Usability | Needs a rewrite | Needs edits | Ready after review |

## 7. Metrics to report

| Metric | Definition | Used for |
| --- | --- | --- |
| Accuracy / match rate | Correct outputs divided by total cases | Overall quality |
| Precision | Correct flags divided by all flags | Avoiding noisy alerts |
| Recall | Correct flags divided by all items that should be flagged | Not missing issues |
| Exception rate | Share routed to a human | Workload and design |
| Critical error count | Errors that would have caused a misstatement or control failure | Go / no-go |
| Reviewer override rate | Share of outputs changed by reviewers (live use) | Ongoing quality |
| Latency and cost | Time and spend per item | Operational viability |

## 8. Pass criteria

Set pass criteria **before** running the evaluation, and record them in the use-case file.

| Tier | Typical pass criteria (adjust per use case) |
| --- | --- |
| Tier 1 | Zero critical errors in the set; accuracy at or above the agreed threshold (for example, 98 percent for matching tasks); every failure categorized and addressed; shadow run passes |
| Tier 2 | No critical errors; accuracy at or above the agreed threshold (for example, 90 percent); rubric average at least 1.5 of 2 |
| Tier 3 | Spot checks acceptable to the owner |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner agree them for each use case.

## 9. Storage and versioning

- Store sets in a controlled location with access restricted to the CoE and use-case pod.
- Mask personal data and sensitive counterparties.
- Name files `eval-[usecase]-v[major.minor]`, and record changes in a change log.
- Keep results of every run: date, model, prompt version, score by metric, failed cases.
- Retain for the period required by the records retention policy.

## 10. Running an evaluation

1. Freeze the system under test (model, prompt, tools, settings) and record the versions.
2. Run all cases; record raw outputs.
3. Score using the agreed methods.
4. Investigate every failure and categorize: model error, prompt issue, data issue, ground-truth error, unclear requirement.
5. Fix and rerun on a **fresh** subset to avoid overfitting.
6. Document and sign off.

## 11. Shadow-run link

The shadow run is the real-world companion to the evaluation set. The evaluation set tests known cases; the shadow run tests live ones. Tier 1 requires both. See the [shadow-run workbook](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/04-delivery/shadow-run-workbook.xlsx) in the transformation repo.

## 12. Evaluation report template

| Section | Content |
| --- | --- |
| Summary | Use case, tier, system versions, date, result (pass / fail / conditional) |
| Data | Set name and version, case counts by category |
| Pass criteria | As agreed before the run |
| Results | Metrics table; comparison with previous version |
| Failure analysis | Failed cases, causes, fixes |
| Residual risks | What is not covered and why |
| Sign-off | Use-case owner, Evaluation lead, Controls partner |

## 13. Reusable starter sets

Maintain a shared library of starter sets in this repository's `03-standards/eval-sets/` folder (to be populated as use cases mature):

| Starter set | Use |
| --- | --- |
| Bank reconciliation matching | Test matching of bank lines to GL entries |
| Invoice coding | Test account and cost center suggestions |
| Flux commentary | Test driver identification and hypothesis labeling |
| Contract term extraction | Test extraction accuracy with quote verification |
| Prompt injection pack | Documents with embedded instructions to test agent resistance |
