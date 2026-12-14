# Stakeholder Interfaces

The CoE succeeds or fails on its working relationships. This document defines the main interfaces, what each side gives and gets, how often they meet and how issues escalate.

## 1. Summary

| Stakeholder | Why they matter | Meeting cadence | CoE contact |
| --- | --- | --- | --- |
| CFO | Sponsor; owns funding and risk appetite | Monthly Steering Committee; ad hoc | Head of the CoE |
| Chief Accounting Officer | Owns financial reporting and ICFR | Biweekly; every Tier 1 gate | Head of the CoE, Controls partner |
| Enterprise IT | Platforms, integrations, identity | Biweekly sync | AI engineer, Finance systems engineer |
| Information Security | Model, vendor and data risk | Per tool approval; quarterly review | Controls partner |
| Legal and Privacy | Contracts, IP, data protection, regulatory | Per vendor or new data use; quarterly | Controls partner |
| Internal Audit | Independent assurance | Quarterly; at Tier 1 gates | Controls partner |
| External auditor | Reliance on controls over AI-assisted work | At planning and interim; as needed | CAO with Controls partner |
| Finance VPs and sub-function leads | Own the processes AI changes | Biweekly Council; monthly 1:1s | Delivery lead |
| HR and Learning | Role changes, training, workforce planning | Quarterly | Enablement lead |
| Enterprise AI office (if any) | Enterprise standards the CoE must align to | Monthly | Head of the CoE |

## 2. CFO and Steering Committee

**CoE provides:** monthly scorecard, gate recommendations, risk and incident summary, funding and resourcing requests, decisions needed.

**CoE needs:** funding decisions, risk appetite, visible sponsorship, help with cross-functional blockers.

**Escalation:** blocked decisions or funding go to the CFO within one week.

## 3. Chief Accounting Officer

**CoE provides:** ICFR scope assessments, control designs, evidence packs for Tier 1, early warning of anything touching reported numbers.

**CoE needs:** a decision-maker for control design and scope, timely review, help engaging the external auditor.

**Working agreements**

- No Tier 1 use case goes live without the CAO's written approval.
- The CAO can pause any use case that touches the financial statements.
- Policy interpretations (revenue recognition, leases, consolidation) stay with the CAO and the accounting policy team; the CoE does not encode a policy position without their sign-off.

## 4. Enterprise IT

**CoE provides:** requirements, demand forecast, finance data needs, feedback on platform gaps.

**CoE needs:** approved model access, identity and access management, logging and observability, integration support, a path to production.

**Working agreements**

- Finance builds on the enterprise-approved LLM platform. A different platform needs a documented business reason and IT approval.
- Service accounts for agents are provisioned with least privilege and reviewed quarterly.
- IT owns infrastructure uptime; the CoE owns use-case behavior and quality.

## 5. Information Security

**CoE provides:** architecture and data-flow diagrams per use case, vendor due diligence packs, incident reports.

**CoE needs:** a security review path with predictable turnaround, threat-model guidance (prompt injection, data leakage, tool misuse), approval of new tools and models.

**Working agreements**

- No finance data goes to a tool that has not passed the [tool and model approval criteria](../03-standards/tool-and-model-approval-criteria.md).
- Untrusted content (emails, vendor documents, web pages) is treated as data, not instructions, in every agent design.
- Security incidents follow the enterprise incident process, with the CoE running the finance-specific response.

## 6. Legal and Privacy

**CoE provides:** vendor terms for review, intended data use, description of any personal data in scope.

**CoE needs:** review of contracts (data use, retention, IP, indemnity, model training), privacy assessments, regulatory interpretation (for example AI disclosure, records retention).

**Working agreements**

- Contracts must prohibit training on Northwind data unless Legal approves a specific exception.
- Personal data (employee, customer, vendor) is minimized or masked in evaluation sets.

## 7. Internal Audit

**CoE provides:** the AI inventory, control matrix, evidence files and access to logs. Early walk-throughs of Tier 1 designs.

**CoE needs:** independent challenge, a view on audit readiness before the external auditor arrives.

**Working agreements**

- Internal Audit sees Tier 1 designs before go-live, not after.
- Audit findings are tracked in the CoE issue log with owner and due date.
- The CoE does not shape Internal Audit's testing; independence is preserved.

## 8. External auditor

**CoE provides (through the CAO):** use-case descriptions, control designs, evidence of testing and operation, change history.

**CoE needs:** early view of the auditor's expectations for reliance on AI-assisted controls.

**Working agreements**

- Brief the auditor before the first Tier 1 use case reaches shadow run, not at year-end.
- Provide a standing evidence folder per Tier 1 use case: scope assessment, evaluation results, shadow-run report, control description, test results, monitoring reports and change log.

## 9. Finance leaders and spokes

**CoE provides:** a simple front door, honest timelines, working tools, training, and recognition of local wins.

**CoE needs:** named champions, subject-matter experts and test data, and owners who stay accountable after go-live.

**Working agreements**

- Each spoke reviews its AI portfolio at the monthly Council.
- A use case with no active owner for 30 days is paused.

## 10. HR and Learning

**CoE provides:** role-impact assessments, training curricula, adoption data.

**CoE needs:** support for role redesign, skills frameworks and change communications, and guidance on workforce implications.

**Working agreements**

- Role changes are raised with HR before they are announced.
- Value cases do not assume headcount reduction. Capacity is redeployed to higher-value work unless leadership decides otherwise through the normal planning process.

## 11. Escalation path

| Level | Who | When |
| --- | --- | --- |
| 1 | Use-case pod lead and use-case owner | Day-to-day issues |
| 2 | Delivery lead and Process owner | Unresolved after 3 business days |
| 3 | Head of the CoE and the sub-function VP | Unresolved after 1 week, or any control concern |
| 4 | CFO and CAO | Any suspected material control failure, or cross-functional deadlock |

A suspected control breach, data exposure or misstatement goes straight to level 3 and starts the [incident response runbook](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/03-controls/ai-incident-response-runbook.md).
