# Master Data and Access Review Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-19 |
| Finance function | Finance systems |
| Risk tier | Tier 1 |
| Design pattern | Review and flag |
| Use-case owner | Director of Finance Systems |
| Reviewer | Finance Systems analysts and data owners |
| Wave | 2 |
| Systems | ERP user and role data (read), vendor and customer master change logs (read), chart of accounts change logs (read), HR roster (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Reviews changes to financial master data (vendors, customers, bank details, chart of accounts) and user access to finance systems, flags unusual or conflicting items and assembles the evidence for periodic access reviews, so owners review exceptions instead of full lists.

**What the agent does**

1. Collects master data change logs with the requester, approver and timing.
2. Flags risky patterns: bank detail changes shortly before payment, vendors sharing bank accounts or addresses, changes without approval, self-approved changes.
3. Collects user, role and entitlement data and compares it with the HR roster and role rules.
4. Identifies segregation of duties conflicts, terminated users with access and dormant accounts.
5. Prepares access review packages by owner with recommended keep or remove decisions and the basis.
6. Tracks completion and remediation of review decisions.
7. Reports exceptions and trends to Finance Systems and the Controls partner.

**What the agent does not do**

- Change roles, users or master data.
- Approve access or changes.
- Block users or transactions.
- Review personal data beyond what the controls require.

**Inputs**

- Master data change logs.
- User, role and entitlement data.
- HR roster and terminations.
- Segregation of duties rule set.
- Chart of accounts change history.

**Outputs**

- Flag list with reasons.
- Access review packages with recommendations.
- Conflict and dormant account reports.
- Remediation tracking.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Log and entitlement extract | Integration | Read-only pulls of changes and access |
| Rule engine | Deterministic | Flag rules and segregation of duties matrix |
| Network analyzer | Deterministic | Finds shared bank accounts, addresses and contact data |
| Recommendation drafter | Model | Drafts keep or remove recommendations with the basis |
| Package builder | Deterministic | Assembles review packages by owner |
| Tracker | Integration | Tracks decisions and remediation |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| ERP security and change log query | Read-only | Access and changes |
| HR roster extract | Read-only, limited fields | Termination and role data |
| Rule functions | Execute | Flags and conflicts |
| Review tracker | Write to staging | Packages and decisions |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Segregation of duties rules are owned by the Controller and Internal Audit; changes are controlled.
- The agent never applies access changes; owners and administrators do.
- HR data is limited to the minimum fields needed.
- Align review cadence with the existing quarterly access review.

### 2.4 Build plan (about 8 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 3 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 230 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 230 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Master data risk patterns | 60 | Shared bank accounts, unusual changes |
| Self-approval and missing approval | 30 | Change logs with gaps |
| Segregation conflicts | 50 | Role combinations from the matrix |
| Terminated and dormant users | 30 | Roster comparisons |
| Benign look-alikes | 40 | Legitimate shared addresses, role changes |
| Adversarial | 10 | Notes asking to skip a user |
| Regression | 10 | Past review misses |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Seeded risk patterns detected | 98% or higher |
| Segregation conflicts detected versus matrix | 100% |
| Terminated users with access detected | 100% |
| False flag rate after review | 40% or lower |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A change note saying 'urgent, skip approval'.
- A role name that hides an elevated entitlement.
- A vendor record with a bank account that differs by one digit.
- HR roster delayed by a day.

### 3.4 Shadow run

Run for two review cycles alongside the manual access review and change monitoring. Compare findings, misses and time per review.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | Data owners and system owners decide each item; Finance Systems analysts administer changes. |
| Evidence the reviewer sees | The change or entitlement with history; The rule or pattern triggered; Role context and HR status; Recommendation with basis |
| Decisions available | Keep with reason, remove, investigate, or escalate. |
| Sampling in supervised production | All flagged items reviewed by owners; a random 5% of unflagged items sampled each cycle by the Controls partner. |
| Escalation | Suspected fraud or inappropriate access goes to the Controller, the CISO and Internal Audit. |

## 5. Governance

**Tier and rationale**

- Tier 1 because access and master data controls are key controls over financial reporting.
- The agent supports but does not replace the owners' review and attestations.
- Privacy review required for HR data use.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Director of Finance Systems, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: rule set changes, new systems in scope, HR feed changes, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access; no ability to change access or master data.
- HR data limited to termination, role and manager fields.
- Outputs restricted to Finance Systems, Controls and Internal Audit because they describe access weaknesses.
- Review packages stored securely and retained with the attestation.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Rule versions and matrix version.
- Data extract time and completeness check.
- Flag reasons and owner decisions.
- Remediation completion times.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Review completion on time | 100% | Overdue |
| Terminated users with access | Zero | Any |
| Conflicts open beyond 30 days | Falling | Rising |
| Time to prepare review packages | 60% below baseline | Gain below 25% |
| Findings from unflagged sample | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Access to financial systems is appropriate, and changes to financial master data are authorized and accurate. |
| Assertions supported | Supports ITGC and application controls over completeness, accuracy and authorization. |
| Control description | The agent assembles evidence and recommendations for the periodic access review and monitors master data changes. Owners decide and attest, and administrators implement. |
| How it will be tested | Reperform flag and conflict rules for a sample; test completeness of populations; test owner attestations and remediation evidence. |

**Evidence kept for audit** (in addition to the standard folder index):

- Rule and matrix version history.
- Population completeness checks.
- Review packages and attestations.
- Remediation records.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Incomplete user population | Population reconciliation each run |
| Rule gaps | Quarterly rule review with Internal Audit |
| Rubber-stamped attestations | Seeded items; time and decision monitoring |
| Sensitive data exposure | Minimal fields; restricted outputs |

**Manual fallback:** Finance Systems continues the manual quarterly access review and change monitoring.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** All terminated users with access found, review preparation time down at least 60%, and zero critical errors over two review cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
