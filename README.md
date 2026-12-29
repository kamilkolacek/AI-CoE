# Finance AI Center of Excellence

The operating manual and knowledge base for a Finance AI Center of Excellence (CoE): the standing team that makes AI in Finance and Accounting safe, repeatable and valuable.

This repository is the companion to the [AI Finance Transformation Playbook](https://github.com/kamilkolacek/ai-finance-transformation). The playbook is the **program**: a gated, 12-month effort that delivers the first wave of use cases. This repository is the **standing capability** that outlives the program: who the CoE is, how it runs, what standards it enforces, what it knows and how it matures.

## Overview video

[Watch the 60-second overview](media/AI-CoE%20Overview%20Video.mp4) (MP4, 1080p, with sound). It walks through the operating model, risk tiers, the nine design rules, the 19 agent plans, human review, the milestone gates and the maturity model, using the fictional Northwind Cloud figures from this repository.

## What's here

| Folder | Contents |
| --- | --- |
| [`01-charter`](01-charter) | [CoE charter](01-charter/coe-charter.md), [operating model](01-charter/operating-model.md), [roles and RACI](01-charter/roles-and-raci.md), [stakeholder interfaces](01-charter/stakeholder-interfaces.md) |
| [`02-knowledge-base`](02-knowledge-base) | [Glossary](02-knowledge-base/glossary.md), [core concepts](02-knowledge-base/core-concepts.md), [tool landscape](02-knowledge-base/tool-landscape.md), [finance process primers](02-knowledge-base/finance-process-primers.md) |
| [`03-standards`](03-standards) | [Tool and model approval criteria](03-standards/tool-and-model-approval-criteria.md), [prompt library](03-standards/prompt-library.md), [evaluation set templates](03-standards/evaluation-set-templates.md), [agent design patterns](03-standards/agent-design-patterns.md), [documentation standards](03-standards/documentation-standards.md) |
| [`04-maturity-and-roadmap`](04-maturity-and-roadmap) | [Maturity model](04-maturity-and-roadmap/maturity-model.md), [12-month CoE build plan](04-maturity-and-roadmap/coe-12-month-build-plan.md), [value scorecard](04-maturity-and-roadmap/value-scorecard.md), [CFO pitch deck](04-maturity-and-roadmap/coe-pitch-deck.pptx) |
| [`05-milestone-plans`](05-milestone-plans) | [30-day plan](05-milestone-plans/30-day-plan.md), [90-day plan](05-milestone-plans/90-day-plan.md), [6-month plan](05-milestone-plans/6-month-plan.md), [1-year plan](05-milestone-plans/1-year-plan.md): goals, milestones, benchmarks and gate criteria |
| [`06-agent-plans`](06-agent-plans) | [19 agent plans](06-agent-plans/README.md) across controllership, FP&A, order-to-cash, procure-to-pay, treasury, tax and finance systems: build, testing, human in the loop, governance, security, logs, audit and evals |
| [`media`](media) | [60-second overview video](media/AI-CoE%20Overview%20Video.mp4) of the CoE: operating model, risk tiers, design rules, the 19 agent plans, human review, milestone gates and maturity |

Every document is in Markdown with a formatted Word version beside it. The pitch deck is a PowerPoint file.

## Start here

- **New to the CoE?** Read [core concepts](02-knowledge-base/core-concepts.md), then the [charter](01-charter/coe-charter.md).
- **Setting up a CoE?** Read the [operating model](01-charter/operating-model.md), the [12-month build plan](04-maturity-and-roadmap/coe-12-month-build-plan.md) and the [milestone plans](05-milestone-plans).
- **Proposing or building a use case?** See the [agent design patterns](03-standards/agent-design-patterns.md), [prompt library](03-standards/prompt-library.md) and [evaluation set templates](03-standards/evaluation-set-templates.md). The delivery method is in the [transformation playbook](https://github.com/kamilkolacek/ai-finance-transformation/tree/main/04-delivery).
- **Preparing for an audit conversation?** See [documentation standards](03-standards/documentation-standards.md) and the [controls folder](https://github.com/kamilkolacek/ai-finance-transformation/tree/main/03-controls) in the transformation repo.

## How the two repositories fit together

| | [Transformation playbook](https://github.com/kamilkolacek/ai-finance-transformation) | This repository (CoE) |
| --- | --- | --- |
| Question it answers | How do we deliver the first wave of AI in Finance? | How do we run AI in Finance as a permanent, governed capability? |
| Time horizon | 12 months, gated | Ongoing |
| Core content | Strategy, governance charter, controls, delivery templates, runbooks, enablement | CoE charter, operating model, knowledge base, standards, maturity model |
| Hand-off | Forums, playbook and runbooks transfer to the CoE by month 12 | Maintains and improves them |

## Example company

Materials that need a company use **Northwind Cloud, Inc.**, a fictional B2B SaaS company with about $600M ARR, 14 legal entities and a 130-person finance organization. All names and figures are illustrative.

## Building the Word files

Markdown is the source of truth. To regenerate the Word files next to their sources:

```bash
./scripts/build.sh --inplace     # or without --inplace to write Word and PDF to dist/
node scripts/build_deck.js        # needs pptxgenjs, react, react-dom, react-icons, sharp
```

Requires [pandoc](https://pandoc.org/installing.html) and `python-docx` for the Word files.

## Author

Kamil Kolacek: finance systems and EPM lead with 9+ years implementing Workday Adaptive Planning, and a builder of AI agents for FP&A and accounting. [LinkedIn](https://www.linkedin.com/in/kamil-kolacek)

## License

[MIT](LICENSE). Use and adapt freely. These materials are a starting point, not legal, audit or accounting advice; confirm control design with your Internal Audit team and external auditor.
