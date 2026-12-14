# Roles and RACI

## 1. Roles in the CoE

### Head of the Finance AI CoE

Accountable for the CoE's mission, budget and results. Chairs the AI Finance Council and CoE Leadership Team. Reports to the CFO (or VP Finance Transformation) with a dotted line to the CAO for anything touching financial reporting.

- Sets priorities and staffing with the CFO.
- Owns the relationship with IT, Security, Legal and Internal Audit.
- Presents to the Steering Committee and, with the CFO, to the Audit Committee.

### Finance AI product and delivery lead

Runs the pipeline from intake to production.

- Maintains the backlog and prioritization scores.
- Facilitates gates and shadow runs with use-case owners.
- Keeps the playbook and templates current.

### AI / agent engineer

Builds and operates agents, prompts and integrations to the CoE's patterns.

- Implements reference agents and shared components.
- Maintains logging, versioning and the evaluation harness with the Evaluation lead.
- Supports spokes who configure vendor AI features.

### Evaluation and quality lead

Owns how the CoE decides "is this good enough to rely on."

- Maintains evaluation set templates and scoring methods.
- Designs and reviews shadow runs; signs off on quality metrics.
- Runs monitoring for drift and regression on live use cases.

### Controls and risk partner

Seconded from Controllership or Internal Controls. Owns the link to ICFR.

- Performs or reviews ICFR scope assessments.
- Designs controls with process owners and the CAO's team.
- Maintains the AI risk and control matrix and the evidence file for audit.

### Data and finance systems engineer

Shared with Finance Systems.

- Provides governed access to finance data for evaluation and agents.
- Maintains integrations with the ERP, close tool, planning platform and warehouse.
- Ensures least-privilege access and logging.

### Enablement and change lead

- Runs training, certification, office hours and the champion network.
- Owns communications and adoption measurement.

### Spoke roles

| Role | Time commitment | Responsibilities |
| --- | --- | --- |
| **Champion** | 10 to 20 percent | Local advocate; collects ideas; supports colleagues; reports issues |
| **Use-case owner** | As needed for each use case | Accountable for business outcome, test data, review step and ongoing operation |
| **Reviewer** | Part of normal duties | Performs the human review on AI output; records the decision |
| **Process owner** | Existing role | Owns the process and its controls; approves changes that touch them |

## 2. RACI for the main activities

R = Responsible, A = Accountable, C = Consulted, I = Informed.

| Activity | CoE Head | Delivery lead | Eval lead | Controls partner | Use-case owner | CAO | CFO | IT / Security | Internal Audit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Maintain charter and operating model | A | R | C | C | I | C | A | C | C |
| Intake and prioritize use cases | A | R | C | C | R | C | I | I | I |
| Risk tier assignment | A | C | C | R | C | C (Tier 1) | I | C | I |
| ICFR scope assessment | C | I | I | R | C | A | I | I | C |
| Build and evaluate | I | A | R | C | R | I | I | C | I |
| Shadow run | I | R | A | C | R | C | I | I | I |
| Control design and testing (Tier 1) | C | C | C | R | C | A | I | C | C |
| Go-live decision, Tier 1 | R | R | C | C | C | A | A | C | I |
| Go-live decision, Tier 2 and 3 | A | R | C | C | C | I | I | I | I |
| Operate and review live use case | I | I | C | C | A / R | I | I | I | I |
| Monitoring and drift review | A | C | R | C | C | I | I | C | I |
| Incident response | A | R | C | R | C | C | I | R | I |
| Tool or model approval | R | C | C | C | C | C | A | A (security) | I |
| Maintain AI inventory | A | R | C | C | C | I | I | C | I |
| Training and certification | A | C | C | C | C | I | I | I | I |
| Monthly scorecard | A | R | C | C | C | C | I | I | I |
| Audit Committee briefing | R | C | C | C | I | A | A | I | C |

## 3. Accountability rules

1. **One accountable owner per live use case.** If the owner changes role, the use case is paused until a new owner is named.
2. **The reviewer is a named person, not a team.** The review record names who reviewed and when.
3. **Separation of duties.** The person who builds a use case does not approve its go-live, and a reviewer of AI output does not also approve the control that relies on that review.
4. **Escalation is a duty.** Anyone on the CoE or in a spoke who sees a potential control breach reports it within one business day under the incident runbook.

## 4. Competency expectations

| Role | Must have | Helpful |
| --- | --- | --- |
| Head of the CoE | Finance leadership credibility; ability to work with auditors; stakeholder management | Prior transformation or systems leadership |
| Delivery lead | Product or program management; finance process knowledge | Agile delivery, change management |
| AI / agent engineer | Software engineering; LLM application experience; API and data integration | Finance domain exposure |
| Evaluation lead | Measurement and test design; statistical judgment | Accounting or audit sampling background |
| Controls partner | SOX or ICFR experience; control design | Audit firm background |
| Enablement lead | Adult learning design; communications | Finance background |

## 5. Hiring and sourcing notes

- **Seconding from the business** builds credibility and shortens learning time on finance processes.
- **Contract or advisory support** is useful for the first six months for specialist skills (agent engineering, evaluation design) while demand is proven.
- **Avoid hiring ahead of demand.** Hold headcount requests to gate outcomes in the [12-month build plan](../04-maturity-and-roadmap/coe-12-month-build-plan.md).
