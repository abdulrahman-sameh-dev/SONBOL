# SONBOL - Requirements, User Stories and Use Cases

## Actors

| Actor | Description |
|---|---|
| Farm owner | Requests a soil analysis, receives the recommendation, optionally buys inputs |
| Field staff | Records the sample, dispatches it, follows up |
| Operations staff | Manages cases, orders and suppliers |
| Engineer | Reviews the laboratory report and approves the recommendation (G3) |
| Administrator | Manages users and roles |
| Laboratory (external) | Issues the soil report |
| Compost supplier (external) | Supplies the batch against a purchase order |

## Functional requirements

Status column is the honest position on 6 Dec 2026, not the aspiration. "Built" means the code exists; "verified" means an automated test covers the requirement end to end.

| ID | Requirement | Priority | Built | Verified |
|---|---|---|---|---|
| REQ-001 | Bilingual, no-app, no-login intake completing in 2 minutes or less | Must | Yes | Partially - validation, rate limiting and conversion are tested; no usability timing run |
| REQ-002 | Tracking code, WhatsApp share and QR PDF receipt | Must | Yes | Not tested - manual QR scan and PDF check required |
| REQ-003 | Role-based staff back office (admin, operations, field, engineer) | Must | Yes | Partially - role matrix and export authorisation tested; page-level access not tested |
| REQ-004 | G1–G6 sequence enforced in software, no gate can be skipped | Must | Yes | **Verified** - automated |
| REQ-005 | The engineer who prepared advice cannot approve it | Must | Yes | **Verified** - automated |
| REQ-006 | Unique sample ID and chain of custody | Must | Yes | Phase B - barcode audit is a field activity |
| REQ-007 | Two laboratories and two suppliers with written quotes | Must | n/a | Document, pending SG1 |
| REQ-008 | Written legal and regulatory confirmation | Must | n/a | Document, pending SG1 |
| REQ-009 | Page load under 3 seconds on rural 3G | Should | Yes | Not verified - no measurement file exists |
| REQ-010 | Longitudinal farm history | Should | Yes | Partially - the data query is tested; there is no user-facing history page |
| REQ-011 | Tokenised no-login privacy, and backups | Must | Partially | Partially - token randomness and consent tested; no backup, restore or retention job |
| REQ-012 | Geographic group ordering | Could | No | Deferred to Phase 2 (CR-003) |

## Non-functional requirements

| Area | Requirement | Status |
|---|---|---|
| Performance | Page load under 3 s on a throttled 3G profile | Claimed under 2.1 s; **no measurement recorded** - measure and attach the DevTools screenshot, or drop the number |
| Security | Role-based access; no farmer login; random tracking tokens | Role checks tested; tokens are 128-bit random |
| Privacy | Consent at intake; public page shows only the stored owner name and gate status | Consent tested; the page shows the owner name as stored and no crop |
| Reliability | Weekly backups and a restore drill | **Planned, not implemented** |
| Data retention | 12-month deletion | **Planned, not implemented** |
| Usability | Two-minute intake, English and Arabic with RTL | Arabic RTL switch exists; timing not measured |
| Accessibility | Keyboard reachable forms, readable contrast | Not assessed |

## User stories

| ID | Story | Requirement |
|---|---|---|
| US-01 | As a farm owner, I want to request a soil analysis from my phone in under two minutes, without installing anything, so that I can start without effort | REQ-001 |
| US-02 | As a farm owner, I want a tracking code and a link I can share on WhatsApp, so that I can check progress without calling anyone | REQ-002 |
| US-03 | As a farm owner, I want the recommendation to be approved by an engineer who is not the person who wrote it, so that I can trust it | REQ-005 |
| US-04 | As an engineer, I want the system to stop me approving my own recommendation, so that the control does not depend on my discipline | REQ-005 |
| US-05 | As operations staff, I want every case to move through G1–G6 in order, so that nothing is delivered before the previous step is accepted | REQ-004 |
| US-06 | As an administrator, I want to give each staff member only the access their role needs, so that farm data is not exposed | REQ-003 |
| US-07 | As a farm owner, I want a record of my soil and what was recommended, so that next season starts from evidence instead of memory | REQ-010 |
| US-08 | As the project manager, I want a case to be blocked when a critical issue is open, so that quality failures cannot be sold past | REQ-004 |

## Use cases

**UC-01 Submit a soil request.** Actor: farm owner. Precondition: none, no login. Flow: open the public form, enter name, phone, governorate, village or area, plot area, crop and irrigation, submit; the system validates, rate-limits, creates a farm and case, and returns a tracking code and link. Postcondition: case exists in state G1-pending. Exception: invalid phone or missing area → inline validation, nothing created.

**UC-02 Record the sample and dispatch it.** Actor: field staff. Precondition: case exists. Flow: enter sample code, collection date and depth, attach the sample photo, confirm custody; the system writes the G1 gate record. Postcondition: case in G2-pending.

**UC-03 Upload the laboratory report.** Actor: operations staff. Precondition: G1 passed. Flow: upload the laboratory PDF, enter the sample ID; the system checks the ID matches the case and records G2. Exception: ID mismatch → rejected, gate not passed.

**UC-04 Approve the recommendation.** Actor: engineer, not the preparer. Precondition: G2 passed, draft recommendation exists. Flow: review the report and the draft, sign off; the system blocks approval if the acting user prepared the draft, then records G3 and publishes the advice to the farmer status page.

**UC-05 Release the compost order.** Actor: operations staff. Precondition: G3 and G4 passed, no open critical issue, 75% deposit received (checked by a person). Flow: confirm the order; the system records G5 and allows the purchase order.

**UC-06 Close the case.** Actor: field staff. Precondition: delivery confirmed. Flow: record delivery and the satisfaction survey (≥ 4/5); the system closes the case into the farm history. Exception: open critical defect → closure blocked.

**UC-07 Check status.** Actor: farm owner with a tracking link. Flow: open `/s/<token>`; the system shows the stored owner name and gate progress. No login, no list of other cases.
