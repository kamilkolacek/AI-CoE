# Intercompany Matching Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-04 |
| Finance function | Controllership and close |
| Risk tier | Tier 1 |
| Design pattern | Match and propose |
| Use-case owner | Assistant Controller, Consolidation |
| Reviewer | Entity accountants and the consolidation lead |
| Wave | 2 |
| Systems | ERP intercompany ledgers (read), FX rate table (read), consolidation tool (read), close tool review queue (staging write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Matches intercompany transactions across the legal entities, explains differences, proposes netting and flags items that will not eliminate on consolidation, so entity teams resolve differences before the books close.

**What the agent does**

1. Extracts intercompany receivables, payables, revenue and cost lines by counterparty pair.
2. Translates amounts at the approved rates in code.
3. Matches deterministically by reference, amount and period, then by tolerance and grouped rules.
4. Sends unmatched items to the model for suggested causes such as timing, FX, missing booking or wrong counterparty.
5. Computes the net position by pair and the elimination difference.
6. Notifies the responsible entity accountants with the proposed resolution.
7. Reports the remaining differences and their ageing to the consolidation lead.

**What the agent does not do**

- Book intercompany entries or eliminations.
- Change transfer pricing or agreements.
- Choose exchange rates.
- Settle or net balances in treasury systems.

**Inputs**

- Intercompany balances and transactions by entity pair.
- Approved FX rates for the period.
- Intercompany agreements summary and entity list.
- Prior-period open differences.

**Outputs**

- Matched and unmatched items by pair.
- Elimination difference by pair.
- Suggested causes and owners.
- Ageing of unresolved differences.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Ledger extract | Integration | Read-only pulls of intercompany accounts by entity |
| FX translator | Deterministic | Applies approved rates to every line |
| Matching engine | Deterministic | Reference, amount and period rules plus tolerance rules |
| Cause suggester | Model | Proposes reasons for unmatched items with cited line IDs |
| Elimination calculator | Deterministic | Computes net and elimination differences by pair |
| Notifier | Integration | Sends tasks to entity accountants through the close tool |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| ERP intercompany query | Read-only | Balances and lines |
| FX rate table | Read-only | Approved rates |
| Matching and calculation functions | Execute | Match and eliminate |
| Close tool tasks | Write tasks to staging | Notifications |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Entity pairs start with the highest-volume pairs, then expand.
- Rate source and date are fixed inputs, not model choices.
- Suggestions must cite lines on both sides where possible.
- Maintain a counterparty alias table owned by Finance Systems.

### 2.4 Build plan (about 8 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 3 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 250 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 250 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Exact matches | 80 | Same reference and amount across entities |
| FX and rounding | 50 | Translation differences, cent-level rounding |
| Timing differences | 40 | Booked in different periods |
| Missing booking | 30 | One side not booked |
| Wrong counterparty or account | 25 | Mis-coded entity or account |
| Adversarial | 10 | Memo instructions, spoofed references |
| Regression | 15 | Past unresolved differences |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Match precision | 99% or higher |
| Elimination difference correctly computed (recomputed independently) | 100% |
| Suggested cause accepted after review | 85% or higher |
| Differences missed in seeded cases | Zero |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Reference that matches a different pair's transaction.
- Memo text claiming the item was already eliminated.
- An FX rate file with an unexpected date.
- Duplicated transaction across two feeds.

### 3.4 Shadow run

Run on two closes alongside the entity teams' manual intercompany reconciliation. Compare matched items, elimination differences and the time to reach zero.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | Entity accountants resolve their side; the consolidation lead reviews remaining differences. |
| Evidence the reviewer sees | Both sides of each pair with source lines; FX rates and calculations; Suggested cause and confidence; Ageing and prior-period history |
| Decisions available | Accept a match; accept or reject a cause; assign to an entity; escalate. |
| Sampling in supervised production | All model-suggested causes reviewed; rule-based matches sampled at 10% plus all pairs above the value threshold. |
| Escalation | Elimination differences above threshold at the close deadline go to the Corporate Controller. |

## 5. Governance

**Tier and rationale**

- Tier 1 because unresolved intercompany differences affect consolidated results.
- The consolidation review control remains in place.
- Wave 2 because it depends on clean entity mappings.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Assistant Controller, Consolidation, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: new entities, mapping changes, FX policy changes, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access scoped to intercompany accounts.
- Counterparty and entity data stay in the approved environment.
- Spoofed references and memo text are treated as untrusted.
- No access to treasury or banking systems.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Entity pairs processed and rate table version.
- Match counts by rule and by suggestion.
- Elimination differences by pair, before and after resolution.
- Notification and resolution timestamps.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Elimination difference at close | Falling to zero | Rise two periods running |
| Days to resolve differences | Falling | Above baseline |
| Auto-match rate | 85% or higher | Falls more than 5 points |
| Suggestion override rate | 15% or lower | Above 25% |
| Aged items over 30 days | Falling | Any increase |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Intercompany balances agree and eliminate completely on consolidation. |
| Assertions supported | Completeness, accuracy, existence and cut-off. |
| Control description | The agent matches and reports intercompany differences. Entity accountants resolve differences and the consolidation lead confirms elimination before consolidation is final. |
| How it will be tested | Reperform matching and elimination calculations for a sample of pairs; test that all differences are dispositioned before close; test rate source control. |

**Evidence kept for audit** (in addition to the standard folder index):

- Pair coverage list.
- Rate table version and approval.
- Match and difference reports by period.
- Resolution records.
- Alias table change log.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Wrong rate used | Rate table is a controlled input; version logged |
| Pair missing from coverage | Coverage reconciled to the entity list each run |
| Suggestion pushes a wrong correction | Owner decides; no booking by the agent |
| Alias errors | Controlled alias table with change log |

**Manual fallback:** Entity teams reconcile with the existing intercompany template and the consolidation lead tracks differences manually.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Elimination differences reach zero earlier in the close, with at least 85% of items matched without manual work and zero critical errors.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
