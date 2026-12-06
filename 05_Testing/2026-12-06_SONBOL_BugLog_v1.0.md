# SONBOL - Bug and Defect Log

Every entry below was found by reading the code, the plan and the deployed prototype on 5–6 Dec 2026. None of them is a crash: they are defects of claim, control or evidence, which matter more in a defence than a broken button.

Severity: **S1** a stated control does not exist; **S2** the documentation claims something the system does not do; **S3** an evidence gap; **S4** cosmetic or wording.

| ID | Severity | Found in | Defect | Effect | Status |
|---|---|---|---|---|---|
| BL-01 | S2 | Gate G1 | The plan says G1 entry is "intake form + EGP 2,700 paid"; the software records the form and sample fields only and has no payment field | A reader concludes payment is system-enforced; it is a manual check | Open - wording changed to "manual check" in the presentation; the plan needs the same wording |
| BL-02 | S2 | Gate G5 | The plan says G5 requires the 75% deposit; the software checks G3, G4 and open issues, not the deposit | Same as BL-01 | Open - same fix |
| BL-03 | S2 | Public status page | The plan says the page shows first name, crop and gate status; the page shows the stored owner name and gate progress, no crop | Minor mismatch that a careful panel member can find | Open - the presentation now says "stored owner name and gate status, no crop" |
| BL-04 | S3 | REQ-009 | The plan claims a page load "verified under 2.1 s" on rural 3G; no measurement, screenshot or report exists in the repository | An unverifiable performance claim | Open - measure and attach, or remove the number |
| BL-05 | S1 | REQ-011, risk R06 | Weekly backups, a restore drill and 12-month deletion are described as controls; no backup, restore or retention code exists | A stated control that is not implemented | Open - implement in Phase B or label all three "planned" |
| BL-06 | S1 | `ALLOW_SELF_APPROVAL` | An environment flag disables the self-approval block (REQ-005) | The project's central control can be switched off by configuration | Accepted with conditions - documented in `../CREDITS.md` as demo-only, default `false`, never enabled for the pilot |
| BL-07 | S2 | RTM statuses | The requirements matrix marked eight requirements "Passed (Prototype)" with no test or record behind them | Overclaiming; corrected in this pack to "built" versus "verified" | Fixed in documentation (this pack); the plan v2 wording still needs correcting |
| BL-08 | S3 | Traceability tests | Four automated tests (`traceability.test.ts`, 16/16 passing locally) exist only on a local branch and are not pushed to GitHub | The repository shows 12 tests, not 16 | Open - push after review |
| BL-09 | S4 | Presentation footers | Slide footers read "x of 14" after the closing slide made the deck 15 presented slides | Cosmetic inconsistency | Fixed in the 6 Dec deck (now "x of 15") |
| BL-10 | S4 | `AGENTS.md` | A tool-generated instruction file is committed at the repository root | Noise for a reader of the repository | Open - leave as is or move out of the root |

## How the log is used

Each open item is carried in `../07_Meetings_and_Logs/2026-12-06_SONBOL_IssueLog_v1.0.md` with an owner and a due date. A defect closes only when the evidence is in the repository, not when someone says it is fixed.
