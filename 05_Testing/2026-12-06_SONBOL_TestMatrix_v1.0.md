# Test matrix aligned to Project Management Plan v2 (RTM REQ-001..REQ-012)

Repo state: this branch on top of commit 5833c04 (28 Nov 2026).
Automated suite: `npm test`. Result on 5 Dec 2026: 16 tests, 16 pass, 0 fail (12 existing + 4 added in `tests/traceability.test.ts`).

"Plan v2 status" is what the v2 RTM says on 5 Dec 2026. "Evidence in repo" is what can be shown today.
Where they differ, the plan wording needs to change before the panel, or the evidence needs to be created.

| REQ | Requirement (v2) | Plan v2 status | Evidence in repo | Gap |
|---|---|---|---|---|
| REQ-001 | Bilingual no-app/no-login intake in 2 min or less | Passed (Prototype) | Automated: `requests.test.ts` (validation, rate limit, conversion). Form and language toggle exist in code. | No timing test with 5 users recorded. "Passed" is not supported until the team runs and logs it. |
| REQ-002 | Tracking code, WhatsApp share, QR PDF | Passed (Prototype) | Code: `/s/[token]`, `/s/[token]/receipt`, share buttons. No automated test. | Manual run needed: scan the QR and open the PDF. Record date and who. |
| REQ-003 | Role-based staff back-office | Passed (Prototype) | Automated: `REQ-003 role matrix` (gate permissions per role). Export route returns 401/403 by role in code. | Page and HTTP-level access are not tested. Manual run per role needed. |
| REQ-004 | G1-G6 enforced in sequence | Passed (Prototype) | Automated: `gates.test.ts` and `flow.test.ts` (full flow, no skipping, G3 hard gate, no order before G3, G5 blocked by critical issue, G6 rules). | Supported. |
| REQ-005 | Preparer cannot approve G3 | Passed (Prototype) | Automated: G3 hard gate test (independent approver) and `flow.test.ts` self-approval refusal. | Supported. Note: env flag `ALLOW_SELF_APPROVAL=true` disables it; it must be unset in production. |
| REQ-006 | Unique sample ID, chain of custody | Ready for Phase B | G1 requires sample code, identity and custody checks (tested). | Barcode audit is a Phase B activity. |
| REQ-007 | 2 labs and 2 suppliers with written quotes | Pending Gate 1 | Not a software item. | Needs the documents. |
| REQ-008 | Written legal confirmation | Pending Gate 1 | Not a software item. | Needs the document. |
| REQ-009 | Page load under 3 s on rural 3G | Verified (<2.1 s) | No measurement file or report in the repo. | Attach the DevTools throttling screenshot or remove the number. |
| REQ-010 | Longitudinal farm history | Passed (Prototype) | Automated: `REQ-010 farm history` (all cases of one farm retrievable). Data model supports it (see ER diagram). | The test checks the data query only, not a user-facing history page. Say "data model supports it". |
| REQ-011 | Tokenized privacy and backups | Designed / Phase B | Automated: `REQ-011` (128-bit random unique tokens, unknown token matches nothing). Consent captured at intake (tested). | No backup or restore drill in the repo. No retention or deletion job found. |
| REQ-012 | Geographic group ordering | Deferred (CR-003) | Not built. | Correct as written. |

## Other items checked against v2

- Audit trail: automated test added (`audit trail`): create and gate actions are recorded with the acting user. The admin export `audit` exists.
- G1 in v2 says "intake form + EGP 2,700 paid". The software does not record payment; G1 checks sample fields only. Payment is a manual step. Wording fix needed.
- G5 in v2 says "G3 and G4 passed + 75% deposit". The software checks G4 passed, no open critical issue, and order confirmed. The deposit is not recorded. Wording fix needed.
- Public status page: v2 says it shows "first name, crop and gate status". The page shows the owner name as stored and gate progress. It does not show crop. Wording fix needed.
- Gate names match v2 (Sample, Lab Report, Advice, Product, Order, Closure).

## Still missing for the Ministry guideline

Written test plan with cases and expected results per REQ, a bug log, and user acceptance evidence. This matrix is the starting point for the first; the team must run the manual rows and log date, person and result.
