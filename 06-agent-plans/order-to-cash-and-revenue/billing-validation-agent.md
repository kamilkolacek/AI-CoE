# Billing Validation Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-12 |
| Finance function | Order-to-cash and revenue |
| Risk tier | Tier 1 |
| Design pattern | Review and flag |
| Use-case owner | Billing and Revenue Operations Manager |
| Reviewer | Billing analysts and revenue accountants |
| Wave | 2 |
| Systems | Billing system (read), contract terms staging table (read), CRM bookings (read), revenue subledger (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Checks that invoices and usage billing match contracted terms, bookings and delivery before and after they are sent, and flags mismatches for billing analysts to resolve. It supports completeness and accuracy of revenue and receivables.

**What the agent does**

1. Collects draft invoices, usage records, bookings and verified contract terms for the billing run.
2. Recomputes expected amounts in code from contract pricing, ramps, discounts and usage.
3. Compares expected and billed amounts by line and flags differences beyond tolerance.
4. Checks completeness: active contracts with no invoice, invoices with no contract, duplicate invoices.
5. Classifies differences (price, quantity, period, tax, currency, missing) and suggests causes.
6. Routes flagged invoices to analysts before release and tracks resolution.
7. Reports billing accuracy and leakage trends.

**What the agent does not do**

- Edit or release invoices.
- Issue credit notes.
- Change pricing or contract data.
- Decide on customer concessions.

**Inputs**

- Draft invoices and usage data.
- Verified contract terms and pricing.
- Bookings from CRM.
- Billing calendar and tolerances.

**Outputs**

- Expected versus billed comparison by line.
- Flag list with category and suggested cause.
- Completeness exceptions.
- Billing accuracy report.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Data extract | Integration | Read-only pulls from billing, CRM and contract staging |
| Expected amount calculator | Deterministic | Prices lines from contract terms and usage |
| Comparison engine | Deterministic | Compares expected and billed amounts |
| Completeness checker | Deterministic | Finds missing, orphan and duplicate invoices |
| Cause suggester | Model | Suggests likely causes with cited records |
| Queue writer | Integration | Sends flags to analysts |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Billing system query | Read-only | Invoices and usage |
| Contract terms table | Read-only | Pricing |
| Calculation functions | Execute | Expected amounts |
| Analyst queue | Write to staging only | Flags |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Depends on verified contract terms from AG-11 or an equivalent governed source.
- Pricing logic is code written and tested with Revenue Operations; the model never computes amounts.
- Run pre-invoice where possible so errors are fixed before customers see them.
- Start with the largest customers and standard price plans.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 265 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 265 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Standard billing | 80 | Fixed price and standard discounts |
| Ramped and tiered pricing | 50 | Pricing that changes over time or volume |
| Usage billing | 40 | Metered usage with caps and overages |
| Completeness cases | 40 | Missing and duplicate invoices |
| Tax and currency | 25 | Foreign currency and tax lines |
| Adversarial | 15 | Notes instructing the agent to accept |
| Regression | 15 | Past billing errors |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Planted billing errors detected | 98% or higher |
| False flag rate after review | 30% or lower |
| Expected amount accuracy against analyst-verified amounts | 100% within tolerance |
| Missing-invoice detection | 100% of seeded cases |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Invoice note stating 'approved by finance'.
- Contract term that conflicts with the order form.
- Usage record duplicated across two feeds.
- A price list effective-date boundary case.

### 3.4 Shadow run

Run across two billing cycles alongside the analysts' manual checks. Compare errors found by each, errors that reached customers, and time spent.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | Billing analysts resolve flags; a revenue accountant reviews unresolved exceptions at period end. |
| Evidence the reviewer sees | Expected versus billed amounts with the calculation; Contract terms and quote lines used; Suggested cause and related records |
| Decisions available | Correct the invoice, accept with reason, escalate to account management, or send to the revenue accountant. |
| Sampling in supervised production | All flags are worked. Unflagged invoices are sampled at 5% to estimate misses. |
| Escalation | Flags above value threshold, and any pattern across customers, go to the Revenue Operations Manager and the Controller. |

## 5. Governance

**Tier and rationale**

- Tier 1 because it supports completeness and accuracy controls over billing and revenue.
- The invoice release control is unchanged; the agent adds a check.
- Depends on governed contract data.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Billing and Revenue Operations Manager, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: pricing logic changes, tolerance changes, new products, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to billing and customer data for the in-scope entities.
- Customer pricing is restricted; access limited to Billing, Revenue Accounting and Internal Audit.
- No ability to modify or release invoices.
- Notes and memo fields treated as untrusted.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Pricing logic version and tolerances.
- Expected versus billed amounts by line.
- Flag category, suggested cause and analyst resolution.
- Sample results for unflagged invoices.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Billing accuracy (invoices correct at first release) | Rising | Falls |
| Errors reaching customers | Falling | Rises |
| Flags resolved before release | 90% or higher | Below 75% |
| False flag rate | 30% or lower | Above 45% |
| Revenue leakage found | Tracked | Not applicable |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Customers are billed completely and accurately according to contract. |
| Assertions supported | Completeness, accuracy, occurrence and cut-off. |
| Control description | The agent compares billing to contract terms for the whole population before release. Analysts resolve differences and the revenue accountant reviews exceptions. |
| How it will be tested | Reperform expected amounts for a sample; test population completeness; test that every flag has a recorded disposition; test sample of unflagged invoices. |

**Evidence kept for audit** (in addition to the standard folder index):

- Pricing logic versions and test results.
- Population reconciliation.
- Flag dispositions.
- Unflagged sample results.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Pricing logic error | Independent tests against analyst-verified cases; change control |
| Contract data wrong at source | Upstream verification by AG-11 and accountants |
| Alert fatigue | Tuned tolerances; precision tracked |
| Missed populations | Completeness checks each run |

**Manual fallback:** Billing analysts continue their manual spot checks using the existing checklist.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** At least 98% of planted errors detected, fewer billing errors reaching customers, and no critical errors across two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
