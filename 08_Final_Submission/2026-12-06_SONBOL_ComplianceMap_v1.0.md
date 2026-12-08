# SONBOL - Compliance Map against the Project Documentation Guidelines

Every item the guidelines list, with its status on 6 December 2026 and where the evidence lives. Status: **Closed** means a document in this pack answers the item; **Partial** means something exists but is incomplete or unverified; **Open** means it cannot be closed by the team alone or has not been done.

**Result: 29 of 36 items closed, 4 partial, 3 open.**

**Correction, 8 December 2026.** Item 9 was marked Closed against the proposal, which holds a six-row stakeholder table inside another document rather than a stakeholder analysis of its own. The standalone file named above now answers the item, so the count is unchanged but the evidence is now a deliverable a reviewer can open on its own.

| # | Guideline section and item | Status | Where |
|---|---|---|---|
| 1 | 1 Planning - Project proposal (overview, objectives, scope) | Closed | `01_Charter/2026-12-06_SONBOL_ProjectProposal_v1.0.md` |
| 2 | 1 Planning - Project plan (timeline, Gantt, milestones, deliverables, resources) | Closed | `02_Planning/` plan v2 EN/AR, Excel, reading copy |
| 3 | 1 Planning - Task assignment and roles | Closed | `01_Charter/2026-12-06_SONBOL_RolesAndRACI_v1.0.md` |
| 4 | 1 Planning - Risk assessment and mitigation plan | Closed | `02_Planning/2026-12-06_SONBOL_RiskRegister_v1.0.md` |
| 5 | 1 Planning - KPIs | Closed | `01_Charter/2026-12-06_SONBOL_KPIs_v1.0.md` |
| 6 | 2 Literature review - Lecturer feedback and evaluation | Closed | `03_Research/2026-12-06_SONBOL_LiteratureReviewAndFeedback_v1.0.md` |
| 7 | 2 Literature review - Suggested improvements | Closed | same file (gap-to-response table) |
| 8 | 2 Literature review - Final grading criteria (mark breakdown) | **Open** | Not supplied by the organizer |
| 9 | 3 Requirements - Stakeholder analysis | Closed | `02_Planning/2026-12-08_SONBOL_StakeholderAnalysis_v1.0.md`: register, power and interest grid, per-gate engagement matrix and communication plan. The proposal and plan section 3 carry the earlier six-row matrix |
| 10 | 3 Requirements - User stories and use cases | Closed | `04_Delivery/requirements/` and the use case diagram |
| 11 | 3 Requirements - Functional requirements | Closed | `04_Delivery/requirements/2026-12-06_SONBOL_Requirements_v1.0.md` |
| 12 | 3 Requirements - Non-functional requirements | Closed | same file (NFR table) |
| 13 | 4 Analysis - Problem statement and objectives | Closed | `01_Charter/` proposal |
| 14 | 4 Analysis - Use case diagram and descriptions | Closed | `04_Delivery/analysis-design/` §1 and use cases UC-01…UC-07 |
| 15 | 4 Analysis - Software architecture | Closed | `04_Delivery/architecture/2026-12-06_SONBOL_Architecture_v1.0.md` |
| 16 | 4 Analysis - ER diagram, logical and physical schema | Closed | `04_Delivery/analysis-design/2026-12-06_SONBOL_ERDiagram_v1.0.md` + `migrations/` |
| 17 | 4 Analysis - DFD (context and detailed) | Closed | `04_Delivery/analysis-design/` §2 and §3 |
| 18 | 4 Analysis - Sequence, activity and state diagrams | Closed | `04_Delivery/analysis-design/` §4, §5, §6 |
| 19 | 4 Analysis - Class diagram | Closed | `04_Delivery/analysis-design/` §7 (domain class diagram) |
| 20 | 4 Analysis - Wireframes, mockups, UI/UX guidelines | **Partial** | `04_Delivery/ui-ux/` has the guidelines and a screen inventory; no static wireframe images |
| 21 | 4/5 - Technology stack, deployment and component diagrams | Closed | `04_Delivery/architecture/` architecture and deployment documents |
| 22 | 5 - API documentation, testing and validation, deployment strategy | Closed | `04_Delivery/architecture/` API section and deployment strategy |
| 23 | 5 - Structured and commented source code | Closed | Repository root `src/`, `migrations/` |
| 24 | 5 - Coding standards and naming conventions | Closed | `04_Delivery/architecture/2026-12-06_SONBOL_CodingStandards_v1.0.md` |
| 25 | 5 - Repository, branching strategy, commit history, PR descriptions | **Partial** | `04_Delivery/architecture/2026-12-06_SONBOL_BranchingStrategy_v1.0.md`; 39 commits exist but no pull requests on record |
| 26 | 5 - CI/CD (if applicable) | Closed | Deployment strategy: Vercel deploys on push to `main`; no pipeline file (stated) |
| 27 | 5 - README (install, requirements, configuration, execution, API) | Closed | Repository root `README.md` |
| 28 | 5 - Executable files and deployment link | Closed | https://sonbol-self.vercel.app |
| 29 | 6 Testing - Test plan and test cases | Closed | `05_Testing/` test plan and test cases |
| 30 | 6 Testing - Automated testing | **Partial** | 12 automated tests pass at `5833c04`; only REQ-004 and REQ-005 fully verified; 4 more tests on an unpushed branch |
| 31 | 6 Testing - Bug reports | Closed | `05_Testing/2026-12-06_SONBOL_BugLog_v1.0.md` |
| 32 | 7 Reports - User manual | **Partial** | `06_Reports/` draft v0.1, not reviewed or tested with a user |
| 33 | 7 Reports - Technical documentation | Closed | `06_Reports/2026-12-06_SONBOL_TechnicalDocumentation_v1.0.md` |
| 34 | 7 Reports - Project presentation (PPT/PDF) | Closed | `06_Reports/2026-12-06_SONBOL_Presentation_v1.0.pdf` |
| 35 | 7 Reports - Video demonstration (optional) | **Open** | Team has a video; file or link not supplied |
| 36 | All - Upload all documents to GitHub | **Open** | Pack is ready; upload not done |

## What closing the remaining seven items takes

| Item | Who | What |
|---|---|---|
| 8 Grading criteria | Mostafa | Ask the organizer for the mark breakdown |
| 20 Wireframes | Abdulrahman | Export the ten screens listed in the UI/UX inventory as images |
| 25 Pull requests | Abdulrahman | Land this pack through a `docs/submission-pack` pull request |
| 30 Automated coverage | Abdulrahman and Dr. Taher | Push the traceability tests, then run the six manual cases |
| 32 User manual | Nada | Walk one user through it, then mark it v1.0 |
| 35 Video | Abdulrahman | Add the link to the repository README |
| 36 Upload | Abdulrahman | Copy the eight folders plus README and CREDITS into the repository root |
