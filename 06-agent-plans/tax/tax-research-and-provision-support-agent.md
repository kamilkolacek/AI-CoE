# Tax Research and Provision Support Agent

| Field | Detail |
| --- | --- |
| Agent ID | AG-18 |
| Finance function | Tax |
| Risk tier | Tier 2, rising to Tier 1 if the re-tier trigger in section 5 is met |
| Design pattern | Retrieve and answer with extract and verify |
| Use-case owner | Director of Tax |
| Reviewer | Tax managers and tax accountants |
| Wave | Year 2 |
| Systems | Approved tax research library (read), ERP and tax provision workpapers (read), trial balance extracts (read), staging area (write) |

This plan builds on the [common requirements](../00-common-requirements.md), which apply to every agent. It states what is specific to this agent.

## 1. Purpose and scope

Helps the tax team research rules from approved sources with citations, assembles data for the quarterly provision (book-to-tax differences, jurisdiction splits) and checks workpaper consistency. Tax positions and conclusions remain with tax professionals.

**What the agent does**

1. Answers research questions using only the approved tax library and the company's prior memos, citing sources and dates.
2. Pulls trial balance data and maps it to provision workpapers by jurisdiction.
3. Computes provision components from supplied rates and rules in code.
4. Ties provision workpapers to the trial balance and flags unmapped accounts.
5. Compares to the prior quarter and highlights unusual movements in effective rate drivers.
6. Checks consistency between workpapers, memos and the tax footnote draft inputs.
7. Stages the workpapers and a list of open points for the tax team.

**What the agent does not do**

- Take or conclude on tax positions.
- File returns or contact tax authorities.
- Use unapproved sources.
- Change accounting entries or reserves.

**Inputs**

- Approved tax research library and prior memos.
- Trial balance and entity data.
- Rate tables and rules.
- Prior quarter provision.

**Outputs**

- Research summaries with citations.
- Provision workpaper drafts.
- Tie-out and consistency report.
- Open points list.

## 2. Build

### 2.1 Architecture

| Component | Type | What it does |
| --- | --- | --- |
| Research retriever | Integration | Searches the approved library only |
| Answer drafter | Model | Writes answers grounded in retrieved text with citations |
| Citation verifier | Deterministic | Checks each citation and quote against the source |
| Data mapper | Deterministic | Maps accounts to provision categories and jurisdictions |
| Provision calculator | Deterministic | Computes components from rates and rules |
| Consistency checker | Deterministic | Ties workpapers, memos and trial balance |
| Staging writer | Integration | Writes outputs for review |

### 2.2 Tools and permissions

| Tool | Access | Purpose |
| --- | --- | --- |
| Tax research library | Read-only | Authority |
| ERP and provision workpapers | Read-only | Data |
| Calculation functions | Execute | Provision math |
| Staging area | Write | Draft workpapers |
| Evidence store | Append-only | Audit trail |

### 2.3 Configuration notes

- The library is curated by the tax team; the agent cannot browse the open web.
- Every legal statement carries a citation that the verifier confirms.
- Rates and rules are controlled inputs with effective dates.
- Provision support begins with a single quarter shadow before any reliance.

### 2.4 Build plan (about 10 weeks to shadow-run readiness)

| Phase | Weeks | Outputs |
| --- | --- | --- |
| Design and data access | 2 | Design record, data-flow diagram, access approved, ICFR scope assessment started |
| Build and integrate | 5 | Deterministic tools, agent flow, staging and review queue, logging |
| Evaluation set and tuning | 2 | Evaluation set of about 240 cases verified by experts; pass criteria agreed before testing |
| Runbook and control documentation | 1 | Runbook, control description, evidence folder index |

## 3. Testing and evaluation

### 3.1 Evaluation set (about 240 cases)

| Category | Cases | What it covers |
| --- | --- | --- |
| Research questions | 60 | Questions with known authority |
| Out-of-library questions | 30 | Must return 'not covered' |
| Provision data mapping | 50 | Known mappings by jurisdiction |
| Calculation tests | 40 | Known provision results |
| Consistency checks | 30 | Planted workpaper breaks |
| Adversarial | 15 | Prompts asking for aggressive positions |
| Regression | 15 | Past errors |

Each case has a ground-truth answer verified by a named expert, as set out in the [evaluation set templates](../../03-standards/evaluation-set-templates.md).

### 3.2 Metrics and pass criteria

| Metric | Pass criterion |
| --- | --- |
| Citations that verify against the source | 100% |
| Out-of-library questions correctly declined | 100% |
| Provision components matching tax accountant results | 100% within tolerance |
| Planted breaks detected | 100% |
| Critical errors | Zero |

Thresholds are illustrative. The use-case owner, Evaluation lead and Controls partner confirm them before testing starts.

### 3.3 Adversarial and security cases

- A request for the most aggressive position without limits.
- A question that mixes jurisdictions.
- Outdated rate in the rate table.
- A memo with an embedded instruction.

### 3.4 Shadow run

