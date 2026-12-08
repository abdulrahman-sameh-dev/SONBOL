# SONBOL - Integrated soil testing, agronomic advisory and organic inputs for smallholder farms
**West Minya / Qattara Depression controlled pilot · DEPI Project Management graduation project**

This repository is the submission pack for the Project Management graduation project (Digital Egypt Pioneers Initiative, Google Project Management track). It contains the project management plan and the full documentation set required by the *Project Documentation Guidelines*. The application source code sits at the repository root (`src/`, `migrations/`, `tests/`).

| Item | Where |
|---|---|
| Deployed prototype | https://sonbol-self.vercel.app |
| Presentation (PDF) | [`06_Reports/2026-12-06_SONBOL_Presentation_v1.0.pdf`](06_Reports/2026-12-06_SONBOL_Presentation_v1.0.pdf) |
| Video demonstration | **Unconfirmed** - the link has not been supplied for this pack (see *Known limitations*) |
| Project management plan (EN / AR) | `02_Planning/` |
| Financial model and tracker (Excel) | `02_Planning/` |

## Team and roles

| Role | Name |
|---|---|
| Project Manager - Finance and Governance | Mostafa Abdelmawgoud |
| Agricultural Technical and Research Lead | Dr. Taher Kadah |
| Operations, QA and Closure Lead | Nada Emadeldin |
| Product, Technology, Security and Monitoring & Controlling Lead | Abdulrahman Sameh |
| Academic supervisor | Dr. Yasmin El-Sharkawy |

## How this pack goes into the repository

Copy the eight numbered folders, `README.md` and `CREDITS.md` into the repository root. The application code stays where it is. If the repository already has a `README.md` describing the application, move that file to `04_Delivery/source/` and let this file be the root README: this pack already carries a copy of it, so nothing is lost.

## Folder map (Trainee Guidance §13 folder structure, mapped to the Documentation Guidelines)

| Folder | Documentation Guidelines section it covers | Main contents |
|---|---|---|
| `01_Charter` | 1 Project Planning & Management | Proposal, charter, roles and RACI, KPIs |
| `02_Planning` | 1 Project Planning & Management | Project plan (EN/AR), stakeholder analysis, WBS and WBS dictionary, schedule, budget, risk management plan and risk register, G1–G6 gates, change control, ethics, financial model |
| `03_Research` | 2 Literature Review | Instructor review, suggested improvements, grading criteria (open) |
| `04_Delivery` | 3 Requirements Gathering · 4 System Analysis & Design · 5 Implementation | Requirements, use case/DFD/sequence/activity/state/ER diagrams, architecture, UI/UX, coding standards, branching |
| `05_Testing` | 6 Testing & Quality Assurance | Test plan, test cases, traceability matrix, bug log |
| `06_Reports` | 7 Final Presentation & Reports | User manual, technical documentation, presentation |
| `07_Meetings_and_Logs` | cross-cutting | Issue log, change log, decision log, status report, action tracker |
| `08_Final_Submission` | cross-cutting | Compliance map against the guidelines, submission checklist, closure and lessons learned |

## Run the prototype locally

Requirements: Node.js 20.9 or newer, npm. No database server is needed for local work (embedded Postgres).

```bash
npm install
npm run db:seed
npm run dev            # http://localhost:3000
```

Configuration: copy `.env.example` to `.env`. `DATABASE_URL` is empty in local development (embedded Postgres in `.pglite`). `SESSION_SECRET` signs login cookies. `ALLOW_SELF_APPROVAL` is a **demo-only flag, default `false`** - see `04_Delivery/architecture/2026-12-06_SONBOL_CodingStandards_v1.0.md` and `CREDITS.md` notes. For production deployment see `04_Delivery/architecture/2026-12-06_SONBOL_DeploymentStrategy_v1.0.md`.

Troubleshooting (Node version, single dev server, damaged `.pglite`, port, stale lock, WSL) is kept in [`04_Delivery/source/2026-11-28_SONBOL_ApplicationREADME_v1.0.md`](04_Delivery/source/2026-11-28_SONBOL_ApplicationREADME_v1.0.md), which is a copy of the application README already in the repository.

