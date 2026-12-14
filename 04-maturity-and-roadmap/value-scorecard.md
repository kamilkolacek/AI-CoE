# CoE Value Scorecard

## 1. Purpose

One page, reviewed monthly by the CFO and Steering Committee, that answers four questions: Is it working? Is it safe? Are people using it? What does it cost? The scorecard is built from baselines measured before each use case goes live, and benefits are validated with FP&A before they are reported.

## 2. Principles

1. **Baseline first.** No benefit is reported without a measured starting point.
2. **Validated, not claimed.** FP&A or the process owner confirms hours and savings.
3. **Balanced.** Value, quality and control measures sit side by side. A big saving with a rising error rate is not a win.
4. **Conservative.** Report hours returned to the business and capacity created. Do not report headcount savings unless leadership has decided on them.
5. **Same definitions every month.** Changes to a definition are logged.

## 3. Scorecard layout

| Section | Measures | Why |
| --- | --- | --- |
| **A. Value** | Validated hours returned; cycle time change; cost avoided; capacity redeployed | Shows benefit |
| **B. Quality** | Accuracy or match rate; critical errors; reviewer override rate; exception rate | Shows reliability |
| **C. Control and risk** | Tier 1 evidence completeness; open audit findings; incidents and near-misses; inventory completeness | Shows safety and audit readiness |
| **D. Adoption** | Active users; trained staff; champion coverage; use cases by stage | Shows traction |
| **E. Delivery** | Intake-to-production time; reuse rate; backlog size and age | Shows efficiency of the CoE |
| **F. Cost** | Platform and license cost; run cost per use case; team cost; value to cost ratio | Shows return |

## 4. Metric definitions

| Metric | Definition | Source | Owner | Target (example) |
| --- | --- | --- | --- | --- |
| Validated hours returned | (Baseline hours minus current hours) x frequency, confirmed by process owner and FP&A | Baseline workbook; time sampling | FP&A | Rising each quarter |
| Cycle time | Elapsed days from start to completion for the process (for example, close day to final reconciliation) | Close tool | Controllership | Meets or beats baseline |
| Accuracy / match rate | Correct outputs divided by total outputs in review sample | Evaluation and monitoring | Evaluation lead | At or above the use-case threshold |
| Critical errors | Errors that caused or could have caused a misstatement or control failure | Incident log | Controls partner | Zero |
| Reviewer override rate | Share of outputs changed or rejected by reviewers | Review records | Use-case owner | Stable or falling; investigate sudden changes either way |
| Exception rate | Share of items routed to a person | Run logs | Use-case owner | Falling |
| Tier 1 evidence completeness | Tier 1 use cases with a complete audit folder divided by all Tier 1 | Audit folder index | Controls partner | 100% |
| Inventory completeness | AI uses found in quarterly sweep that were already on the inventory | Sweep results | Delivery lead | 95% or higher |
| Open audit findings | Findings not closed, by severity | Issue log | Controls partner | No high findings open beyond due date |
| Incidents and near-misses | Count by severity; mean time to resolve | Incident log | Head of CoE | Falling; fast resolution |
| Active users | Users with a meaningful use in the last 30 days | Platform logs | Enablement lead | Rising to target share of finance staff |
| Trained staff | Finance staff who completed required training | Learning system | Enablement lead | Target share by phase |
| Champion coverage | Sub-functions with an active champion | Champion roster | Enablement lead | 100% |
| Intake-to-production time | Median days from approved intake to supervised production | Delivery tracker | Delivery lead | Falling each quarter |
| Reuse rate | Share of new builds using shared patterns or evaluation sets | Delivery tracker | Delivery lead | Majority by Phase 3 |
| Run cost per use case | Model, platform and support cost per month per use case | Finance and IT | Head of CoE | Stable or falling |
| Value to cost ratio | Validated annual value divided by total annual cost | Computed | FP&A | Above 1 by Year 2 |

## 5. Illustrative scorecard (Northwind Cloud, month 6)

All figures illustrative.

| Section | Measure | Baseline | Month 6 | Status |
| --- | --- | --- | --- | --- |
| Value | Validated hours returned per month | 0 | 420 | On track |
| Value | Reconciliation cycle time (close days) | 6.0 | 4.5 | On track |
| Quality | Match rate on reconciliation agent | n/a | 98.6% | On track |
| Quality | Critical errors | n/a | 0 | On track |
| Quality | Reviewer override rate | n/a | 7% | Watch |
| Control | Tier 1 evidence complete | n/a | 2 of 2 | On track |
| Control | Inventory completeness | 60% | 96% | On track |
| Control | Incidents | n/a | 1 low, 0 high | On track |
| Adoption | Trained finance staff | 0% | 62% | On track |
| Adoption | Champion coverage | 0 of 7 | 6 of 7 | Watch |
| Delivery | Intake-to-production (median days) | n/a | 78 | Watch |
| Cost | Monthly run cost | n/a | $41k | On track |

## 6. Review process

| Step | When | Who |
| --- | --- | --- |
| Data pull and refresh | Business day 5 of each month | Delivery lead |
| Validation of benefits | Business day 8 | FP&A with process owners |
| Review of quality and control sections | Business day 10 | Evaluation lead; Controls partner |
| Narrative and decisions needed | Business day 12 | Head of the CoE |
| Steering Committee review | Monthly meeting | CFO (chair) |

## 7. How to read it

- **Green:** at or better than target; no action needed.
- **Watch:** within 10 percent of target or trending the wrong way for two periods; owner explains and proposes action.
- **Red:** off target or any critical error; action plan within one week; reported to the CFO.

A rising override rate can signal a quality problem. A falling override rate can signal reviewer fatigue. Look at both with deep-check samples.

## 8. Quarterly extras

| Item | Content |
| --- | --- |
| Maturity radar | Scores on the eight dimensions from the [maturity model](maturity-model.md) |
| Portfolio view | Use cases by stage and tier; pipeline value |
| Benefits realization | Validated benefits versus plan; how redeployed capacity was used |
| Risk review | Top risks, emerging threats, regulatory changes |
| Tool review | Usage, cost and risk for each approved tool |

## 9. Baseline method

1. Define the process boundary and the unit of work (for example, one reconciliation, one invoice, one close task).
2. Measure time and quality over at least one full cycle, using time sampling with the people doing the work, not estimates from managers.
3. Record the sample size, method and date in the baseline workbook.
4. Agree the baseline with the process owner and FP&A before build begins.
5. Re-baseline only if the process changes for reasons unrelated to AI, and log the change.

See the [business case model](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/01-strategy/business-case-model.xlsx) in the transformation repo for a worked example.

## 10. Reporting cautions

- Do not report estimated hours saved as dollars saved. Hours returned become savings only if costs actually change.
- Do not average away critical errors. One is enough to review.
- Do not compare across use cases without comparable definitions.
- Do not count the same benefit in two use cases.
- Report what did not work as well as what did.
