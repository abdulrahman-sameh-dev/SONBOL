# SONBOL - Test Cases

Status values: **Pass (automated)** means an automated test covers it and passes. **Not run** means the case exists and nobody has executed it. **Blocked** means it cannot run yet.

| ID | Requirement | Case | Steps | Expected result | Status |
|---|---|---|---|---|---|
| TC-001 | REQ-001 | Intake validation | Submit the form with an invalid phone, then with a missing plot area, then valid data | Inline error for each invalid field, nothing created; valid data creates a farm and a case | Pass (automated, `requests.test.ts`) |
| TC-002 | REQ-001 | Intake rate limit | Submit repeatedly from the same client | Requests beyond the limit are refused with a clear message | Pass (automated) |
| TC-003 | REQ-001 | Two-minute usability | Five farm owners complete the form unaided on a phone, timed | All five complete in under two minutes | **Not run** |
| TC-004 | REQ-002 | Tracking link and share | After submitting, open the tracking link, copy the code, use the WhatsApp share button | Link opens the status page for that case only; code copies; share opens WhatsApp with the message prefilled | **Not run** |
| TC-005 | REQ-002 | QR and PDF receipt | Open the receipt page, scan the QR with a phone, save as PDF | QR opens the same tracking link; PDF contains the code, date and QR | **Not run** |
| TC-006 | REQ-003 | Role matrix | For each role (admin, operations, field, engineer), open a screen and an export endpoint outside its permission | Access refused with 401 or 403; permitted screens open | Pass (automated, role matrix and export authorisation) |
| TC-007 | REQ-003 | Page-level access | As a field user, request a staff page URL directly | Refused or redirected, no data shown | **Not run** |
| TC-008 | REQ-004 | Gate order | Attempt to record G2 before G1, G3 before G2, G5 before G3 | Every out-of-order attempt is refused and no gate row is written | Pass (automated, `gates.test.ts`, `flow.test.ts`) |
| TC-009 | REQ-004 | Full happy path | Walk one case from intake to closure | All six gates recorded in order, case closed | Pass (automated, `flow.test.ts`) |
| TC-010 | REQ-004 | Critical issue blocks order | Open a critical issue on a case, then attempt the order | Order refused until the issue is resolved | Pass (automated) |
| TC-011 | REQ-005 | Self-approval blocked | Sign in as the engineer who prepared the recommendation, attempt G3 approval | Refused, no G3 row written, advice not published | Pass (automated) |
| TC-012 | REQ-005 | Independent approval accepted | Sign in as a different engineer, approve | G3 recorded with the approver's identity, advice published | Pass (automated) |
| TC-013 | REQ-005 | Demo flag | Set `ALLOW_SELF_APPROVAL=true`, attempt self-approval | Approval succeeds - this proves the flag disables the control; the flag must never be set in production | Documented behaviour (not automated) |
| TC-014 | REQ-006 | Sample identity and custody | Record a sample with a code, date and depth, then attempt dispatch without the photo | Sample saved with G1 evidence; dispatch refused without the required evidence | Pass (automated for the fields); barcode audit **not run** |
| TC-015 | REQ-009 | 3G page load | Load the status page under a throttled 3G profile in browser dev tools, record the load time | Under 3 seconds | **Not run** - no measurement file exists |
| TC-016 | REQ-010 | Farm history query | Create three cases for one farm, retrieve the history | All three cases returned for that farm and no others | Pass (automated, data query only; no user-facing history page exists) |
| TC-017 | REQ-011 | Token behaviour | Request an unknown token, then request a valid one twice | Unknown token matches nothing; valid token returns only its own case | Pass (automated) |
| TC-018 | REQ-011 | Backup and restore | Take a backup, delete a record, restore | Record restored, no data loss | **Blocked** - no backup or restore procedure exists |
| TC-019 | REQ-011 | Retention deletion | Age a case past 12 months, run the deletion policy | Case data removed as specified | **Blocked** - no deletion job exists |
| TC-020 | All | Audit trail | Create and gate a case, then export the audit CSV | Every action recorded with the acting user and time | Pass (automated) |
| TC-021 | All | User acceptance | A pilot farm owner submits a request and reads the status page unaided | Completes without help; can explain the gate status | **Not run** |

## Summary

| Status | Count |
|---|---|
| Pass (automated) | 12 |
| Not run (manual) | 6 |
| Blocked | 2 |
| Documented behaviour only | 1 |
