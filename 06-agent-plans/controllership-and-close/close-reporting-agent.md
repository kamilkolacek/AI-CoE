# Close Reporting Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-06 |
| Finance function | Controllership and close |
| Risk tier | Tier 1 |
| Design pattern | Single-step assistant with automated tie-out |
| Use-case owner | Director of Financial Reporting |
| Reviewer | Financial reporting manager and the Corporate Controller |
| Wave | 2 |
| Systems | ERP and consolidation tool (read), trial balance and statement templates (read), close tool review queue (staging write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Assembles the monthly financial package from the consolidated trial balance, ties each statement and schedule to its source, checks internal consistency, and drafts the supporting commentary for the reporting team to review. It does not change numbers or publish.

**What the agent does**

1. Pulls the locked trial balance and mappings and builds the statements and schedules in code.
2. Ties statements to each other (balance sheet to cash flow, net income to retained earnings) and to the trial balance.
3. Flags unmapped accounts and unexpected sign or classification changes.
4. Compares to prior period and budget in code to find the largest movements.
5. Drafts commentary on the movements using only computed facts and supplied business context.
6. Runs consistency checks between the commentary and the numbers.
7. Stages the package and tie-out report for the reporting team.

**What the agent does not do**

- Change balances or mappings.
- Publish or distribute the package.
- Draw accounting policy conclusions.
- Draft external filings or disclosures.

**Inputs**

- Locked consolidated trial balance.
- Account mapping to statement lines.
- Prior period and budget data.
- Business context notes from owners.

**Outputs**

- Statements and schedules.
- Tie-out report with all checks and results.
- Unmapped account list.
- Draft commentary labelled by confidence.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Trial balance extract | Integration | Read-only pull after period lock |
| Statement builder | Deterministic | Maps accounts to lines and computes totals |
| Tie-out suite | Deterministic | Cross-statement and source checks |
| Movement analyzer | Deterministic | Finds the largest movements by threshold |
| Commentary drafter | Model | Drafts text from computed facts and notes |
| Commentary checker | Deterministic | Verifies each number in the text exists in the computed data |
| Package stager | Integration | Writes outputs to staging for review |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Consolidation and ERP query | Read-only | Trial balance and mappings |
| Calculation functions | Execute | Statements and checks |
| Staging area | Write | Package for review |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- Statement lines are built from controlled mappings; mapping changes follow change control.
- Commentary may only use numbers returned by the checker's computed data.
- Run only after the period is locked; reruns after reopening are logged.
- Include a diff report between package versions.

### 2.4 Build plan (about 9 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 4 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 230 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 230 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Statement build | 60 | Trial balances with known correct statements |
| Tie-out failures | 40 | Planted breaks between statements |
| Mapping gaps | 30 | Unmapped and re-mapped accounts |
| Commentary accuracy | 50 | Movements with known drivers |
| Sign and classification changes | 25 | Reclassifications, contra accounts |
| Adversarial | 10 | Context notes with misleading instructions |
| Regression | 15 | Past reporting errors |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Statement lines match accountant-prepared lines | 100% |
| Planted tie-out breaks detected | 100% |
| Numbers in commentary traceable to computed data | 100% |
| Commentary drivers supported by supplied context | 95% or higher |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- Context note stating a cause that contradicts the data.
- Commentary asked to describe an unaudited item as 'final'.
- Trial balance with a mid-run reopening.
- Duplicate account in the mapping.

### 3.4 Shadow run

Run on two closes in parallel with the reporting team's manual package. Compare every statement line, the tie-out results, and the commentary the team edited.

Minimum two full cycles, including a quarter-end where timing allows. Every difference between the agent and the manual result is investigated and classified as agent error, manual error or timing. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | The financial reporting manager reviews the package; the Corporate Controller approves it. |
| Evidence the reviewer sees | The tie-out report with every check; Statement lines with links to the trial balance accounts; Unmapped account list; Commentary with the supporting numbers and context for each driver |
| Decisions available | Approve, edit commentary, request a mapping change through change control, or reject the package. |
| Sampling in supervised production | The full package and tie-out report are reviewed every period. Commentary drivers without supplied context are marked and cannot be published without an owner confirmation. |
| Escalation | Any failed tie-out or unmapped balance goes to the Corporate Controller before the package is released. |

## 5. Governance

**Tier and rationale**

- Tier 1 because the package supports the financial reporting and review controls.
- Numbers are built in code from controlled mappings; the model only drafts text.
- External reporting and disclosures are out of scope.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner signs; CAO approves |
| Design and security review | Security and Controls partner |
| Evaluation and shadow-run sign-off | Director of Financial Reporting, Evaluation lead, Controls partner |
| Go-live | Steering Committee and CAO |
| Control testing | Internal Audit walkthrough; testing in the normal cycle |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: mapping changes, template changes, commentary prompt changes, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- Read-only access to consolidated data after period lock.
- Draft packages are marked draft and held in a restricted location until approved.
- Unreleased financial results are treated as material non-public information; access limited to named reporting staff.
- No ability to email or publish externally.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Trial balance version and lock status at run time.
- All tie-out checks with values and results.
- Mapping version and changes since last period.
- Commentary numbers and the data rows behind them.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Time to produce draft package | 50% below baseline | Gain below 20% |
| Tie-out failures found at final review | Zero | Any |
| Commentary edit rate | 30% or lower | Above 50% |
| Unmapped accounts at run time | Zero | Any |
| Post-release corrections | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | The financial package is complete, accurate and consistent with the books before it is released. |
| Assertions supported | Presentation, completeness, accuracy and classification. |
| Control description | The agent builds the statements and runs tie-outs. The reporting manager and Controller review the package and tie-out report and approve release. The existing review and approval steps are unchanged. |
| How it will be tested | Reperform tie-outs for a sample; test mapping change control; test that reviewers sign off the tie-out report; test that package versions match approved versions. |

**Evidence kept for audit** (in addition to the standard folder index):

- Mapping version history.
- Tie-out reports by period.
- Package versions and diffs.
- Reviewer sign-off.
- Commentary support files.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Package built before final adjustments | Run only after lock; version diff after any reopening |
| Commentary asserts an unsupported cause | Drivers require supplied context; checker blocks unsupported numbers |
| Silent mapping change | Mapping under change control; diff reported each period |
| Leak of unreleased results | Restricted access; no external connectors |

**Manual fallback:** The reporting team builds the package from the existing templates and reviews as today.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Package draft ready earlier in the close, zero tie-out failures at final review, and no post-release corrections across two cycles.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
