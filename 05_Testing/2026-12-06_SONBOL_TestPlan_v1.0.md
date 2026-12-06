# SONBOL - Test Plan

## Purpose and scope

Verify that the prototype enforces the six case gates, protects the independent-approval control, and behaves correctly for each role, so that the pilot can start with software whose behaviour is known. In scope: the web application at commit `5833c04` plus the documentation branch. Out of scope: field sampling quality, laboratory accuracy, supplier quality, payment processing (all manual in the pilot).

## Approach

| Level | What | How |
|---|---|---|
| Automated unit and integration | Gate rules, case flow, role matrix, request validation, audit trail, token behaviour | `npm test` (test files in `tests/`) |
| Manual functional | Usability timing, QR scan and PDF receipt, per-role page access, 3G page load | Executed by a team member other than the developer, result logged with date and name |
| User acceptance | A farm owner completes a request and reads the status page without help | Two pilot users, observed, notes recorded |

The manual and acceptance levels are the gap: they have not been run.

## Environments

| Environment | Use |
|---|---|
| Local (Node 20.9+, PGlite) | Automated suite |
| Production (Vercel + Neon) | Manual functional and acceptance checks against https://sonbol-self.vercel.app |

## Test data

The seed script creates a demonstration case with fictional data (`/demo`). No real farm data is used in testing.

## Entry and exit criteria

Entry: the build runs locally, the seed completes, and the automated suite passes. Exit: every Must requirement has either a passing automated test or a logged manual result; no open critical bug; the test matrix is updated.

**Current position against the exit criteria:** the automated suite passes, but Must requirements REQ-001, REQ-002, REQ-003, REQ-006 and REQ-011 do not yet have a logged manual result, so the exit criteria are not met.

## Roles

| Activity | Owner |
|---|---|
| Writing and running automated tests | Abdulrahman Sameh (developer) |
| Running manual test cases and logging results | Dr. Taher Kadah (must not be the developer) |
| User acceptance observation | Nada Emadeldin |
| Sign-off | Mostafa Abdelmawgoud |
