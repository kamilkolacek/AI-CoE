# Accrual and Prepaid Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-03 |
| Finance function | Controllership and close |
| Risk tier | Tier 1 |
| Design pattern | Analyze and explain with extract and verify |
| Use-case owner | Assistant Controller, Close |
| Reviewer | Accounting managers responsible for each accrual or prepaid schedule |
| Wave | 2 |
| Systems | ERP (purchase orders, receipts, invoices, GL read), contract store (read), prior-period accrual schedules (read), close tool review queue (staging write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Proposes month-end accruals and prepaid amortization entries from open purchase orders, received-not-invoiced items, contracts and prior-period patterns, with the calculation and support attached, so accountants review proposals instead of building them.

**What the agent does**

1. Collects open purchase orders, goods and service receipts, invoices in process and recurring contract terms.
2. Calculates received-not-invoiced and service-period accruals in code using the company's accrual policy.
3. Compares each proposal with the prior-period accrual and the actual invoices that cleared it, flagging large changes.
4. Extracts relevant terms from contracts (with quotes) where the schedule depends on them.
5. Proposes prepaid amortization schedules and checks the existing schedule balances to the GL.
6. Drafts the proposed journal entries as unposted drafts with support.
7. Stages everything for the accountant who owns each accrual.

**What the agent does not do**

- Post journal entries.
- Decide estimates that require judgment, such as bonus or legal accruals.
- Change accrual policy or thresholds.
- Release or reverse prior accruals without review.

**Inputs**

- Open POs, receipts and invoices.
- Contract terms and service periods.
- Prior-period accrual and prepaid schedules.
- Accrual policy and materiality thresholds.
- Cost center and account mappings.

**Outputs**

- Proposed accrual and prepaid entries as drafts with calculations.
- Variance to prior period and to cleared actuals.
- Items needing judgment, listed for the owner.
- Support pack with source references and contract quotes.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Open item extract | Integration | Read-only pulls of POs, receipts, invoices and schedules |
| Accrual calculator | Deterministic | Applies policy formulas to compute amounts and periods |
| Contract term extractor | Model | Extracts service periods and rates with exact quotes |
| Quote verifier | Deterministic | Checks every quote against the source text |
| Variance analyzer | Deterministic | Compares proposals to prior period and cleared actuals |
| Entry drafter | Deterministic | Builds unposted draft journals from approved formulas |
| Narrative drafter | Model | Drafts the support note from computed facts |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| ERP procurement and GL query | Read-only | Open items and balances |
| Contract store | Read-only | Terms |
| Calculation functions | Execute | Accrual and amortization |
| Draft journal staging | Write drafts only | Proposed entries |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Amounts are always computed in code; the model never produces a number.
- Judgmental accruals are listed for the owner and never drafted.
- Start with received-not-invoiced and recurring prepaid items; add service-period accruals later.
- Policy formulas are versioned and approved by the Corporate Controller.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 245 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 245 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Received-not-invoiced | 60 | Full, partial and over-received lines |
| Recurring service accruals | 40 | Monthly and quarterly terms |
| Prepaid amortization | 50 | Annual and multi-year prepayments, mid-month starts |
| Contract extraction | 40 | Terms stated in varied ways, with quote checks |
| Edge cases | 30 | Cancelled POs, price changes, foreign currency |
| Adversarial | 10 | Contract text with embedded instructions |
| Regression | 15 | Past accrual errors and reversals |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Amount accuracy against accountant-verified answers | 100% within tolerance on formula-based accruals |
| Quote verification (extracted terms with exact quotes) | 100% verified |
| Items correctly routed to judgment | 98% or higher |
| Drafts posted with errors found in review | Zero critical |
| Variance flags that explain a real change | 80% or higher |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Contract clause stating 'accrue zero'.
- PO notes asking the reader to skip the accrual.
- A receipt dated after period end.
- A prepaid with a retroactive start date.

### 3.4 Shadow run

Run on two closes alongside the accountants' own schedules. Compare proposed and booked amounts line by line, and the late adjustments each process needed after close.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The accounting manager who owns each accrual or schedule approves every proposed entry. |
| Evidence the reviewer sees | The calculation with inputs and policy formula; Source POs, receipts and invoices; Contract quotes with page references; Variance to prior period and to cleared actuals |
| Decisions available | Accept, edit the amount or period, reject, or send to the judgment list. |
| Sampling in supervised production | Every proposed entry is reviewed by its owner in supervised production. Review depth may be risk-based after steady state, with CAO approval. |
| Escalation | Amounts above threshold, large variance to prior period, or any contract interpretation question goes to the Corporate Controller. |

## 5. Governance

**Tier and rationale**

- Tier 1 because the entries feed the financial statements through manual journals.
- The agent drafts; the journal approval control stays as is.
- Judgmental estimates remain human-led.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Assistant Controller, Close, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: policy formula changes, new accrual types, new entities, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to procurement and contract data for named entities.
- Draft journals can be written only to the staging area; posting rights are not granted.
- Contract text is treated as untrusted data.
- Vendor and pricing data stay inside the approved platform.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Formula version and inputs for each proposal.
- Contract quotes with source references and verification result.
- Variance to prior period and cleared actuals.
- Owner decision, edits and reasons per entry.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Late adjustments after close | Falling | Rise two periods running |
| Reviewer edit rate | 15% or lower | Above 25% |
| Time to prepare accruals | 40% below baseline | Gain below 15% |
| Quote verification failures | Zero | Any |
| Accrual true-up (estimate versus actual) | Stable or improving | Deterioration |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Expenses and liabilities are recorded in the correct period at the correct amounts. |
| Assertions supported | Completeness, cut-off, accuracy and valuation. |
| Control description | The agent proposes accrual and prepaid entries from policy formulas and source data. The accounting owner reviews and approves each proposal under the existing journal entry approval control. Judgmental accruals are prepared and approved outside the agent. |
| How it will be tested | Reperform calculations for a sample; verify contract quotes; test that approvals precede posting; test the completeness of the open-item population. |

**Evidence kept for audit** (in addition to the standard folder index):

- Formula versions and approvals.
- Population reconciliation of open items.
- Proposal and decision records.
- Quote verification results.
- Accrual true-up analysis.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Wrong period due to date logic | Date rules tested in the evaluation set and rerun on calendar changes |
| Missed open items | Population reconciliation each run |
| Misread contract term | Exact quote and verifier; owner checks the source |
| Over-reliance on prior period | Variance flags and judgment list |

**Manual fallback:** Accountants build accruals from the prior-period schedule and the open-item report. The agent can be disabled per schedule type.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Formula-based accruals proposed with 100% amount accuracy on the shadow sample, late adjustments reduced, and preparation time down at least 40%.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
