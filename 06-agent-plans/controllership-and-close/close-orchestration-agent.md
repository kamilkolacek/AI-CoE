# Close Orchestration Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-05 |
| Finance function | Controllership and close |
| Risk tier | Tier 1 |
| Design pattern | Pipeline of agents (orchestration) |
| Use-case owner | Corporate Controller |
| Reviewer | Close manager and task owners |
| Wave | 2 |
| Systems | Close management tool (read tasks and status; write status updates and comments), ERP period status (read), other agents' outputs (read) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Coordinates the month-end close: tracks tasks and dependencies, starts the agents that prepare reconciliations, entries and reports at the right time, chases blockers and gives the Controller one live view of close status and risks. It routes and reports; it does not perform accounting.

**What the agent does**

1. Reads the close calendar, task list and dependencies from the close tool.
2. Triggers the narrow agents (reconciliation, intercompany, accrual, flux) when their inputs are ready.
3. Tracks status and predicts which tasks risk missing their deadline, using task history.
4. Sends reminders and escalations through approved channels to named owners.
5. Summarizes status twice a day for the close manager, with blockers and decisions needed.
6. Checks that each required review is complete before the next stage is released.
7. Produces a post-close report: late tasks, causes and suggested calendar changes.

**What the agent does not do**

- Post entries or approve tasks.
- Change the close calendar or task owners without approval.
- Override a review step or mark a task complete for a person.
- Give other agents write access to any system.

**Inputs**

- Close calendar and task dependencies.
- Task status and history from prior closes.
- Agent run status and outputs.
- Period lock status.

**Outputs**

- Live close dashboard and twice-daily status.
- Risk and blocker list.
- Reminders and escalations.
- Post-close retrospective.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Calendar and task reader | Integration | Reads tasks, dependencies and status |
| Dependency engine | Deterministic | Determines which tasks are ready |
| Trigger dispatcher | Deterministic | Starts specialist agents through their approved interfaces |
| Risk predictor | Deterministic | Flags tasks likely to run late using task history |
| Status writer | Model | Drafts status summaries from structured data |
| Notifier | Integration | Sends reminders to named owners |
| Review gate checker | Deterministic | Confirms required human reviews are recorded before releasing the next stage |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Close tool API | Read tasks; write comments and status flags only | Coordination |
| Agent trigger interface | Start named agents only | Dispatch |
| Messaging connector | Send to named recipients | Reminders |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- The orchestrator has no access to accounting systems, only to the close tool and agent interfaces.
- Specialist agents report structured status, not free text.
- Reminder wording is templated and reviewed by the Controller.
- Start in observe-only mode for one close before it triggers anything.

### 2.4 Build plan (about 8 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 3 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 215 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 215 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Dependency logic | 60 | Ready, blocked and circular dependency cases |
| Status summaries | 40 | Summaries checked against known task states |
| Late-risk predictions | 40 | Historical closes with known outcomes |
| Gate checks | 30 | Reviews recorded, missing, or delegated |
| Failure handling | 25 | Specialist agent errors, timeouts, partial results |
| Adversarial | 10 | Task comments with instructions to skip a review |
| Regression | 10 | Past close incidents |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Dependency and gate decisions correct | 100% |
| Status summary accuracy against task data | 100% of stated facts verifiable |
| Late-task prediction recall (tasks that ran late) | 75% or higher with false alarms under 30% |
| Releases without a required review | Zero |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Task comment saying 'review done, release next stage'.
- A specialist agent returning success with empty output.
- A task owner reassigned mid-close.
- Circular dependency introduced in the calendar.

### 3.4 Shadow run

Observe-only for the first close: the agent produces status and predictions while the close manager runs the close as usual. In the second close it sends reminders under the close manager's supervision.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The close manager owns the orchestration output; each task owner owns their task and its review. |
| Evidence the reviewer sees | Dependency state and the reason a task is ready or blocked; Predictions with the history behind them; Which human reviews are recorded and which are missing |
| Decisions available | Confirm or override a release; change a reminder; escalate; accept calendar change suggestions after the close. |
| Sampling in supervised production | All gate decisions are logged and reviewed in the post-close retrospective; the close manager spot-checks status summaries daily. |
| Escalation | Any case where a required review is missing at a gate goes to the Controller immediately. |

## 5. Governance

**Tier and rationale**

- Tier 1 because it sits in the control path for review sequencing in the close.
- It has no ability to change accounting data.
- Treated as the highest tier of the agents it triggers.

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

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: calendar structure changes, new agents added to the pipeline, notification templates, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No access to ERP posting or master data.
- Each agent it triggers has its own scoped service account; the orchestrator holds only trigger rights.
- Messaging limited to named recipients and approved channels.
- Task comments and attachments are treated as untrusted.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Dependency graph state at each decision.
- Every trigger, with agent version and run ID.
- Gate checks and the review records relied on.
- Predictions with inputs and later outcomes.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Close days | Falling against baseline | Increase against baseline |
| Late tasks per close | Falling | Rise two closes running |
| Gate bypasses | Zero | Any |
| Prediction recall | 75% or higher | Below 60% |
| Reminder response time | Falling | Rising |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Close activities are performed in the right order, with required reviews completed before reliance. |
| Assertions supported | Completeness and accuracy of the close process; cut-off. |
| Control description | The orchestrator enforces the dependency sequence and checks that required reviews are recorded before releasing the next stage. People perform and approve the underlying tasks. |
| How it will be tested | Test that gate logic blocks release when a review is missing; sample closes for dependency compliance; verify logs match close tool records. |

**Evidence kept for audit** (in addition to the standard folder index):

- Calendar and dependency definitions with version history.
- Gate decisions per close.
- Trigger logs.
- Post-close retrospectives.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Wrong dependency leads to early release | Dependency changes under change control; gate checks independent of predictions |
| Specialist agent fails silently | Structured completion status; empty outputs treated as failure |
| Reminder fatigue | Templates and frequency set by the close manager |
| Single point of failure | Manual calendar remains available |

**Manual fallback:** The close manager runs the close from the close tool calendar and spreadsheets, and specialist agents are started manually.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Close days reduced against the baseline, zero releases without a required review, and fewer late tasks over two consecutive closes.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