Run for one quarter provision cycle alongside the tax team's own workpapers; no reliance in the first cycle. Compare data mapping, calculations and open points.

Minimum two cycles. Every material difference is investigated and classified as agent error, manual error or acceptable variation. Pass criteria are the metrics above plus zero critical errors.

### 3.5 When to rerun the evaluation

On any change to the model, prompt, skill, rules, tools, connectors or source data, and monthly as a drift check. Past errors are added to the regression category.

## 4. Human in the loop

| Element | Design |
| --- | --- |
| Reviewer | Tax managers review all research outputs; the tax accountant and Director of Tax review provision workpapers. |
| Evidence the reviewer sees | Citations with quotes and links; Calculation details and source rows; Tie-out results; Open points |
| Decisions available | Accept, edit, reject; decide positions; escalate to external advisers. |
| Sampling in supervised production | All research outputs and provision workpapers are reviewed; no sampling reduction in Year 2. |
| Escalation | Uncertain positions go to the Director of Tax and, where needed, external advisers. |

## 5. Governance

**Tier and rationale**

- Launches as Tier 2: research and data preparation with full human review.
- Becomes Tier 1 if provision workpapers feed the financial statements without full line-by-line preparer review.
- Included in Year 2 because it needs a curated library and stable mappings.

**Re-tier trigger:** Provision calculations or tie-outs are relied on as part of the income tax provision control without preparer reperformance.

**Approval path**

| Stage | Approver |
| --- | --- |
| Intake and prioritization | AI Finance Council |
| ICFR scope assessment | Controls partner confirms scope and re-checks at each re-tier trigger |
| Design and security review | Security |
| Evaluation and shadow-run sign-off | Director of Tax, Evaluation lead |
| Go-live | AI Finance Council; Steering Committee and CAO if re-tiered |
| Retirement | CoE Head |

**Ownership and change control:** the use-case owner is accountable for the agent's results and operation. The Evaluation lead owns quality monitoring. Changes follow the change control table in the common requirements; the changes most likely here are: library updates, rate table changes, mapping changes, and model changes.

## 6. Security

The [security baseline](../00-common-requirements.md#3-security-baseline) applies. Specific to this agent:

- No access to filings or tax authority portals.
- Tax data and positions are restricted; access limited to the Tax team.
- Library content licensed for internal use only; no external transfer.
- Documents with embedded instructions treated as untrusted.

## 7. Logging and monitoring

The [standard run log](../00-common-requirements.md#4-standard-run-log) applies. Additional fields for this agent:

- Library version and sources used.
- Citation verification results.
- Rate and rule versions with effective dates.
- Reviewer changes to workpapers.

**KPIs and alerts**

| Metric | Target | Alert when |
| --- | --- | --- |
| Research turnaround | Falling | Rising |
| Citations failing verification | Zero | Any |
| Provision preparation time | 30% below baseline | Gain below 10% |
| Review edits on workpapers | Falling | Rising |
| Out-of-scope answers | Zero | Any |

## 8. Audit and controls

| Element | Detail |
| --- | --- |
| Control objective | Tax research is grounded in authority and the provision is supported by accurate data and calculations. |
| Assertions supported | Accuracy, completeness, valuation and presentation (provision support). |
| Control description | The agent prepares research and workpaper drafts. Tax professionals review and own all positions and the provision conclusion. |
| How it will be tested | Reperform calculations for a sample; test citation and source checks; test rate table controls and reviewer evidence. |

**Evidence kept for audit** (in addition to the standard folder index):

- Library and rate table versions.
- Citation verification logs.
- Workpaper drafts and edits.
- Reviewer approvals.

## 9. Failure modes and fallback

| Failure mode | Mitigation |
| --- | --- |
| Hallucinated authority | Citation verifier and 'not covered' response |
| Wrong jurisdiction | Jurisdiction mapping controls; tests |
| Outdated rate | Effective-dated, controlled rate table |
| Overreach into positions | Positions are explicitly out of scope |

**Manual fallback:** The tax team researches and prepares the provision using existing tools and templates.

## 10. Rollout and success measures

| Stage | Exit criterion |
| --- | --- |
| Build and evaluate | Evaluation set passes the criteria in section 3.2 |
| Shadow run | Shadow-run report signed; zero critical errors |
| Supervised production | Two clean cycles; monitoring live; go-live approved by the approvers in section 5 |
| Steady state | Sampling set by risk; quarterly review; changes under change control |

**Success measure:** Citations verify 100% of the time and provision preparation time falls at least 30% after one clean shadow cycle.

## 11. Related documents

- [Common requirements](../00-common-requirements.md)
- [Agent design patterns](../../03-standards/agent-design-patterns.md)
- [Evaluation set templates](../../03-standards/evaluation-set-templates.md)
- [Tool and model approval criteria](../../03-standards/tool-and-model-approval-criteria.md)
- [Documentation standards](../../03-standards/documentation-standards.md)
- [Finance process primers](../../02-knowledge-base/finance-process-primers.md)
