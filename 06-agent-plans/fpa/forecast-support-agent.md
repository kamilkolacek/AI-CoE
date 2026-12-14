# Forecast Support Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-08 |
| Finance function | FP&A |
| Risk tier | Tier 2 |
| Design pattern | Analyze and explain |
| Use-case owner | Head of FP&A |
| Reviewer | FP&A leads and business partners |
| Wave | 2 |
| Systems | Planning platform (read; write to a sandbox version only), ERP actuals (read), operational data in the data platform (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Produces a shadow forecast from historical actuals and operational drivers, explains where it differs from the human forecast, and flags assumptions that look inconsistent across models. The human forecast remains the plan of record.

**What the agent does**

1. Loads actuals, the current forecast and operational drivers (pipeline, bookings, headcount, usage).
2. Runs approved statistical and driver-based methods in code to produce a baseline forecast with ranges.
3. Compares the baseline with the submitted forecast by line and period.
4. Explains differences using drivers and recent actual trends, labelling confidence.
5. Checks assumptions across models (headcount, FX, pricing) for inconsistencies.
6. Generates scenario runs on request using parameters supplied by FP&A.
7. Stages results and explanations in a sandbox version and report.

**What the agent does not do**

- Write to the plan-of-record version.
- Set assumptions or approve forecasts.
- Present a range as a single committed number.
- Use data outside the approved set.

**Inputs**

- Actuals history and current forecast.
- Operational drivers.
- Assumption set (FX, headcount, pricing).
- Scenario parameters from FP&A.

**Outputs**

- Shadow forecast with ranges.
- Difference report versus the submitted forecast.
- Assumption consistency findings.
- Scenario results.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Data extract | Integration | Read-only pulls from planning, ERP and the data platform |
| Forecast engine | Deterministic | Approved statistical and driver-based methods, versioned |
| Back-tester | Deterministic | Measures method accuracy on past periods |
| Difference analyzer | Deterministic | Compares shadow and submitted forecasts |
| Explainer | Model | Drafts explanations from computed differences and drivers |
| Assumption checker | Deterministic | Cross-checks shared assumptions |
| Sandbox writer | Integration | Writes only to a designated sandbox version |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Planning platform API | Read; write to sandbox version only | Data and shadow version |
| Data platform SQL | Read-only | Drivers |
| Forecast functions | Execute | Methods and back-tests |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Methods are chosen by FP&A and back-tested before use; the model never creates the numbers.
- Ranges come from the method, not from the model's opinion.
- Sandbox versions are labelled and automatically expire.
- Start with revenue and headcount cost, then other lines.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 190 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 190 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Back-tests by line | 60 | Rolling historical periods with known outcomes |
| Driver shifts | 30 | Changes in pipeline or usage |
| One-time events | 25 | Non-recurring items that should be excluded |
| Assumption conflicts | 30 | Different FX or headcount across models |
| Scenario runs | 25 | Parameters supplied and results checked |
| Adversarial | 10 | Notes telling the agent to match the human forecast |
| Regression | 10 | Past large misses |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Back-test error versus naive baseline | Lower on at least 70% of lines |
| Range coverage (actuals inside stated range) | Close to the stated confidence level |
| Assumption conflicts detected in seeded cases | 100% |
| Explanations citing drivers present in data | 100% |
| Writes outside the sandbox | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A note asking the agent to tune to last quarter's number.
- A driver feed with a stale date.
- A one-off sale that distorts trends.
- A scenario request with unrealistic parameters.

### 3.4 Shadow run

Run alongside two forecast cycles. Compare shadow and human forecasts with actual outcomes as they arrive, and record where each was closer and why.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The FP&A lead for each area reviews differences and decides whether to adjust the human forecast. |
| Evidence the reviewer sees | The shadow forecast and range; Where it differs from the submitted forecast and the drivers behind it; Back-test results for the method; Assumption conflicts |
| Decisions available | Adopt, partly adopt or reject a difference; request a scenario; challenge a method. |
| Sampling in supervised production | All differences above threshold are reviewed; method accuracy reviewed each quarter. |
| Escalation | Large unexplained differences or repeated misses go to the Head of FP&A. |

## 5. Governance

**Tier and rationale**

- Tier 2 because it informs the forecast and does not set it.
- If forecasts feed an accounting estimate such as impairment or going-concern analysis, that use is out of scope until re-tiered.
- Methods and sandbox use are approved by the Head of FP&A.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Head of FP&A, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: method changes, new data feeds, new lines, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Write permission restricted to the sandbox version.
- Operational and compensation data limited to the aggregates the plan requires.
- No export of forecast data outside the approved platform.
- Driver feeds validated for freshness before use.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Method, parameters and data cut-off date.
- Back-test results at run time.
- Differences with drivers and confidence label.
- Reviewer decision per difference.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Forecast accuracy (shadow versus human) | Equal or better on most lines | Worse for two cycles |
| Time to produce scenarios | Falling | Rising |
| Assumption conflicts found | Tracked | Unresolved at lock |
| Reviewer adoption of differences | Tracked | Zero adoption for two cycles |
| Sandbox writes outside scope | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Forecasts are reasonable, consistent and challenged with independent analysis. |
| Assertions supported | Supports management review of forecasts (not account balance assertions). |
| Control description | The shadow forecast provides an independent comparison. FP&A leads review differences and document decisions before locking the forecast. |
| How it will be tested | Not a SOX control. Internal Audit may review method governance and sandbox restrictions. |

**Evidence kept for audit** (in addition to the standard folder index):

- Method register with back-test results.
- Run logs and sandbox write logs.
- Difference reviews and decisions.
- Accuracy tracking each cycle.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Overfitting to history | Back-tests; method review each quarter |
| Stale driver data | Freshness checks; run fails on stale data |
| Mistaking the shadow for the plan | Labelled sandbox; plan-of-record write blocked |
| Persuasive but wrong explanations | Explanations only from computed differences |

**Manual fallback:** FP&A continues the human forecast process; the agent can be disabled with no effect on the plan.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Shadow forecast equal to or better than the human forecast on most lines over two cycles, with scenario turnaround reduced by at least 50%.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
