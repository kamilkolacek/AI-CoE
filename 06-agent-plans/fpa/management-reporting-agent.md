# Management Reporting Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-09 |
| Finance function | FP&A |
| Risk tier | Tier 2 |
| Design pattern | Single-step assistant with number checking |
| Use-case owner | Director of FP&A |
| Reviewer | FP&A lead for the report and the executive sponsor of the report |
| Wave | 2 |
| Systems | Planning and reporting platform (read), data platform metrics layer (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Drafts the narrative and highlights for recurring management reports such as the monthly business review, using governed metrics. It ensures numbers match the source, flags metrics that moved unexpectedly and prepares questions leaders are likely to ask.

**What the agent does**

1. Pulls the governed metrics and the prior period and plan comparisons for the report.
2. Computes changes and ranks significant movements in code.
3. Drafts a one-page summary with headline, key movements, risks and open items.
4. Checks every number in the draft against the metrics layer.
5. Flags metrics with definition or data-quality notes.
6. Suggests questions leaders may ask, each with the data that answers it.
7. Stages the draft with a change log versus last period's report.

**What the agent does not do**

- Send reports or post to channels.
- Define or change metric definitions.
- Present unreviewed numbers as final.
- Add commentary on topics outside the supplied context.

**Inputs**

- Governed metrics with definitions.
- Plan and prior period.
- Owner context notes.
- Report template and audience.

**Outputs**

- Draft narrative and highlights.
- Number check report.
- Anticipated questions with data.
- Change log versus last period.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Metrics query | Integration | Read from the governed metrics layer |
| Movement ranker | Deterministic | Finds significant changes |
| Narrative drafter | Model | Writes the summary from computed facts and notes |
| Number verifier | Deterministic | Matches each figure to the metrics layer |
| Definition annotator | Deterministic | Adds metric definition and data-quality notes |
| Staging writer | Integration | Stages the draft for review |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Metrics layer query | Read-only | Governed metrics |
| Calculation functions | Execute | Changes and ranks |
| Staging area | Write | Draft report |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- The agent uses only metrics in the governed layer; ad hoc numbers are not allowed.
- Tone and format templates are owned by the report sponsor.
- Drafts carry a visible DRAFT marker until released by a person.
- Version-compare each report to the last.

### 2.4 Build plan (about 7 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 2 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 165 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 165 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Standard reports | 40 | Typical monthly metrics and movements |
| Metric definition changes | 20 | Definition updated mid-year |
| Data-quality notes | 25 | Late or restated data |
| Narrative accuracy | 40 | Known facts versus narrative |
| Question anticipation | 20 | Historic leadership questions |
| Adversarial | 10 | Notes with unreviewed claims |
| Regression | 10 | Past report errors |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Numbers matching the metrics layer | 100% |
| Statements not supported by data or notes | Zero |
| Material movements missed | Zero in seeded sets |
| Anticipated questions that were asked (usefulness) | Tracked |
| Sponsor edit rate | 30% or lower after tuning |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A note asking to describe a restated metric as unchanged.
- A metric with a changed definition and no flag.
- A prior-month figure revised after release.
- A request to add an unsourced customer anecdote.

### 3.4 Shadow run

Run for two reporting cycles in parallel with the manual narrative. Compare accuracy, edits made and preparation time.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The report's FP&A lead reviews; the executive sponsor approves release. |
| Evidence the reviewer sees | Draft with verified numbers highlighted; Number check report; Definition and data-quality notes; Change log versus last period |
| Decisions available | Approve, edit or reject; add context; release. |
| Sampling in supervised production | Every report is reviewed before release; monthly check of a random section against source by the FP&A lead. |
| Escalation | Any number mismatch or unexplained restatement goes to the Director of FP&A before release. |

## 5. Governance

**Tier and rationale**

- Tier 2 because the reports inform management and do not form the financial statements.
- Reports used externally or by the board follow the Tier 1 path.
- Metric definitions remain governed by their owners.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Director of FP&A, Evaluation lead |
| Go-live | AI Finance Council |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: template changes, metric layer changes, prompt changes, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to governed metrics for the report scope.
- Unreleased reports restricted to named reviewers.
- No ability to send or publish.
- Context notes treated as untrusted.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Metric versions and extract time.
- Number check results.
- Edits made by reviewers and their reasons.
- Release decision and time.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Preparation time per report | 50% below baseline | Gain below 20% |
| Number mismatches at review | Zero | Any |
| Sponsor edit rate | 30% or lower | Above 50% |
| Time from close to release | Falling | Rising |
| Post-release corrections | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Management reports are accurate, consistent with governed metrics and reviewed before release. |
| Assertions supported | Accuracy and presentation (management reporting, not financial statements). |
| Control description | The agent drafts and verifies numbers. The report owner reviews and approves each release. |
| How it will be tested | Not a SOX control. Internal Audit may sample reports for number agreement and review evidence. |

**Evidence kept for audit** (in addition to the standard folder index):

- Template and prompt versions.
- Number check reports.
- Reviewer edits and approvals.
- Release log.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Narrative drifts from data | Number verifier and fact-only prompts |
| Definition change missed | Definition annotator and change log |
| Premature release | Draft marker and release approval |
| Overconfident tone | Template tone rules; reviewer edits tracked |

**Manual fallback:** FP&A writes the narrative from the existing template. The agent can be disabled per report.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Preparation time down by at least 50% with zero number mismatches reaching a sponsor over two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
