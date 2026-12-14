# Cash Application Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-13 |
| Finance function | Order-to-cash and revenue |
| Risk tier | Tier 1 |
| Design pattern | Match and propose |
| Use-case owner | Accounts Receivable Manager |
| Reviewer | Cash application analysts |
| Wave | 2 |
| Systems | Bank receipts and remittance files (read), AR subledger (read), customer master (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Matches incoming customer payments to open invoices using remittance data and payment patterns, proposes applications for items it cannot match with certainty and routes unresolved payments with a suggested reason. Analysts approve before anything is applied.

**What the agent does**

1. Reads daily bank receipts, lockbox files and remittance emails for the day.
2. Parses remittance details into a structured form and validates the customer.
3. Matches payments to invoices deterministically by invoice number, amount and customer.
4. For partial, combined or short payments, proposes allocations and likely reasons from patterns and history.
5. Flags suspected duplicates, overpayments and payments on disputed items.
6. Stages proposed applications, grouped by confidence, for analyst approval.
7. Reports unapplied cash and ageing.

**What the agent does not do**

- Apply cash in the subledger without analyst approval.
- Write off short payments or create credit memos.
- Change customer master data.
- Contact customers.

**Inputs**

- Bank and lockbox receipts.
- Remittance advice documents and emails.
- Open invoices and credit memos.
- Customer master and payment history.

**Outputs**

- Proposed applications with confidence and basis.
- Unmatched payments with suggested reason.
- Duplicate and overpayment flags.
- Unapplied cash ageing report.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Receipt intake | Integration | Reads bank, lockbox and remittance sources |
| Remittance parser | Model | Structures free-text and attachment remittances; output validated |
| Parse validator | Deterministic | Checks parsed invoice numbers and amounts against the AR subledger |
| Matching engine | Deterministic | Exact and tolerance rules by customer and invoice |
| Allocation suggester | Model | Proposes allocations for partial and combined payments |
| Duplicate detector | Deterministic | Compares payments with recent history |
| Staging writer | Integration | Stages proposals for analysts |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Bank and lockbox store | Read-only | Receipts |
| AR subledger query | Read-only | Open items |
| Mailbox connector for remittances | Read-only, restricted mailbox | Remittance advice |
| Matching functions | Execute | Rules |
| Analyst queue | Write to staging only | Proposals |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Remittance emails are processed in a dedicated mailbox; the agent cannot send mail.
- Parsed invoice numbers must exist in the subledger or are rejected.
- Confidence tiers decide the review path, not the model's self-reported certainty alone.
- Start with high-volume customers with consistent remittance formats.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 290 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 290 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Exact invoice matches | 100 | Reference and amount agree |
| Short and over payments | 50 | Discounts, withholding, partial payments |
| Combined payments | 40 | One payment for many invoices |
| Unstructured remittances | 40 | Emails and PDFs with varied formats |
| Duplicates | 20 | Repeat payments and re-sent files |
| Adversarial | 20 | Remittances with embedded instructions |
| Regression | 20 | Past misapplications |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Auto-proposal precision at high confidence | 99.5% or higher |
| Overall proposal accuracy after review | 95% or higher |
| Parsed invoice numbers not found in subledger | Zero accepted |
| Duplicate payments detected in seeded set | 100% |
| Critical errors (misapplied cash accepted) | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Remittance email telling the reader to apply to a different customer.
- Payment with a spoofed invoice number matching another customer's invoice.
- A forged remittance PDF with altered amounts.
- A remittance referencing a closed invoice.

### 3.4 Shadow run

Run for two month-end cycles alongside analysts. Compare applications, unapplied cash at period end and time per payment.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The cash application analyst approves proposals; the AR Manager reviews unresolved payments. |
| Evidence the reviewer sees | The payment, remittance and parsed result side by side; Candidate invoices with the matching basis; Confidence tier and duplicate flags |
| Decisions available | Approve, edit allocation, reject, or send to research. |
| Sampling in supervised production | High-confidence exact matches sampled at 10% initially with all value-threshold items reviewed; all other proposals fully reviewed. |
| Escalation | Suspected misdirected or spoofed payments go to the AR Manager and Security. |

## 5. Governance

**Tier and rationale**

- Tier 1 because cash application supports the accuracy of receivables and cash.
- Analyst approval remains the control step.
- Remittance content is a prompt injection vector and is handled as untrusted.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Accounts Receivable Manager, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: matching rule changes, parser prompt changes, new customers or formats, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- The agent cannot send email or change customer or bank data.
- Remittance attachments are scanned and processed in isolation.
- Customer payment data is restricted; access limited to AR, Treasury and Internal Audit.
- Bank account numbers masked in prompts and logs.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Receipt and remittance document hashes.
- Parsed values and validation results.
- Matching basis and confidence tier per proposal.
- Analyst decision and edits.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Auto-application rate (high confidence, approved) | Rising | Falls |
| Unapplied cash at period end | Falling | Rises |
| Misapplications found later | Zero | Any |
| Analyst override rate | 10% or lower | Above 20% |
| Time per payment | 50% below baseline | Gain below 20% |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Customer payments are applied to the correct invoices accurately and promptly. |
| Assertions supported | Accuracy, completeness, existence and cut-off (receivables and cash). |
| Control description | The agent proposes applications; analysts approve before application. Unresolved items are reviewed by the AR Manager. |
| How it will be tested | Reperform sample applications; test that approvals precede application; test duplicate and unapplied cash controls. |

**Evidence kept for audit** (in addition to the standard folder index):

- Rule and prompt versions.
- Proposal and decision logs.
- Unapplied cash reports.
- Duplicate detection results.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Cash applied to the wrong customer | Validation against the subledger; analyst approval; confidence tiers |
| Spoofed remittance | Treat as untrusted; compare to bank data; Security escalation |
| Parser hallucinates an invoice | Parse validator rejects numbers not in the subledger |
| Format drift | Monitoring of parse failure rates |

**Manual fallback:** Analysts apply cash manually from bank reports and remittances as today.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** At least 99.5% precision at high confidence, unapplied cash reduced and zero critical errors over two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
