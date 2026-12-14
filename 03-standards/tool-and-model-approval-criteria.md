# Tool and Model Approval Criteria

## 1. Purpose

This standard sets out how a tool, model or embedded AI feature is approved for use in Finance. No finance data goes into a tool that has not been approved under this standard.

## 2. When it applies

- A new AI tool, agent platform or model for any finance use.
- A vendor release that adds AI features to a system finance already uses.
- A material change to an approved tool (new model version, new data flows, new sub-processor, change of terms).

## 3. Approval path

| Step | Owner | Output |
| --- | --- | --- |
| 1. Request | Requesting team | Short request: business need, intended data, intended tier |
| 2. Screening | CoE Delivery lead | Fit check against existing approved tools; quick yes/no to proceed |
| 3. Due diligence | Controls partner with Security and Legal | Completed scoring sheet and vendor questionnaire |
| 4. Evaluation | Evaluation lead | Results on a representative evaluation set |
| 5. Decision | CoE Head (Tier 2 and 3 scope); CFO and Security (Tier 1 scope or new enterprise platform) | Approved, approved with conditions, or declined |
| 6. Registration | Delivery lead | Entry in the approval register and AI inventory |

Target turnaround: 10 business days for a tool in a category already approved; 30 business days for a new platform.

## 3.1 Approval levels

| Level | What it permits |
| --- | --- |
| **A. Approved for Tier 1, 2 and 3** | Any finance data classified internal or confidential; use in processes supporting financial reporting after use-case gates |
| **B. Approved for Tier 2 and 3** | Management information and productivity; not for supporting a key control |
| **C. Approved for Tier 3 only** | Non-sensitive productivity; no financial data of record |
| **D. Not approved** | Not to be used with any company data |

## 4. Scoring sheet

Score each criterion 0 (fails), 1 (weak), 2 (adequate) or 3 (strong). Gating criteria must score at least 2, or the tool cannot be approved at the requested level regardless of total score.

| # | Criterion | Gate? | What good looks like | Score (0 to 3) | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | **Data use and training** | Yes | Contract states customer data is not used to train models without opt-in | | |
| 2 | **Data residency and retention** | Yes | Known regions; configurable retention; deletion on request or exit | | |
| 3 | **Security certification** | Yes | Current SOC 2 Type II (or equivalent) covering the service; pen test summary available | | |
| 4 | **Access control and SSO** | Yes | SSO, role-based access, least-privilege service accounts | | |
| 5 | **Audit logging** | Yes | Logs of user, input, output, model version and timestamps; exportable | | |
| 6 | **Model and version transparency** | | Vendor discloses model used; changes announced in advance; version pinning available | | |
| 7 | **Human review support** | | Outputs reviewable and editable; reviewer actions recorded | | |
| 8 | **Prompt injection and tool-use safeguards** | Yes (for agents) | Documented defenses; tool permissions configurable; ability to restrict actions | | |
| 9 | **Accuracy on our evaluation set** | Yes | Meets the pass criteria agreed for the intended use case | | |
| 10 | **Integration fit** | | Uses supported APIs or connectors; no screen scraping for critical flows | | |
| 11 | **Explainability and traceability** | | Can show sources, calculations or reasoning for a result | | |
| 12 | **Vendor viability** | | Financial health, references, roadmap clarity | | |
| 13 | **Commercials and exit** | | Transparent pricing; data return and export; no punitive lock-in | | |
| 14 | **Regulatory and legal fit** | Yes | Terms acceptable to Legal; privacy requirements met; IP and indemnity terms reviewed | | |

**Decision rule:**

- Level A: all gates at 3 on criteria 1, 3 and 5, other gates at least 2, total at least 80 percent of the maximum.
- Level B: all gates at least 2, total at least 70 percent.
- Level C: gates 1, 2, 3 and 4 at least 2.
- Anything else: not approved, or approved with documented conditions and an owner to close each one.

## 5. Conditions of approval

Record any conditions with an owner and date. Typical conditions:

- Restricted to named data sets or entities.
- Required settings (retention period, disabled training, disabled plug-ins).
- Required monitoring or quarterly review.
- Version pinning and re-evaluation on any model change.

## 6. Approval register

Maintain one row per approved tool. Keep it in the AI inventory register and review quarterly.

| Tool / feature | Vendor | Level | Approved by | Date | Conditions | Next review |
| --- | --- | --- | --- | --- | --- | --- |
| Enterprise LLM platform (example) | (example) | A | CFO, Security | 2026-01-15 | Version pinning; logging enabled | 2026-04-15 |
| Close management AI features (example) | (example) | B | CoE Head | 2026-02-10 | Tier 2 only until shadow run complete | 2026-05-10 |

## 7. Triggers for re-approval

- A new model version or vendor change to underlying model.
- A change to data flows, sub-processors or terms.
- A security incident involving the tool or vendor.
- A change in the intended use that moves the tier.
- Quarterly review shows quality, cost or usage problems.

## 8. Retirement

Retire a tool when it is no longer used, has an unresolved high risk or is replaced. Confirm data deletion, revoke access and update the inventory.

## 9. Related documents

- [Tool landscape](../02-knowledge-base/tool-landscape.md)
- [Vendor AI due diligence checklist](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/03-controls/vendor-ai-due-diligence.md) in the transformation repo
- [AI acceptable use policy](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/02-governance/ai-usage-policy.md)
