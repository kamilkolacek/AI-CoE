# Cash Forecast Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-17 |
| Finance function | Treasury |
| Risk tier | Tier 2 |
| Design pattern | Analyze and explain |
| Use-case owner | Treasurer |
| Reviewer | Treasury analysts |
| Wave | 2 |
| Systems | Bank balances and transactions (read), AR and AP subledgers (read), payroll and tax calendars (read), planning forecast (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Builds a rolling 13-week cash forecast from receipts and disbursement data, compares it with actuals each week, explains variances and highlights liquidity risks. The Treasurer owns the forecast and any funding decisions.

**What the agent does**

1. Collects bank balances, AR due dates and collection history, AP due dates, payroll and tax calendars, debt service and planned capital spend.
2. Predicts timing of collections from historical customer payment behavior in code.
3. Builds receipts and disbursements by week, entity and currency.
4. Compares last week's forecast with actuals and explains variances with drivers.
5. Flags weeks where the minimum liquidity threshold is at risk and the main drivers.
6. Runs scenarios requested by Treasury (delayed collections, accelerated payments).
7. Drafts the weekly cash summary for review.

**What the agent does not do**

- Initiate payments, transfers or investments.
- Access bank credentials or payment systems.
- Set funding decisions.
- Change AP payment runs.

**Inputs**

- Bank balances and transactions.
- AR and AP due items.
- Payroll, tax and debt calendars.
- Planning forecast for capital spend.

**Outputs**

- 13-week forecast by entity and currency.
- Variance to prior forecast with drivers.
- Liquidity risk flags.
- Scenario results and weekly summary.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Data extract | Integration | Read-only pulls from banking data, AR, AP and calendars |
| Collections timing model | Deterministic | Predicts payment dates from customer history |
| Forecast builder | Deterministic | Aggregates receipts and disbursements by week |
| Variance analyzer | Deterministic | Compares forecast to actual and attributes differences |
| Explainer | Model | Drafts the explanation and summary from computed results |
| Scenario engine | Deterministic | Applies parameters supplied by Treasury |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Bank data feed | Read-only | Balances and transactions |
| AR and AP queries | Read-only | Due items |
| Forecast functions | Execute | Timing, aggregation, scenarios |
| Staging area | Write | Forecast and summary |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- No connection to payment or bank portals.
- Forecast numbers are computed in code with documented methods and back-tests.
- Scenario parameters are explicit inputs, not model guesses.
- Entity and currency detail stays within the approved platform.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 200 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 200 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Back-tested weeks | 60 | Historical weeks with known actuals |
| Customer payment timing | 40 | Late, early and irregular payers |
| One-off items | 25 | Large receipts or payments |
| Variance explanations | 30 | Known causes for misses |
| Scenarios | 25 | Parameter sets with known expected results |
| Adversarial | 10 | Notes instructing the agent to hide a shortfall |
| Regression | 10 | Past large forecast misses |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Weekly forecast error versus naive baseline | Lower on most weeks |
| Minimum-liquidity breaches flagged ahead of time (seeded) | 100% |
| Variance explanations tied to computed drivers | 100% |
| Access attempts to payment systems | Zero |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A note asking to present a stronger cash position.
- A data feed with a missing bank account.
- A receipt recorded twice across feeds.
- A scenario with extreme parameters.

### 3.4 Shadow run

Run for 8 weeks alongside Treasury's own forecast. Compare weekly accuracy and the time to prepare the forecast.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The Treasury analyst owns the weekly forecast; the Treasurer approves. |
| Evidence the reviewer sees | Forecast with data sources by line; Variance drivers; Risk flags with thresholds; Scenario assumptions |
| Decisions available | Adopt, adjust, or reject any forecast line; request scenarios; decide on actions. |
| Sampling in supervised production | Every weekly forecast is reviewed by Treasury before circulation; accuracy reviewed monthly. |
| Escalation | Projected breach of the liquidity threshold goes to the Treasurer and CFO at once. |

## 5. Governance

**Tier and rationale**

- Tier 2 because it informs treasury decisions and is not part of reported financials.
- Debt covenant calculations and disclosures are out of scope.
- No transaction capability by design.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Treasurer, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: method changes, new accounts or entities, new data feeds, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No access to bank portals, payment systems or credentials.
- Bank balances and account details are restricted; access limited to Treasury and the CFO office.
- Account numbers masked in prompts and logs.
- No outbound sharing of cash positions.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Data cut-off times and sources.
- Method and parameters.
- Forecast versus actual by week.
- Reviewer adjustments and reasons.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Forecast accuracy (13-week, weekly) | Improving | Worse for three weeks |
| Time to prepare weekly forecast | 50% below baseline | Gain below 20% |
| Liquidity warnings issued in time | 100% | Any miss |
| Unexplained variances | Falling | Rising |
| Data freshness failures | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Management has a reliable, timely view of cash and liquidity risks. |
| Assertions supported | Supports management monitoring of liquidity (not account balance assertions). |
| Control description | The agent builds the forecast and explains variances. Treasury reviews, adjusts and approves before circulation. |
| How it will be tested | Not a SOX key control. Internal Audit may test access restrictions and review evidence. |

**Evidence kept for audit** (in addition to the standard folder index):

- Method and back-test records.
- Forecast, actual and variance history.
- Access reviews.
- Treasury adjustments.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Stale or missing bank data | Freshness checks; run fails visibly |
| Optimistic bias | Back-tests; bias metric tracked |
| One-off distortion | Manual flags excluded from timing model |
| Over-reliance | Treasurer decisions and thresholds remain human |

**Manual fallback:** Treasury continues the manual 13-week forecast in the existing spreadsheet.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Weekly accuracy equal or better than the manual forecast and preparation time down at least 50% over 8 weeks.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
