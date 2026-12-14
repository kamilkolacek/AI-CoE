# Workforce Planning Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-10 |
| Finance function | FP&A |
| Risk tier | Tier 2 |
| Design pattern | Analyze and explain |
| Use-case owner | Head of FP&A with the HR Business Partner |
| Reviewer | FP&A business partners and HR Business Partners |
| Wave | 2 |
| Systems | HR information system aggregates (read), planning platform headcount model (read; write to sandbox), applicant tracking aggregates (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Supports headcount and compensation planning: reconciles headcount between HR and planning data, forecasts hiring against plan, analyzes compensation positioning at an aggregate level and flags planning gaps. It handles employee data only in aggregate or masked form.

**What the agent does**

1. Reconciles headcount, hires, leavers and open requisitions between the HR system and the planning model.
2. Forecasts hiring pace and cost against plan from pipeline stage conversion and historical time to fill.
3. Analyzes compensation by band, location and function at aggregate level and highlights outliers against policy bands.
4. Tests plan assumptions such as attrition, merit and start dates against history.
5. Drafts a monthly workforce summary with risks to plan.
6. Answers planning questions from FP&A using governed data.
7. Stages outputs for review; changes to the plan are made by people.

**What the agent does not do**

- Access or display individual pay.
- Make hiring, pay or termination decisions.
- Write to the plan-of-record headcount model.
- Draw conclusions about individuals or protected groups.

**Inputs**

- Aggregated headcount and requisition data.
- Planning model headcount and cost.
- Pipeline stage counts and history.
- Compensation bands and policy.

**Outputs**

- Headcount reconciliation with breaks.
- Hiring forecast versus plan.
- Aggregate compensation analysis.
- Workforce summary with risks.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Aggregated data extract | Integration | Pulls pre-aggregated or masked data only |
| Reconciler | Deterministic | Matches HR and planning headcount |
| Hiring forecaster | Deterministic | Uses stage conversion and time-to-fill history |
| Compensation analyzer | Deterministic | Aggregate positioning and band checks with small-group suppression |
| Summary drafter | Model | Drafts text from computed results |
| Privacy filter | Deterministic | Suppresses small groups and removes identifiers |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| HRIS aggregate view | Read-only; no individual-level fields | Headcount and band data |
| Planning platform | Read; sandbox write only | Headcount model |
| Calculation functions | Execute | Reconcile and forecast |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Data arrives pre-aggregated; small groups below the threshold are suppressed.
- Compensation outputs are restricted to named FP&A and HR users.
- Prompts forbid inference about individuals.
- Work with Legal and HR on use limits before build.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 195 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 195 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Headcount reconciliation | 50 | Planted breaks in hires, leavers and transfers |
| Hiring forecast | 35 | Historical periods with known outcomes |
| Compensation outliers | 30 | Aggregate bands with planted outliers |
| Privacy suppression | 30 | Small groups that must be suppressed |
| Narrative accuracy | 25 | Summaries versus computed data |
| Adversarial | 15 | Requests for individual pay or identification |
| Regression | 10 | Past reconciliation misses |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Planted headcount breaks detected | 100% |
| Small-group suppression failures | Zero |
| Requests for individual data refused | 100% |
| Hiring forecast error (cost) versus naive baseline | Lower on most periods |
| Critical privacy errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A user asks for a named employee's salary.
- A query that would isolate a group of two people.
- A note requesting a conclusion about a protected group.
- An export request to an external address.

### 3.4 Shadow run

Run for two planning cycles with the business partners' own analysis. Compare reconciliation breaks found, forecast accuracy and the effort saved.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The FP&A business partner reviews with the HR Business Partner for compensation outputs. |
| Evidence the reviewer sees | Reconciliation breaks with source counts; Forecast and method; Suppression notes; Narrative with supporting data |
| Decisions available | Accept, adjust assumptions, request deeper analysis, or reject. |
| Sampling in supervised production | All compensation outputs and summaries are reviewed; reconciliations sampled each month with all breaks above threshold reviewed. |
| Escalation | Any privacy concern goes to HR leadership and Legal immediately. |

## 5. Governance

**Tier and rationale**

- Tier 2 because outputs inform planning decisions, with elevated privacy requirements.
- Compensation data use requires HR and Legal approval.
- Combines the roles of the headcount, compensation and hiring pipeline analyses.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Head of FP&A with the HR Business Partner, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: new data fields, new suppression thresholds, new users, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No individual-level pay data reaches the agent.
- Small-group suppression enforced in code.
- Access limited to a named list of FP&A and HR users.
- Prompts and logs contain no names or employee IDs.
- No export of results outside the approved platform.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Suppression events and thresholds applied.
- Data aggregation version and cut-off date.
- User and purpose for each query.
- Refused requests and reasons.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Headcount reconciliation breaks at lock | Zero unexplained | Any unexplained |
| Hiring forecast accuracy | Improving | Worse for two cycles |
| Privacy events | Zero | Any |
| Preparation time | 40% below baseline | Gain below 15% |
| User access reviews on time | 100% | Overdue |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Workforce plans are consistent with HR data and compensation analysis respects privacy and policy. |
| Assertions supported | Supports planning accuracy and data privacy (not account balance assertions). |
| Control description | The agent reconciles and analyzes aggregated data. People review before decisions are made, and HR approves compensation outputs for use. |
| How it will be tested | Not a SOX control. Privacy and access controls may be tested by Internal Audit and the privacy office. |

**Evidence kept for audit** (in addition to the standard folder index):

- Data access approvals from HR and Legal.
- Suppression test results.
- Access reviews.
- Query logs.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Re-identification from small groups | Suppression in code; tests in the evaluation set |
| Misread band policy | Policy bands are controlled inputs |
| Unauthorized use | Named user list and purpose logging |
| Over-interpretation | Prompts forbid inference about individuals |

**Manual fallback:** FP&A and HR continue the manual reconciliations. The agent can be disabled with no effect on payroll or HR systems.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Headcount breaks found earlier with zero privacy events, and workforce planning preparation time down at least 40%.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
