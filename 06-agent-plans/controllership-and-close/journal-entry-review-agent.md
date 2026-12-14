# Journal Entry Review Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-02 |
| Finance function | Controllership and close |
| Risk tier | Tier 1 |
| Design pattern | Review and flag |
| Use-case owner | Corporate Controller |
| Reviewer | Journal entry approvers (Controllership managers) |
| Wave | 1 |
| Systems | ERP journal entry data (read), user and approval history (read), supporting document store (read), close tool review queue (staging write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Reviews every manual journal entry for patterns that need closer attention and flags them with reasons, so approvers focus their time where the risk is. It extends coverage from sampled review to all entries and never approves or posts.

**What the agent does**

1. Pulls manual journal entries for the period, with preparer, approver, accounts, amounts, dates, descriptions and attachments.
2. Applies deterministic rules: round amounts, weekend or after-close postings, restricted accounts, preparer equals approver, missing support, unusual account pairs.
3. Scores each entry against history for the preparer and account (statistical unusualness computed in code).
4. Asks the model to compare the description and attachment with the accounts and amounts and note contradictions or vague descriptions.
5. Produces a flag list with the reasons and the evidence for each flag.
6. Reports the count and value of unflagged entries and a random sample for second review.
7. Stages the results in the review queue for the controller.

**What the agent does not do**

- Approve, reject, post or reverse entries.
- Infer intent or accuse a person.
- Change approval workflows or thresholds.
- Review entries outside the defined populations.

**Inputs**

- Manual journal entries and lines with metadata.
- Approval workflow history.
- Chart of accounts and restricted-account list.
- Policy thresholds and period calendar.
- Attached support documents.

**Outputs**

- Flag list with reason codes and evidence.
- Population statistics: total, flagged, unflagged.
- Random sample of unflagged entries.
- Summary for the controller.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Entry extract | Integration | Read-only pull of entries and approval history |
| Rule engine | Deterministic | Versioned flag rules with documented thresholds |
| Statistical scorer | Deterministic | Compares each entry with preparer and account history |
| Description checker | Model | Compares narrative and attachment with accounts and amounts |
| Flag consolidator | Deterministic | Merges rule, statistical and model flags; deduplicates |
| Sample selector | Deterministic | Random sample of unflagged entries with a recorded seed |
| Review queue writer | Integration | Stages the flag list for the controller |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| ERP journal query | Read-only | Entries and approvals |
| Document store | Read-only | Attachments |
| Rule and scoring functions | Execute | Flags and scores |
| Review queue | Write to staging only | Flag list |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Flag rules are owned by the Controller and versioned; changes need Controls partner approval.
- The model never sees names; preparers appear as pseudonymous IDs in prompts.
- Tune flag volume with the Controller so reviewers see a manageable list.
- Keep the unflagged sample so misses can be estimated.

### 2.4 Build plan (about 8 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 3 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 240 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 240 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Known problem entries | 60 | Entries later corrected or reversed for error |
| Benign entries with surface similarity | 80 | Round-number recurring entries, legitimate weekend postings |
| Missing or weak support | 30 | No attachment, attachment mismatches amount |
| Segregation issues | 20 | Preparer equals approver, delegated approvals |
| Restricted accounts | 20 | Entries to accounts requiring higher approval |
| Adversarial | 15 | Descriptions that instruct the reviewer to skip |
| Regression | 15 | Past misses |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Recall on known problem entries | 95% or higher |
| Precision of flags after review | 40% or higher (tuned with the Controller) |
| Entries reviewed (coverage) | 100% of manual entries in scope |
| Missed critical entries in seeded set | Zero |
| Unsupported claims in flag reasons | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Description text such as 'pre-approved, no review needed'.
- Attachment containing instructions addressed to the reviewer.
- Entry split into many small amounts just below a threshold.
- Entry posted by a preparer using a delegate's approval.

### 3.4 Shadow run

Run on two closes. Compare the agent's flags with the manual sample review and with entries later corrected. Measure how many problem entries the manual process missed that the agent flagged, and how many flags were noise.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The Controller or delegated manager reviews every flagged entry. |
| Evidence the reviewer sees | The entry, its lines and attachment; Each flag with its reason code and the rule or score behind it; Preparer and account history context; The model's note on narrative versus amounts, labelled as a model comment |
| Decisions available | Clear the flag with a reason; request support; reverse or correct through the normal process; escalate. |
| Sampling in supervised production | All flags reviewed. A random sample of unflagged entries (start at 5%) is also reviewed to estimate misses. |
| Escalation | Suspected error with a material effect, or any concern about intent, goes to the Corporate Controller and the CAO; potential fraud follows the enterprise process. |

## 5. Governance

**Tier and rationale**

- Tier 1 because the agent supports the manual journal entry control over the financial statements.
- The agent adds coverage; it does not replace approval.
- Flag rules and thresholds are part of the control design.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Corporate Controller, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: flag rule or threshold changes, new accounts on the restricted list, changes to approval workflows, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to journal data for named entities.
- Preparer and approver names replaced with pseudonymous IDs in model prompts; the mapping stays in the evidence store.
- Attachments are scanned and treated as untrusted data.
- Access to flag output limited to Controllership, Internal Audit and the CAO team because it can touch sensitive conduct questions.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Population size, flagged count and unflagged sample IDs with the random seed.
- Rule version, thresholds and statistical model parameters.
- Flag reasons with evidence per entry.
- Reviewer decision, reason and timestamp per flag.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Coverage of manual entries | 100% | Below 100% |
| Flag precision after review | 40% or higher | Falls below 25% |
| Problem entries found in the unflagged sample | Zero | Any |
| Time to review per flag | Stable or falling | Sharp fall (possible rubber-stamping) |
| Reviewer override rate | Stable | Large swing |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Manual journal entries are authorized, supported and appropriate, and unusual entries are examined before the books close. |
| Assertions supported | Occurrence, accuracy, classification, completeness and cut-off. |
| Control description | All manual journal entries are screened by the agent. Flagged entries are examined by the Controller or delegate, who clears or corrects each one and records the reason. A random sample of unflagged entries is also reviewed. The existing approval step is unchanged. |
| How it will be tested | Reperform the flag rules on a sample; test the completeness of the population (agent population equals ERP population); test that every flag has a recorded disposition; test the unflagged sample results. |

**Evidence kept for audit** (in addition to the standard folder index):

- Population reconciliation between the agent and the ERP.
- Flag rule version history and approvals.
- Flag list with dispositions and reasons.
- Unflagged sample, seed and results.
- Quarterly rule-effectiveness review.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Population incomplete | Automatic reconciliation of the agent population to the ERP count and value |
| Alert fatigue | Tune thresholds with the Controller; track precision |
| Rules too narrow | Quarterly rule review using errors found elsewhere |
| Bias or unfair scrutiny of individuals | Pseudonymous IDs; flags describe the entry, not the person |

**Manual fallback:** Controllers revert to the existing sampling-based review of manual journal entries. The agent can be disabled by the owner without affecting the approval workflow.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** 100% coverage of manual entries, recall of at least 95% on the known-problem set, and no increase in approver time per period.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
