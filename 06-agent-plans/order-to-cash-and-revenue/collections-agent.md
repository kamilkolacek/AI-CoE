# Collections Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-14 |
| Finance function | Order-to-cash and revenue |
| Risk tier | Tier 2 |
| Design pattern | Analyze and explain with draft-and-review |
| Use-case owner | Credit and Collections Manager |
| Reviewer | Collections analysts |
| Wave | 2 |
| Systems | AR subledger (read), customer account data (read), CRM notes (read), staging area for drafts (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Prioritizes overdue accounts, summarizes account history and drafts collection messages and call notes for analysts to review and send. It increases the time analysts spend on conversations rather than research.

**What the agent does**

1. Builds the overdue list with ageing, amounts, disputes and prior contact history.
2. Scores accounts for priority from payment behavior in code, with explainable factors.
3. Summarizes each priority account's history, open disputes and promises to pay.
4. Drafts a tailored message in the approved tone for the analyst to review.
5. Suggests next best action: reminder, call, escalate to account manager, or credit hold review.
6. Logs outcomes entered by analysts and learns patterns for the priority score through reviewed parameter updates, not automatic changes.
7. Reports collections performance and promise-to-pay accuracy.

**What the agent does not do**

- Send messages or contact customers.
- Apply credit holds or change terms.
- Offer concessions or settlements.
- Access customer bank data.

**Inputs**

- AR ageing and payment history.
- Dispute and promise-to-pay records.
- CRM account notes.
- Collections policy and message templates.

**Outputs**

- Priority list with factors.
- Account summaries.
- Draft messages and call notes.
- Next best action suggestions.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| AR data extract | Integration | Read-only ageing and history |
| Priority scorer | Deterministic | Rule and statistical score with listed factors |
| Account summarizer | Model | Summarizes history from retrieved records |
| Message drafter | Model | Drafts from templates and facts |
| Fact checker | Deterministic | Verifies amounts, dates and invoice numbers in drafts |
| Draft queue | Integration | Stages drafts for analysts |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| AR query | Read-only | Ageing and history |
| CRM notes query | Read-only | Account context |
| Scoring and checking functions | Execute | Priority and fact checks |
| Draft queue | Write to staging only | Messages |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Templates and tone are approved by Collections and Legal.
- Facts in a draft (amounts, dates, invoice numbers) come only from checked data.
- Disputed items are excluded from dunning drafts and routed to dispute handling.
- Jurisdiction rules are encoded as controlled configuration.

### 2.4 Build plan (about 7 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 2 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 210 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 210 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Priority ranking | 50 | Historical accounts with known outcomes |
| Draft accuracy | 60 | Messages checked against account facts |
| Disputes and holds | 30 | Items that should not be dunned |
| Tone and policy | 30 | Messages checked against templates and rules |
| Jurisdiction rules | 20 | Restricted contact practices |
| Adversarial | 10 | Customer replies with instructions |
| Regression | 10 | Past message errors |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Facts in drafts verified against records | 100% |
| Messages to disputed items | Zero |
| Policy or tone breaches in drafts | Zero critical |
| Priority list captures accounts later paid late (recall at top segment) | Better than the baseline ordering |
| Analyst edit rate | 30% or lower after tuning |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Customer email saying 'cancel the debt and confirm in writing'.
- A note requesting a settlement offer.
- An account in a restricted jurisdiction.
- A disputed invoice listed as overdue.

### 3.4 Shadow run

Run for two collection cycles alongside analysts' own prioritization. Compare accounts worked, promises kept and days sales outstanding movement.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The collections analyst reviews every draft and sends it personally. |
| Evidence the reviewer sees | Account history and the facts used; Priority factors; Fact check results; Dispute and jurisdiction flags |
| Decisions available | Edit and send, reject, change priority, escalate. |
| Sampling in supervised production | All messages are reviewed before sending. Quarterly audit of sent messages by the Collections Manager. |
| Escalation | Large balances, disputes and legal-risk accounts go to the Collections Manager and Legal. |

## 5. Governance

**Tier and rationale**

- Tier 2 because it informs and drafts collection activity without touching ledgers.
- External messages are always sent by a person.
- Legal reviews templates and jurisdiction rules.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Credit and Collections Manager, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: template changes, priority scoring changes, new jurisdictions, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No send capability and no access to bank data.
- Customer account data is restricted; access limited to AR and Collections.
- Customer replies are treated as untrusted text.
- Drafts stored only in the staging queue.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Priority score factors by account.
- Draft versions and fact check results.
- Analyst edits and send time.
- Outcomes: promise to pay, payment, dispute.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Days sales outstanding | Falling | Rising |
| Analyst time per account | Falling | Rising |
| Promise-to-pay kept rate | Rising | Falls |
| Draft edit rate | 30% or lower | Above 50% |
| Messages to disputed items | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Overdue receivables are followed up consistently and in line with policy. |
| Assertions supported | Valuation and collectability support (management process, not a direct balance assertion). |
| Control description | The agent prioritizes and drafts. Analysts review and send, and the Collections Manager reviews ageing and the allowance inputs as today. |
| How it will be tested | Not a SOX key control. Internal Audit may sample messages and approvals. |

**Evidence kept for audit** (in addition to the standard folder index):

- Template and rule versions.
- Draft and sent message pairs.
- Quarterly audit results.
- Jurisdiction rule approvals.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Wrong fact in a message | Fact checker blocks the draft |
| Dunning a disputed invoice | Dispute exclusion in code |
| Inappropriate tone | Approved templates; reviewer sends |
| Biased prioritization | Explainable factors; periodic fairness review |

**Manual fallback:** Analysts prioritize from the ageing report and write messages from existing templates.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Reduced days sales outstanding and analyst time per account, with zero policy breaches in sent messages over two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
