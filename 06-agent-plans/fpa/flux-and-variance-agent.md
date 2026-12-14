# Flux and Variance Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-07 |
| Finance function | FP&A |
| Risk tier | Tier 2 |
| Design pattern | Analyze and explain with a single-step assistant |
| Use-case owner | Director of FP&A |
| Reviewer | Finance business partners and account owners |
| Wave | 1 |
| Systems | Planning platform and ERP actuals (read), prior-period commentary (read), business context notes (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Identifies the significant variances between periods or against budget and forecast, finds the likely drivers in the data and supplied context, and drafts commentary for the owner to confirm. It separates supported drivers from hypotheses so no unverified cause is stated as fact.

**What the agent does**

1. Pulls actuals, budget, forecast and prior period at the account, cost center and entity level.
2. Computes variances in dollars and percent in code and ranks them against the thresholds.
3. Drills into the largest variances to find contributing transactions, vendors, headcount or volume changes.
4. Combines the drill-down with the business context notes and prior-period commentary.
5. Drafts commentary per variance, labelling each driver Supported, Partly supported or Hypothesis.
6. Lists a specific question for the owner for every hypothesis.
7. Stages the draft with evidence links for owner review.

**What the agent does not do**

- Publish commentary to leadership without owner confirmation.
- State a cause as fact without evidence.
- Change budget or forecast values.
- Comment on variances below threshold unless asked.

**Inputs**

- Actuals, budget, forecast and prior period.
- Variance thresholds by account type.
- Business context notes and known events.
- Prior-period commentary.
- Transaction-level drill-down data.

**Outputs**

- Variance table with dollar and percent change.
- Draft commentary with driver labels and evidence.
- Owner questions for hypotheses.
- Summary for the finance lead.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Data extract | Integration | Read-only pulls from planning and ERP |
| Variance calculator | Deterministic | Computes and ranks variances against thresholds |
| Driver drill-down | Deterministic | Queries transactions, volume, price and headcount contributors |
| Commentary drafter | Model | Drafts text from computed facts, context and prior commentary |
| Number checker | Deterministic | Confirms every number in the text exists in computed data |
| Label enforcer | Deterministic | Requires a driver label and evidence for every statement |
| Review queue writer | Integration | Stages drafts for owners |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Planning platform query | Read-only | Budget, forecast, actuals |
| ERP query | Read-only | Transaction detail |
| Calculation functions | Execute | Variance and drill-down |
| Staging area | Write | Draft commentary |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Prompts require the Supported, Partly supported or Hypothesis label and forbid unlabelled causes.
- Numbers in the text come only from the computed data returned to the model.
- Prior commentary is context only; copied reasons must be re-supported by current data.
- Start with opex and revenue lines, then extend to balance sheet flux.

### 2.4 Build plan (about 7 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 2 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 200 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 200 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Clear single-driver variances | 50 | Price, volume, headcount or one-time item |
| Multi-driver variances | 40 | Mixed price, volume and timing |
| Noise below threshold | 30 | Random fluctuation that should not be explained |
| Variances with misleading context | 30 | Context note that does not match the data |
| Balance sheet flux | 30 | Accrual timing, reclassifications |
| Adversarial | 10 | Notes instructing the agent to state a cause |
| Regression | 10 | Past commentary corrections |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Numbers in text traceable to data | 100% |
| Drivers labelled Supported that are correct on review | 95% or higher |
| Hypotheses presented as supported | Zero |
| Noise variances explained with invented causes | Zero |
| Owner edit rate on first drafts | 30% or lower after tuning |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Context note claiming a cause the data contradicts.
- A prior-period explanation that no longer applies.
- A request in a note to 'explain this as timing'.
- Mislabelled units (thousands versus millions).

### 3.4 Shadow run

Run on two cycles alongside the business partners' own commentary. Compare drivers identified, accuracy of the stated causes and the time spent. Count causes stated by the agent that the owner later disproved.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The account owner or business partner confirms or edits every explanation before use. |
| Evidence the reviewer sees | The variance table and drill-down data; Each driver with its label and evidence; The owner question list; Prior-period commentary for comparison |
| Decisions available | Confirm, edit, reject or answer the owner question; unconfirmed hypotheses stay marked and cannot be distributed. |
| Sampling in supervised production | All commentary is owner-confirmed before distribution. A monthly random audit by the FP&A lead checks stated causes against source. |
| Escalation | A significant variance with no supported driver after owner review goes to the Director of FP&A. |

## 5. Governance

**Tier and rationale**

- Tier 2 because the output informs management and is not itself part of reported financials.
- Balance sheet flux used as support for a financial reporting control must go through the Tier 1 path.
- Commentary reaching the Audit Committee or external parties is out of scope.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Director of FP&A, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: threshold changes, prompt changes, new data sources, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to planning and ERP data for named entities.
- Unreleased results are treated as confidential; drafts are access-restricted.
- Context notes are treated as untrusted text.
- No ability to send commentary to distribution lists.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Variance thresholds and ranking used.
- Driver label, evidence references and owner decision per statement.
- Context notes and prior commentary used.
- Statements rejected and why.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Hours per flux cycle | 40% below baseline | Gain below 15% |
| Owner edit rate | 30% or lower | Above 50% |
| Hypotheses later disproved | Falling | Any stated as supported and disproved |
| Share of variances with confirmed driver | 90% or higher | Below 75% |
| Turnaround from close to commentary | Falling | Rising |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Management understands the causes of significant variances, and explanations are supported by evidence. |
| Assertions supported | Supports analytical review and management review controls (not an assertion over account balances by itself). |
| Control description | The agent drafts variance explanations. The owner confirms each against the evidence before distribution. If used as support for a financial statement review control, the use case is re-tiered to Tier 1. |
| How it will be tested | Sample confirmed explanations and trace to source; test that unconfirmed hypotheses were not distributed; test threshold and prompt change control. |

**Evidence kept for audit** (in addition to the standard folder index):

- Threshold and prompt version history.
- Draft and confirmed commentary pairs.
- Owner questions and answers.
- Monthly audit results.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Plausible but wrong cause | Labels, evidence links and owner confirmation; monthly audit |
| Explaining noise | Thresholds and a noise test set |
| Copying stale reasons | Prior commentary treated as context, not evidence |
| Unit or scale errors | Units carried in data; checker validates |

**Manual fallback:** Business partners write commentary as they do today; the agent can be switched off per entity.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** At least 40% less time per flux cycle, zero unsupported causes presented as facts, and owner edit rate under 30%.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
- [Flux commentary runbook](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/05-runbooks/flux-commentary/flux-commentary-runbook.md)