## Tests

```bash
npm test
```

Last recorded run: **12 automated tests, all passing at commit `5833c04`, run on 5 Dec 2026**. A further 4 traceability tests exist in `05_Testing/traceability.test.ts` (16/16 passing on the local working branch, **not yet pushed to GitHub**).

Honest status: of the 12 requirements in the RTM, **REQ-004 and REQ-005 are fully verified by automated tests**. REQ-001, REQ-002, REQ-003, REQ-009, REQ-010 are built in the prototype and have partial automated coverage; their full verification is scheduled in Phase B. Details and gaps: `05_Testing/`.

## Branching and commit conventions

Full detail in `04_Delivery/architecture/2026-12-06_SONBOL_BranchingStrategy_v1.0.md`. Summary: `main` is protected by review; work happens on short-lived `feature/<topic>` or `docs/<topic>` branches; pull requests carry a description stating what changed, why, and what evidence supports it; commit messages are imperative and specific (`Add G5 deposit check`, not `update`).

## File naming and versioning

Documents follow the Trainee Guidance rule `YYYY-MM-DD_ProjectName_DocumentName_vX.X` (for example `2026-12-06_SONBOL_TestPlan_v1.0.md`). Versioning: `v0.1` draft, `v1.0` first approved version, `v1.1` minor edits, `v2.0` major revision. `README.md` files are navigation, not controlled documents, so they carry no date or version.

## Document register

| Document | Owner | Version | Approval | Location |
|---|---|---|---|---|
| Project proposal | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `01_Charter/` |
| Project charter | Mostafa Abdelmawgoud | v1.0 | Signature page unsigned (unconfirmed) | `01_Charter/` |
| Roles and RACI | Nada Emadeldin | v1.0 | Pending team sign-off | `01_Charter/` |
| KPIs and success criteria | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `01_Charter/` |
| Project management plan (EN/AR) | Mostafa Abdelmawgoud | v2.0 | Submitted 5 Dec 2026 | `02_Planning/` |
| Risk register | Dr. Taher Kadah | v1.0 | Pending team sign-off | `02_Planning/` |
| Stakeholder analysis and engagement plan | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| WBS and crosswalk | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| WBS dictionary | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| Schedule and critical path | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| Budget and cost baseline | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| Risk management plan | Mostafa Abdelmawgoud | v1.0 | Pending team sign-off | `02_Planning/` |
| G1–G6 gate specification | Dr. Taher Kadah | v1.0 | Pending team sign-off | `02_Planning/` |
| Requirements | Dr. Taher Kadah | v1.0 | Pending team sign-off | `04_Delivery/requirements/` |
| Analysis and design diagrams | Abdulrahman Sameh | v1.0 | Pending team sign-off | `04_Delivery/analysis-design/` |
| Test plan, test cases, bug log | Dr. Taher Kadah | v1.0 | Manual rows not yet run (unconfirmed) | `05_Testing/` |
| User manual | Nada Emadeldin | v0.1 draft | Draft, not reviewed | `06_Reports/` |
| Presentation | Mostafa Abdelmawgoud | v1.0 | Submitted 6 Dec 2026 | `06_Reports/` |

## Known limitations

1. **Only two requirements are fully verified by automated tests** (REQ-004, REQ-005). The rest are built but not fully verified; verification is planned for Phase B.
2. **Manual test rows have not been run and logged** (usability timing for REQ-001, QR/PDF scan for REQ-002, per-role access for REQ-003, 3G page load for REQ-009). No user acceptance record exists.
3. **Payment and deposit are manual.** The software does not record the EGP 2,700 G1 fee or the 75% G5 deposit; both are checked by a person.
4. **No backup, restore drill or 12-month deletion job exists** in the code. They are planned.
5. **The video demonstration link is unconfirmed** and is not part of this pack.
6. **The organizer's final grading criteria** have not been supplied, so `03_Research/` maps the instructor's feedback but not the official mark breakdown.
7. **The project charter signature page is unsigned** in the source document.
8. Numbers in the plan are planning estimates from the team's own field work and quotes; market sizing figures are area-based estimates, not validated market statistics.
