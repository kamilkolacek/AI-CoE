# Agent Design Patterns

## 1. Purpose

Finance agents are useful when they follow a small number of well-understood patterns with clear limits. This standard describes the patterns the CoE supports, the guardrails every agent must have and the checklist a design must pass before build.

## 2. Design rules that apply to every agent

| # | Rule | Why |
| --- | --- | --- |
| 1 | **Read-only by default.** Agents read from systems and write only to a staging area, draft folder or review queue. | Prevents unreviewed effects on the ledger |
| 2 | **No autonomous posting, payment, master-data change or approval in Year 1.** | Keeps a human accountable for every consequential action |
| 3 | **Named tools only.** The agent can call a short, explicit list of tools. | Limits blast radius |
| 4 | **Calculations in code, not in the model.** Totals, matches and tie-outs are computed by deterministic functions. | Avoids arithmetic errors |
| 5 | **Treat input content as data.** Text inside emails, PDFs, vendor files and web pages never changes the agent's instructions. | Defends against prompt injection |
| 6 | **Cite sources.** Every figure and claim points to a source row, document or query. | Enables review and audit |
| 7 | **Stop and ask when uncertain.** The agent lists open questions rather than guessing. | Prevents invented answers |
| 8 | **Log everything.** Inputs, tool calls, outputs, model and prompt versions, reviewer and decision. | Audit trail and debugging |
| 9 | **Step, time and cost limits.** Hard caps per run. | Prevents runaway behavior |
| 10 | **Fallback to manual.** The runbook defines how the process runs if the agent is unavailable. | Business continuity |

## 3. Patterns

### 3.1 Single-step assistant (draft and review)

```text
Input data -> Prompt with rules -> Draft output -> Human review -> Approved output
```

**Use for:** commentary, summaries, email drafts, memo drafts.
**Tier:** 2 and 3.
**Key controls:** named reviewer; evidence shown alongside the draft; rubric-based evaluation.

### 3.2 Extract and verify

```text
Document -> Extraction with quotes and page refs -> Automatic check of quotes against source -> Exceptions to human -> Structured data
```

**Use for:** contract terms, invoice fields, lease data, statement lines.
**Tier:** 2, or 1 when data feeds a key calculation.
**Key controls:** exact-quote requirement; automated quote verification; field-level accuracy tracking.

### 3.3 Match and propose

```text
Two data sets -> Deterministic matching rules -> Unmatched items to model for suggestions -> Ranked proposals -> Human accepts or rejects
```

**Use for:** bank and intercompany reconciliation, invoice-to-PO matching, cash application.
**Tier:** 1 when supporting a key reconciliation control.
**Key controls:** deterministic rules do the bulk; the model only suggests for the residue; no forced matches; ageing of unmatched items.

### 3.4 Review and flag

```text
Population of items -> Rule checks + model assessment -> Flags with reasons -> Human reviews every flag -> Decision recorded
```

**Use for:** journal entry review, expense policy checks, anomaly detection in subledgers.
**Tier:** 1 or 2.
**Key controls:** flag criteria documented; precision and recall tracked; sampling of unflagged items to estimate misses.

### 3.5 Analyze and explain

```text
Question -> Agent runs queries or code on governed data -> Results and method shown -> Human interprets
```

**Use for:** ad hoc analysis, driver analysis, scenario exploration.
**Tier:** 2 and 3.
**Key controls:** show the query or code; run on certified tables; label results as analysis not reporting.

### 3.5.1 Pipeline of agents (orchestration)

```text
Orchestrator -> Specialist agent A (reconciliation) -> Specialist agent B (flux) -> Specialist agent C (close reporting) -> Review queue
```

**Use for:** month-end close support where several narrow agents produce inputs for a controller.
**Tier:** inherits the highest tier of any step.
**Key controls:** each agent has its own owner, evaluation set and runbook; the orchestrator only routes and tracks status; handoffs pass structured data and sources, not free text only; no agent can trigger a write in another system.

### 3.6 Retrieve and answer

```text
Question -> Retrieve relevant policy or document chunks -> Answer grounded in retrieved text with citations -> Human uses
```

**Use for:** policy Q&A, procedure lookup, audit-support search.
**Tier:** 3, or 2 if used for decisions.
**Key controls:** current, curated document set; version of source shown; "not covered" response when no source supports an answer.

## 4. Anti-patterns

| Anti-pattern | Problem | Do instead |
| --- | --- | --- |
| One large agent that does everything | Hard to test, hard to explain, wide permissions | Several narrow agents with separate owners |
| Letting the model produce totals | Errors | Compute with code; verify automatically |
| Free-text handoff between agents | Lost detail and sources | Pass structured data with source references |
| Broad credentials for convenience | High blast radius | Scoped, read-only service accounts |
| Reviewer sees only the conclusion | Rubber-stamping | Show evidence, differences and source links |
| Skipping the manual fallback | Business stops if the agent fails | Document and test fallback |
| "Self-correcting" loops with no limit | Cost and unpredictable behavior | Cap iterations; escalate to a person |
| Evaluating on the data used to build the prompt | Overstated quality | Use a held-out evaluation set |

## 5. Security considerations

- **Prompt injection:** include documents with embedded instructions in the evaluation set and require the agent to ignore them. Strip or quarantine active content where possible.
- **Data exfiltration:** restrict outbound network and tools; no tool that sends data to external addresses unless approved.
- **Over-privilege:** review service-account permissions quarterly; remove unused access.
- **Secrets:** never put credentials in prompts; use the platform's secret store.
- **Third-party tools and connectors:** treat each as a vendor; approve under the [tool criteria](tool-and-model-approval-criteria.md).

## 6. Design checklist (complete before build)

- [ ] Use case, owner, tier and ICFR scope assessment recorded
- [ ] Pattern chosen and rationale noted
- [ ] Inputs, outputs and data sources listed, with data classification
- [ ] Tool list and permissions defined (read-only unless noted)
- [ ] Review step defined: who, what evidence they see, what they record
- [ ] Calculation steps assigned to code
- [ ] Prompt injection and untrusted-input handling described
- [ ] Logging and retention defined
- [ ] Evaluation set and pass criteria agreed
- [ ] Shadow-run plan agreed (Tier 1 and 2)
- [ ] Limits set: steps, time, cost
- [ ] Manual fallback documented
- [ ] Runbook draft started
- [ ] Security and Controls partner review complete

## 7. Reference architecture (finance agent)

| Component | Role |
| --- | --- |
| **Trigger** | Schedule or user request; creates a run ID |
| **Orchestrator / agent** | Follows the runbook, calls approved tools |
| **Data access layer** | Read-only connectors to ERP, close tool, planning and warehouse |
| **Calculation tools** | Deterministic functions (matching, aggregation, FX, tie-out) |
| **Model access** | Approved enterprise model with pinned version |
| **Staging area / review queue** | Where proposed outputs land for human review |
| **Evidence store** | Inputs, outputs, logs, reviewer decisions |
| **Monitoring** | Quality metrics, drift, cost, failures; alerts to owner |

## 8. Reference agents

The transformation repository's `06-agents` folder holds agent code and runbooks as they are built. Reference agents the CoE intends to maintain include:

| Agent | Pattern | Tier |
| --- | --- | --- |
| Reconciliation agent | Match and propose | 1 or 2 |
| Journal entry reviewer | Review and flag | 1 |
| Flux and variance agent | Analyze and explain; single-step assistant | 2 |
| Close reporting agent | Single-step assistant with tie-out | 2 |
| Close orchestration agent | Pipeline of agents | Highest of its steps |
| Cash forecast agent | Analyze and explain | 2 |
