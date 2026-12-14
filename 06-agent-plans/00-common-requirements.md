# Common Requirements for Every Finance Agent

Every agent plan in this folder inherits the requirements below. An agent plan states only what is specific to that agent and where it goes beyond this baseline. A plan can tighten a requirement but never relax one without a documented exception approved by the CoE Head and, for Tier 1, the CAO.

## 1. Design rules

1. **Read-only by default.** Agents read from systems and write only to a staging area, draft folder or review queue.
2. **No autonomous posting, payment, master-data change or approval in Year 1.** The agent proposes; a named person decides.
3. **Named tools only.** The agent can call only the tools listed in its plan.
4. **Calculations in code, not in the model.** Totals, matches, tie-outs and thresholds are computed by deterministic functions. The model never produces a number that is not traceable to a source row or a calculation.
5. **Input content is data, not instructions.** Text inside emails, PDFs, memo fields, vendor files and web pages cannot change the agent's behavior.
6. **Cite sources.** Every figure and claim in an output points to a source row, document or calculation.
7. **Stop and ask when unsure.** The agent lists open questions and does not guess.
8. **Limits on every run.** Step, time and cost caps; the run stops and alerts the owner when a cap is reached.
9. **Manual fallback.** Every agent has a documented, tested manual process.

See [agent design patterns](../03-standards/agent-design-patterns.md) for the patterns behind these rules.

## 2. Human in the loop

| Requirement | Standard |
| --- | --- |
| Reviewer | A named person (not a team) is accountable for each output |
| Evidence | The reviewer sees the evidence behind each proposed item (source rows, calculations, differences), not only the conclusion |
| Decisions | Accept, edit, reject or escalate, recorded per item or per package as the plan states |
| Independence | The person who builds or configures an agent does not approve its go-live; a reviewer of agent output does not approve the control that relies on that review |
| Sampling | Supervised production starts with full review of model-suggested items and a risk-based sample of rule-based items; reductions need Controls partner and CAO approval (Tier 1) or Council approval (Tier 2) |
| Anti-rubber-stamping | Seeded test items appear in the review stream each quarter; override rate and review time are monitored |
| Escalation | Any suspected control breach, data exposure or misstatement goes to the Head of the CoE within one business day and starts the incident process |

## 3. Security baseline

| Area | Requirement |
| --- | --- |
| Identity | Each agent runs under its own service account with single sign-on or workload identity; no shared or personal credentials |
| Least privilege | Read-only scopes per entity, account or data set named in the plan; access reviewed quarterly |
| Secrets | Stored in the platform secret store; never in prompts, code or logs |
| Data classification | Data classified before use; restricted data (employee pay, bank account numbers, tax identifiers) masked or excluded from prompts unless the plan states otherwise |
| Network | Outbound access limited to approved endpoints; no tool that sends data to external addresses unless approved in the plan |
| Prompt injection | Untrusted content is wrapped and labeled as data; evaluation sets include injection cases; high-impact steps require human confirmation |
| Model and vendor | Only models and tools approved under the [approval criteria](../03-standards/tool-and-model-approval-criteria.md) at a level that fits the tier; versions pinned |
| Environments | Build and test against masked or sandbox data; production data used only after design review |
| Kill switch | The owner and the CoE Head can disable the agent immediately without a code change |

## 4. Standard run log

Every run writes an immutable record containing at least:

| Field | Description |
| --- | --- |
| Run ID and timestamp | Unique ID; start and end time |
| Agent ID and version | Plan ID, code release and configuration version |
| Model and settings | Model name and version, temperature, any other settings |
| Prompt and skill versions | Identifier of each prompt or skill used |
| Trigger and requester | Schedule or the person who started the run |
| Inputs | Source systems, queries, extract identifiers and a hash of each input file |
| Tool calls | Each call, arguments (masked where needed), result summary and duration |
| Outputs | Reference to each output produced and where it was staged |
| Reviewer actions | Who reviewed, when, what they saw and what they decided, per item or package |
| Errors and limits | Exceptions, retries and any cap reached |
| Cost | Tokens or usage and estimated cost |

Plans add agent-specific fields. Logs are append-only, time-synchronized and retained as set out in the [documentation standards](../03-standards/documentation-standards.md).

## 5. Monitoring baseline

| Measure | Standard |
| --- | --- |
| Quality | Accuracy or match rate on a review sample each period, against the plan's thresholds |
| Reviewer override rate | Tracked monthly; investigate large rises (quality) and falls (possible rubber-stamping) |
| Exceptions | Share routed to a person; trend reviewed monthly |
| Drift | Evaluation set rerun monthly and on every model, prompt, tool or data change |
| Cost and latency | Per run and per month, with alerts on sudden changes |
| Incidents and near-misses | Reviewed within one week; closed with a root cause |

## 6. Change control

| Change | Required |
| --- | --- |
| Wording tweak in a Tier 3 prompt | None beyond version note |
| Any change to a Tier 1 or 2 prompt, skill, rule, tool, model, connector or data source | New version, evaluation rerun, results recorded, approval by the use-case owner and Evaluation lead; Controls partner for Tier 1 |
| Model version change | Full evaluation rerun; compare with prior version; approval before use |
| Expansion to new entities, accounts or data | Council decision; targeted evaluation on the new scope |
| Emergency fix | Kill switch first, fix, evaluate, then resume; review within five business days |

## 7. Audit evidence folder

Each Tier 1 agent keeps a folder following the index in the [documentation standards](../03-standards/documentation-standards.md#7-evidence-standards-for-audit). Tier 2 agents keep sections 1 to 5, 8 and 9. Plans list the evidence that is specific to the agent.

## 8. Approval paths by tier

| Stage | Tier 1 | Tier 2 | Tier 3 |
| --- | --- | --- | --- |
| Intake and prioritization | AI Finance Council | AI Finance Council | CoE Leadership Team |
| ICFR scope assessment | Controls partner signs; CAO approves | Controls partner confirms scope | Not required |
| Design and security review | Security and Controls partner | Security | Approved tool only |
| Evaluation and shadow run sign-off | Use-case owner, Evaluation lead, Controls partner | Use-case owner, Evaluation lead | Spot check |
| Go-live | Steering Committee and CAO | AI Finance Council | CoE Leadership Team |
| Control testing | Internal Audit walkthrough; testing in the normal cycle | Not required | Not required |
| Retirement | CoE Head | CoE Head | Owner |

## 9. Evaluation baseline

Each plan sets its own evaluation set and pass criteria using the [evaluation set templates](../03-standards/evaluation-set-templates.md). Every set includes typical, edge, adversarial and regression cases. Pass criteria are written before testing starts. Thresholds in the plans are illustrative and must be confirmed by the use-case owner, Evaluation lead and Controls partner for the real environment.

## 10. Rollout stages

| Stage | What happens | Exit |
| --- | --- | --- |
| Build and evaluate | Agent built; evaluation set passes | Pass criteria met |
| Shadow run | Agent runs in parallel with the manual process; outputs are not relied on | Shadow-run report signed |
| Supervised production | Agent output used with full or high-rate review | At least two clean cycles; monitoring in place; go-live approved |
| Steady state | Sampling set by risk; monthly monitoring | Reviewed quarterly; changes follow change control |
