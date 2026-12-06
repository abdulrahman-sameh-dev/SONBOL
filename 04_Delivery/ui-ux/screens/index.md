# Screen evidence

Two sets, from two places. They are not interchangeable, so they are kept apart here.

## A. The live deployment

Captured on 6 December 2026 from https://sonbol-self.vercel.app, at a 1400 x 1800 viewport, full page. Nothing on these pages was typed in or staged: they are the pages as a visitor sees them.

| File | Screen | URL | What it shows |
|---|---|---|---|
| `01_landing-page.png` | Landing page | `/` | The offer in one screen: soil testing, an engineer-approved recommendation, follow-up, "Starting in West Minya", the five-step "How it works" block, and the two calls to action |
| `02_farmer-request-form.png` | Farmer request form | `/request` | Every field the farmer supplies: name, phone, governorate, village, plot area in feddan, crop, irrigation, concern, and the consent line |
| `03_sample-case-demo.png` | Sample case | `/demo` | The whole journey on fictional data: the request, the five progress steps the farmer follows, the lab-report table, the engineer-approved recommendation, the engineer's approval checklist, and the follow-up record. The page is marked DEMO and states that no real farm or lab result is shown |
| `04_staff-login.png` | Staff sign-in | `/login` | The entry point to the back office |

The back-office screens sit behind a staff account, so they are not in this set.

## B. The local development environment, with sample data

Captured on 6 December 2026 from the same commit (`9b45a35`) running locally with the embedded PGlite database, at a 1400 x 1800 viewport, full page. This is the application's own back office, not a mock-up: one sample case was created in it and walked through all six gates by the application's own rules.

Every value in these five images is sample data, created for this purpose:

- Farmer "Sample Farmer", village "Sample village", crop "Sample crop", 5 feddan, phone 0000000000.
- Staff accounts "Sample Admin", "Sample Ops", "Sample Engineer A" and "Sample Engineer B".
- Lab "Sample external lab", sample code S-0001, supplier "Sample supplier".

The independence rule was left on: Engineer A wrote and submitted the recommendation, and a second engineer account, Engineer B, approved it. Self-approval was not enabled.

| File | Screen | URL | What it shows |
|---|---|---|---|
| `05_case-list.png` | Case list | `/admin` | The board a staff member works from: cases by next stage, the self-submitted farmer requests, the case table, and the intake form |
| `06_case-detail-gates.png` | Case detail, all six gates | `/cases/1` | One case end to end: the gate strip across the top, then G1 sample record, G2 lab report, G3 recommendation, G4 and G5 product order, G6 follow-up, and the audit log at the bottom. Every gate is passed and the case is closed |
| `07_engineer-approval.png` | Engineer approval screen | `/cases/1` | The recommendation as the second engineer sees it before approving: status "submitted", all seven written sections, the "Approve recommendation" button, and the G3 block waiting on it. The audit log shows Engineer A submitted it |
| `08_kpi-and-exports.png` | KPI page and exports | `/kpi` | Gate counts, cycle times, approval rate, traceability completeness, issue and follow-up counts, and the CSV export list |
| `09_farmer-status-page.png` | Farmer status page | `/s/<token>` | What the farmer sees for that case: status chips and the approved recommendation. Before G3 the recommendation is not shown at all |

The CSV export is a download, not a page: each export link returns a file rather than something to screenshot, so the export controls appear in `08_kpi-and-exports.png` and the files themselves are not captured.

The screen inventory and the design guidelines are in `../2026-12-06_SONBOL_UIUXGuidelines_v1.0.md`.
