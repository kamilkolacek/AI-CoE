# Finance AI CoE Operating Model

## 1. The model in one page

The CoE runs a **federated hub-and-spoke** model.

- **The hub** is a small central team that owns standards, shared assets, governance, tooling and enablement.
- **The spokes** are embedded teams in each finance sub-function (Controllership, FP&A, Tax, Treasury, Procure-to-Pay, Order-to-Cash, Finance Systems). Each spoke has a champion and builds or configures its own use cases using the hub's standards.

| Option | Strength | Weakness | Our choice |
| --- | --- | --- | --- |
| Centralized | Consistent, tightly controlled | Becomes a bottleneck; far from the work | No |
| **Federated (hub and spoke)** | Speed near the work, control at the center | Needs clear decision rights and strong shared assets | **Yes** |
| Decentralized | Fastest start | Duplicated work, inconsistent risk handling, audit exposure | No |

The hub keeps decisions that must be consistent (risk tiering, control standards, tool approval, the inventory). The spokes keep decisions that need business context (which process to improve, what "good" looks like, whether the output is useful).

## 2. What the hub does

| Service | What it delivers | Main customers |
| --- | --- | --- |
| **Intake and prioritization** | One front door; scored backlog; weekly triage | Finance sub-functions |
| **Risk tiering and control design** | Tier assignment, ICFR scope assessment, control design with the CAO's team | Controllership, Internal Audit |
| **Delivery method** | Playbook, templates, gate checklists, shadow-run workbook | Use-case pods |
| **Shared assets** | Prompt library, evaluation sets, agent patterns, runbook templates | Builders and champions |
| **Tooling and platform** | Approved tools and models, shared evaluation harness, logging | Builders, IT |
| **Inventory and monitoring** | AI inventory register, drift and quality monitoring, incident log | CFO, CAO, Internal Audit |
| **Enablement** | Training, certification, office hours, champion network | All finance staff |
| **Value tracking** | Baselines, monthly scorecard, benefits validation | CFO, Steering Committee |
| **Vendor and market watch** | Tool due diligence, capability scans, quarterly landscape update | CFO, IT |

## 3. What the spokes do

Each sub-function nominates a **champion** (about 10 to 20 percent of their time) and, for active use cases, a **use-case owner**. Spokes are responsible for:

- Proposing and prioritizing use cases in their area.
- Supplying subject-matter experts and test data for evaluation and shadow runs.
- Owning day-to-day operation of live use cases, including the review step.
- Reporting issues and near-misses within one business day.
- Cascading training and change messages to their teams.

## 4. Team structure and sizing

The hub is sized to the number of live use cases and the pace of intake. These are planning ranges for a company with roughly 100 to 200 people in Finance; adjust for your organization.

| Role | Phase 1 (months 1 to 6) | Phase 2 (months 7 to 12) | Steady state (Year 2) |
| --- | --- | --- | --- |
| Head of the CoE | 1 | 1 | 1 |
| Finance AI product and delivery lead | 1 | 1 to 2 | 2 |
| AI / agent engineer | 1 to 2 | 2 | 2 to 3 |
| Evaluation and quality lead | 0.5 | 1 | 1 |
| Controls and risk partner (from Controllership or Internal Controls) | 0.5 | 1 | 1 |
| Data and finance systems engineer (shared with Finance Systems) | 1 | 1 | 1 to 2 |
| Enablement and change lead | 0.5 | 1 | 1 |
| **Hub total (full-time equivalents)** | **5.5 to 7** | **7.5 to 9** | **9 to 11** |
| Champions across spokes (part-time) | 8 to 10 | 10 to 14 | 12 to 16 |

Start smaller where possible. Use secondments and contractors for the first six months so that permanent headcount follows proven demand.

## 5. Core processes

### 5.1 Intake to production

Every use case follows the seven-stage lifecycle in the [transformation playbook](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/04-delivery/use-case-playbook.md): Intake, Define, Build and evaluate, Shadow run, Supervised production, Scale and monitor, Retire. The CoE owns the process; use-case pods run it.

### 5.2 Risk tiers

| Tier | Definition | Approval | Evidence required |
| --- | --- | --- | --- |
| **Tier 1** | Output feeds the financial statements or a SOX key control | Steering Committee and CAO | Full: ICFR scope assessment, evaluation, shadow run, control design and test, audit trail |
| **Tier 2** | Informs management decisions; not part of reported financials | AI Finance Council | Evaluation, shadow run, named reviewer, monitoring |
| **Tier 3** | Personal or team productivity; no financial data of record | CoE Leadership Team (light touch) | Acceptable-use acknowledgement, approved tool only |

### 5.3 Standards change process

Standards in `03-standards` are versioned in this repository. Any change goes through a pull request reviewed by the Controls and risk partner and the Evaluation lead. Changes that tighten a control take effect immediately for new use cases and at the next review for existing ones.

### 5.4 Monthly operating rhythm

| Week | Activity |
| --- | --- |
| 1 | Scorecard refresh; value validation with FP&A; inventory reconciliation |
| 2 | AI Finance Council: intake triage, tiering decisions, portfolio review |
| 3 | Quality and drift review of live use cases; incident review |
| 4 | Steering Committee pack; champion community session; standards updates |

## 6. Interfaces

The CoE works through defined interfaces with Enterprise IT, Security, Legal and Privacy, Internal Audit and the external auditor. See [Stakeholder interfaces](stakeholder-interfaces.md) for each interface, what flows both ways and the escalation path.

## 7. Decision rights summary

| Decision | CoE | Business owner | CAO | CFO / SteerCo | IT / Security |
| --- | --- | --- | --- | --- | --- |
| Prioritize a use case | Recommend | Propose | Consulted | Approve (Tier 1) | Informed |
| Assign risk tier | Decide | Consulted | Consulted (Tier 1) | Informed | Consulted |
| Approve a new tool or model for Finance | Recommend | Consulted | Consulted | Approve | Approve (security) |
| Approve go-live, Tier 1 | Recommend | Accountable for use | Approve | Approve | Consulted |
| Approve go-live, Tier 2 or 3 | Approve | Accountable for use | Informed | Informed | Informed |
| Retire a use case | Decide | Consulted | Informed | Informed | Informed |
| Accept a control deficiency | Escalate | Consulted | Decide | Informed | Consulted |

## 8. Sustainability

The CoE should be built to shrink its own workload per use case over time. Signs of health:

- Time from intake to production falls with each quarter.
- More than half of new use cases reuse existing patterns and evaluation sets.
- Champions run Tier 3 enablement without hub involvement.
- The inventory is complete without chasing.

Signs of drift to watch for: the CoE becoming a ticket queue, standards no one reads, champions dropping out, or live use cases with no active owner.
