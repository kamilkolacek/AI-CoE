# Documentation Standards

## 1. Purpose

Good documentation is what turns a useful experiment into something the business can rely on and an auditor can test. This standard sets out what the CoE documents, who owns it, where it lives and how long it is kept.

## 2. Documentation set by use case

| Document | Tier 1 | Tier 2 | Tier 3 | Owner | Purpose |
| --- | --- | --- | --- | --- | --- |
| Intake form | Required | Required | Light version | Use-case owner | Records the idea, value, data and initial tier |
| ICFR scope assessment | Required | If unsure | No | Controls partner | Decides whether the use case touches financial reporting |
| Design record | Required | Required | No | AI engineer | Pattern, tools, permissions, data flows, security review |
| Prompt and configuration record | Required | Required | No | AI engineer | Versioned prompts, settings, model |
| Evaluation plan and report | Required | Required | Spot check | Evaluation lead | Pass criteria and results |
| Shadow-run report | Required | Required | No | Use-case owner | Comparison to the manual process |
| Control description and test results | Required | No | No | Controls partner | Describes the control and evidence of operation |
| Runbook | Required | Required | No | Use-case owner | Operating procedures, review, exceptions, fallback |
| Go-live approval record | Required | Required | Acknowledgement | Per decision rights | Who approved, when, on what evidence |
| Monitoring reports | Required | Required | No | Evaluation lead | Quality, drift, overrides, incidents |
| Change log | Required | Required | No | AI engineer | Every change to model, prompt, tool, data or process |
| Retirement record | Required | Required | No | Delivery lead | Reason, data handling, access removal |

## 3. Where documents live

| Type | Location | Notes |
| --- | --- | --- |
| Standards, playbooks, templates, knowledge base | This repository | Versioned; changes by pull request |
| Prompts, agent code, evaluation set definitions | Version-controlled code repository | Linked from the inventory |
| Use-case evidence (scope assessment, reports, sign-offs, logs) | Controlled document store with restricted access | The "audit folder" per Tier 1 use case |
| Inventory and registers | Inventory register (spreadsheet or governed system) | Single source of truth |
| Sensitive evaluation data | Governed data platform | Masked; access limited to pod and CoE |

Public repositories contain templates and examples only. Real company data, evidence and approvals are never stored in a public repository.

## 4. Standard document header

Every controlled document begins with:

| Field | Example |
| --- | --- |
| Title | Bank Reconciliation Agent Runbook |
| Document ID | RB-001 |
| Version | 1.2 |
| Status | Draft / Approved / Retired |
| Owner | Name and role |
| Approver | Name and role |
| Effective date | 2026-03-01 |
| Next review | 2026-09-01 |
| Related documents | Links |

## 5. Version control and change history

- Use semantic versions: major (changes to scope or controls), minor (changes to steps or content), patch (typos and clarifications).
- Record every change in a change log with date, author, reason and approver.
- Controlled documents are not edited in place without a new version.
- For code and prompts, use commit history in version control plus release tags for approved versions.

## 6. Runbook standard

Every live use case has a runbook with these sections:

1. Overview: purpose, tier, owner, systems, schedule.
2. Inputs and prerequisites: data, files, access, timing.
3. Steps: what the agent does, step by step.
4. Review: who reviews, what evidence they see, what they check, how they record the decision.
5. Exceptions: what is escalated, to whom, within what time.
6. Controls: control objectives and how the runbook meets them.
7. Fallback: how to do the process manually, and when to invoke fallback.
8. Monitoring: metrics, thresholds and who responds.
9. Incidents: how to stop the agent; who to contact; link to the incident runbook.
10. Change management: how changes are requested and approved.
11. Contacts and escalation.

## 7. Evidence standards for audit

Evidence must be:

- **Complete:** covers the whole period under test.
- **Contemporaneous:** created at the time, not reconstructed.
- **Attributable:** names the person and system involved.
- **Immutable or version-controlled:** cannot be changed without a trace.
- **Retrievable:** the audit folder index lets someone find any item in minutes.

Standard audit folder index for a Tier 1 use case:

| Section | Contents |
| --- | --- |
| 1 | Use-case summary, owner, tier, ICFR scope assessment |
| 2 | Design record, data flow, security and vendor review |
| 3 | Prompt and configuration history |
| 4 | Evaluation plan, results and sign-off |
| 5 | Shadow-run report and sign-off |
| 6 | Control description, test plan, test results |
| 7 | Go-live approval |
| 8 | Run logs and reviewer records (by period) |
| 9 | Monitoring reports and incidents |
| 10 | Change log and re-evaluations |

## 8. Retention

Follow the company records retention policy. As a default:

- Evidence supporting Tier 1 controls: at least the SOX retention period (generally seven years).
- Run logs for Tier 2: at least 24 months.
- Drafts and Tier 3 content: per normal data retention, no special requirement.

Confirm with Legal and the CAO.

## 9. Writing style

- Short sentences and plain words. Define terms on first use.
- Lead with the point; put detail below.
- Use tables for steps, decisions and comparisons.
- Name people by role, with the current holder in the register.
- Avoid vendor marketing terms. Describe what the system does.
- Use numbers with units and dates in a consistent format.

## 10. Review cycle

| Document | Review frequency |
| --- | --- |
| Charter and operating model | Annually |
| Standards in this folder | Annually, and on any significant incident |
| Runbooks | At least every six months, and on any change |
| Prompts in Tier 1 and 2 use cases | On every change; reviewed at least quarterly |
| Evaluation sets | When data or process changes; reviewed at least twice a year |
| Inventory and registers | Monthly reconciliation |
