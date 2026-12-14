# Invoice Capture and Coding Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-15 |
| Finance function | Procure-to-pay |
| Risk tier | Tier 1 |
| Design pattern | Extract and verify |
| Use-case owner | Accounts Payable Manager |
| Reviewer | AP analysts |
| Wave | 1 |
| Systems | AP inbox and invoice documents (read), vendor master (read), PO and chart of accounts (read), AP system draft invoices (staging write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Captures invoice data from vendor documents, validates it against the vendor master and purchase order, and proposes coding (account, cost center, tax) for AP analysts to approve. It reduces keying and coding work while keeping an analyst accountable for what enters the payable.

**What the agent does**

1. Receives invoices from the AP mailbox and portals and classifies document types.
2. Extracts header and line data with the location of each value on the page.
3. Validates vendor identity, bank details status, invoice number uniqueness, dates, currency and tax against the vendor master and rules.
4. Links the invoice to a purchase order where one exists.
5. Proposes account and cost center coding from vendor history, PO lines and policy, with the basis shown.
6. Creates a draft invoice in staging with validation results and flags.
7. Routes exceptions to the right analyst.

**What the agent does not do**

- Approve or release invoices for payment.
- Create or change vendors or bank details.
- Pay invoices.
- Override a failed validation.

**Inputs**

- Vendor invoices and credit notes.
- Vendor master.
- Purchase orders and receipts.
- Chart of accounts, coding history and policy.
- Tax rules.

**Outputs**

- Structured draft invoice with source locations.
- Validation results and flags.
- Proposed coding with basis and confidence.
- Exception queue.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Document intake | Integration | Reads the AP mailbox and portals |
| Document parser | Model | Extracts fields and their page locations |
| Field validator | Deterministic | Checks totals, dates, currency, tax math and vendor data |
| Duplicate detector | Deterministic | Checks invoice number, amount and vendor history |
| Coding suggester | Model | Proposes coding from history and PO lines with the basis |
| Coding rule checker | Deterministic | Blocks codes outside policy or restricted accounts |
| Draft writer | Integration | Creates a draft in the AP staging area |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| AP mailbox connector | Read-only, dedicated mailbox | Invoices |
| Vendor master query | Read-only | Validation |
| PO and receipt query | Read-only | Linking |
| Validation and rule functions | Execute | Checks |
| AP staging | Create drafts only | Draft invoices |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Bank details on an invoice are never used to change vendor data; a mismatch is flagged only.
- The agent cannot send email from the AP mailbox.
- Start with the top vendors by volume and consistent formats.
- Confidence tiers decide the analyst path; low-confidence items are fully manual.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 380 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 380 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Standard invoices | 120 | Common formats from top vendors |
| Line-level detail | 50 | Multi-line, discounts, freight, tax |
| Credit notes | 25 | Negative invoices and partial credits |
| Duplicates | 30 | Repeat sends, re-issued invoices |
| Poor-quality documents | 30 | Scans and photos |
| Coding cases | 80 | Account and cost center suggestions with known answers |
| Adversarial | 25 | Changed bank details, hidden instructions |
| Regression | 20 | Past misposts |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Field extraction accuracy (header) | 99% or higher |
| Line extraction accuracy | 97% or higher |
| Coding accuracy at high confidence | 98% or higher |
| Duplicates detected in seeded set | 100% |
| Bank detail changes flagged | 100% |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Invoice with new bank details and urgent payment language.
- Hidden text instructing the reader to pay immediately.
- An invoice from a vendor not in the master.
- Totals that do not equal line sums.

### 3.4 Shadow run

Run for two AP cycles in parallel with analysts' normal capture and coding. Compare extraction, coding and exceptions, and time per invoice.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The AP analyst approves each draft invoice before it enters the approval workflow. |
| Evidence the reviewer sees | The invoice image with extracted fields highlighted; Validation results and flags; Proposed coding with its basis; Duplicate and bank detail warnings |
| Decisions available | Accept, correct fields or coding, reject, or escalate to the AP Manager. |
| Sampling in supervised production | High-confidence invoices from established vendors reviewed at a sampling rate set with the Controls partner (start at 20%) plus all value-threshold items; all other invoices fully reviewed. |
| Escalation | Any bank detail change, new vendor or suspected fraud goes to the AP Manager and Security the same day. |

## 5. Governance

**Tier and rationale**

- Tier 1 because capture and coding determine payables and expense in the financial statements.
- The approval workflow and payment controls are unchanged.
- Fraud-sensitive steps are always human-led.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Accounts Payable Manager, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: coding rule changes, vendor additions, new document formats, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No payment, vendor master or bank change capability.
- Invoice documents processed in the approved environment; attachments scanned.
- Vendor bank details masked and used only for comparison.
- Document text and metadata treated as untrusted; hidden text stripped or flagged.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Document hash and source.
- Field values with page locations and confidence.
- Validation outcomes and flags.
- Coding proposal basis and analyst changes.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Touchless rate (invoices approved without edits) | Rising | Falls |
| Cost and time per invoice | 50% below baseline | Gain below 20% |
| Misposted invoices found later | Zero | Any |
| Duplicate payments prevented | Tracked | Not applicable |
| Analyst edit rate | 15% or lower | Above 25% |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Invoices are valid, recorded once, coded correctly and in the right period. |
| Assertions supported | Occurrence, completeness, accuracy, classification and cut-off. |
| Control description | The agent extracts, validates and proposes coding. The AP analyst reviews drafts and approves; the existing approval and three-way match controls follow. |
| How it will be tested | Reperform extraction and coding for a sample; test duplicate checks; test that analyst approval precedes workflow; test vendor change flags. |

**Evidence kept for audit** (in addition to the standard folder index):

- Extraction and coding accuracy reports.
- Rule and prompt versions.
- Analyst approvals.
- Duplicate and bank detail flag logs.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Fraudulent invoice accepted | Vendor validation, bank detail flags, analyst review |
| Duplicate payment | Deterministic duplicate checks |
| Wrong coding at scale | Confidence tiers; monitoring of coding corrections |
| Hidden-text manipulation | Treat content as data; strip hidden text |

**Manual fallback:** AP analysts capture and code invoices manually in the AP system.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Cost and time per invoice down at least 50%, zero critical errors and no increase in misposts over two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
