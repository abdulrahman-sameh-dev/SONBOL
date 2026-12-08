# SONBOL - Project Plan (reading copy)

The submitted plan is `2026-12-05_SONBOL_ProjectManagementPlan_EN_v2.0.docx` (English) and `..._AR_v2.0.docx` (Arabic). This file is a short reading copy so a reviewer can follow the plan without opening Word. Where this file and the submitted plan disagree, the submitted plan governs.

## Lifecycle

Hybrid. A predictive stage-gate track governs the regulated and fixed-cost work (gate reviews, written legal and supplier commitments, the budget ceiling). An agile Kanban and Lean track governs the digital product and market discovery (two-week sprints, a board tracking live cases through G1–G6, asset-light operation).

## Milestones and stage gates

| Stage gate | When | Decision |
|---|---|---|
| SG1 | Week 4 | Readiness to start field execution |
| SG2 | Week 8 | Mid-pilot checkpoint, EVM review |
| SG3 | Week 12 | GO / REVISE / STOP on business viability |

Phase A (planning and prototype) completed 14 Sep – 2 Dec 2026. Phase B (the 12-week field pilot with 8–10 paying farms) is planned for Q1 2027 and starts only after SG1 approval.

## Work breakdown structure

| WBS | Work package | Deliverable and acceptance | Duration | Depends on | Owner |
|---|---|---|---|---|---|
| 1.1 | Initiation and governance | Signed charter and authority matrix | 5 d | - | Mostafa |
| 1.2 | Zone and pricing validation | Signed zone memo, ≥10 price tests | 10 d | 1.1 (SS) | Dr. Taher |
| 1.3.1 | Laboratory qualification | 2 written quotes, ≤7-day SLA signed | 15 d | 1.1 | Dr. Taher |
| 1.3.2 | Supplier qualification | 2 written quotes, lab-tested specs | 13 d | 1.1 | Nada |
| 1.3.3 | Legal and regulatory check | Archived legal clearance memo | 15 d | 1.1 | Mostafa |
| 1.4.1 | SOPs and G1–G6 controls | SOP manual signed by the PM | 14 d | 1.1 | Dr. Taher |
| 1.4.2 | Platform and security | 100% pass on negative and 3G tests | 14 d | 1.2 | Abdulrahman |
| 1.4.3 | Kits and dry run | Zero blocking defects in the dry run | 10 d | SG1 | Abdulrahman |
| 1.5 | Controlled pilot execution | ≥8 complete files, 100% G3 approved | 25 d | 1.4.3 | Nada / Dr. Taher |
| 1.6 | Evaluation and Gate 3 | Signed Gate 3 report and 12-month model | 5 d | 1.5 | Mostafa |

## Schedule

A 60-working-day CPM/PERT network over the ten activities above, with the critical path 5 + 15 + 10 + 25 + 5 = 60 days. Activities A2, A4, A6 and A7 carry float of 5, 2, 1 and 6 days; every other activity is critical. A five-day laboratory delay on A3 pushes the finish to day 65 unless the documented recovery is applied (backup laboratory plus parallel evaluation recovers 3 days, weekend field verification recovers 2). Full network, forward and backward pass, and the recovery arithmetic are in the submitted plan section 6 and are shown on the backup slide of the presentation.

## Budget

| Line | EGP | Share |
|---|---|---|
| Field operations | 135,000 | 54% |
| Seed tests and visits | 50,000 | 20% |
| Platform and sampling kits | 40,000 | 16% |
| Contingency buffer | 25,000 | 10% |
| **Total (BAC)** | **250,000** | 100% |

The contingency buffer is **inside** the ceiling, not additional to it. Using it requires sponsor release through the CCB.

Unit economics: revenue EGP 92,700 per 5-feddan farm; direct variable cost EGP 67,400; contribution EGP 25,300 (27.3%). Two break-evens: 5.34 farms to cover field operations (6 farms), 9.88 farms to recover the full ceiling (10 farms).

Cash discipline: the farmer pays the EGP 2,700 analysis and visit fee at G1 and 75% of the compost value as a deposit before the supplier purchase order at G5. Because the deposit (EGP 67,500) exceeds the supplier invoice (EGP 66,000), the project does not fund supplier payables out of the ceiling. Cash remains positive in every month of the four-month model.

**Unconfirmed:** the lab-delay cost is not modelled anywhere in the plan; if asked, the answer is that it is not costed.

## Standalone artifacts added 8 December 2026

Each planning subject now has its own file in this folder, so a reviewer can read one thing at a time without opening the Word plan: `2026-12-08_SONBOL_StakeholderAnalysis_v1.0.md`, `2026-12-08_SONBOL_WBS_v1.0.md`, `2026-12-08_SONBOL_WBSDictionary_v1.0.md`, `2026-12-08_SONBOL_Schedule_v1.0.md`, `2026-12-08_SONBOL_Budget_v1.0.md` and `2026-12-08_SONBOL_RiskManagementPlan_v1.0.md`. This reading copy is otherwise unchanged except for two corrections: A2's float is 5 days, not 6, and the three durations above now match the network (13, 14 and 14 days for 1.3.2, 1.4.1 and 1.4.2).
