# SONBOL - WBS Dictionary

| Field | Value |
|---|---|
| Document | WBS dictionary |
| Version | v1.0 |
| Date | 8 December 2026 |
| Owner | Mostafa Abdelmawgoud (project manager), entries owned as listed |
| Approval | Pending team sign-off |
| Built from | plan v2 section 4.2 (scope boundaries, acceptance criteria, durations, dependencies, owners) and section 6.1 (CPM durations) |
| Companion files | `2026-12-08_SONBOL_WBS_v1.0.md` (hierarchy and crosswalk), `2026-12-08_SONBOL_Schedule_v1.0.md` (calendar dates), `2026-12-08_SONBOL_Budget_v1.0.md` (cost allocation basis) |

**How this file relates to the submitted plan.** The plan v2 of 5 December 2026 is the submitted version and is not replaced here. This file pulls one subject out of it into a standalone artifact, adds what a reviewer needs to see on its own, and is the authoritative version of that subject from today. Where this file and the submitted plan differ, this file governs and the difference is listed at the end.

## How to read an entry

One entry per lowest-level work package in the WBS, twenty-two in total. Duration is in working days and is the PERT expected duration from the network in the schedule, so the dictionary and the schedule now agree. Cost is the allocation described in the budget file; it is derived from the plan's category totals and does not change any total. An assumption recorded here is a statement the team has not yet verified, and it belongs in the Gate 1 evidence pack.

## Entries

| WBS | Work description | Deliverables | Acceptance criteria | Owner | Resource | Dur. | Depends on | Cost EGP | Assumption |
|---|---|---|---|---|---|---|---|---|---|
| 1.1.1 | Draft the charter, circulate for comment, collect four team signatures and the supervisor's | Signed charter | Four signatures and the supervisor, dated | Mostafa | PM time | 1 d | none | 0 | The supervisor will sign without a meeting |
| 1.1.2 | Publish roles, RACI and the decision authority matrix | Issued RACI | Exactly one accountable owner per work package | Mostafa | PM time | 1 d | 1.1.1 | 0 | The role labels in the plan are the agreed ones; one earlier review document conflicts and that is a drafting error |
| 1.1.3 | Set up the CCB, the change request route and the impact-analysis template | CCB terms and template | Template applied to one worked example | Mostafa | PM plus CCB members | 2 d | 1.1.2 | 0 | Change requests will be few in a 12-week pilot |
| 1.1.4 | Approve and version the scope, schedule and cost baselines | Baseline record, v1.0 | All three baselines approved on the same date | Mostafa | PM plus sponsor | 1 d | 1.1.3 | 0 | none |
| 1.2.1 | Confirm the pilot geography on paper, with the areas named and the boundaries drawn | Zone confirmation memo | Memo names the Qattara Depression and El-Wahat Road corridor and excludes West Minya | Dr. Taher | Technical lead plus field visit | 4 d | 1.1.1 (SS) | 2,000 | The interview locations map to the zone the memo describes |
| 1.2.2 | Run at least 10 price tests at the EGP 92,700 farm price and the EGP 2,700 entry pack | Price test log | 10 tests logged with date, farm and reaction | Dr. Taher | Technical lead plus field travel | 4 d | 1.2.1 | 6,000 | Interest shown in the 15 interviews converts at the tested price |
| 1.2.3 | Combine the zone and price results into one signed page | Signed zone and price memo | Signed by Dr. Taher and the PM | Dr. Taher | none | 2 d | 1.2.2 | 0 | none |
| 1.3.1 | Build a long list of at least three accredited laboratories, score them, obtain two written quotes with a 7-day SLA and designate a backup | Two quotes, scorecard, backup lab named | Two written quotes on file, SLA at or under 7 days, backup named in writing | Dr. Taher | Technical lead plus admin | 15 d | 1.1.1 (FS) | 6,000 | At least three accredited labs serve the zone |
| 1.3.2 | Long list at least three compost suppliers, obtain lab-tested specifications, two written quotes and a 90-day price lock, designate a backup | Two quotes, specification sheets, price lock, backup supplier | Two quotes with tested specification, price locked for 90 days, backup named | Nada | Operations lead plus admin | 13 d | 1.1.1 (FS) | 4,000 | Suppliers will hold a price for 90 days in writing |
| 1.3.3 | Establish the trading and licensing pathway for organic inputs and the data-protection position, and archive the answer | Written clearance memo | Memo archived before any supply activity; names the authority contacted and the date | Mostafa | PM time plus external advice | 15 d | 1.1.1 (FS) | 0 | No licence is required to broker inputs; this is exactly what the memo has to establish |
| 1.4.1 | Write the SOP manual for sampling, chain of custody and follow-up, and the G1 to G6 checklists and rejection rules | SOP manual, gate checklists | Manual signed by the PM; every gate has entry, exit and rejection criteria | Dr. Taher | Technical lead plus operations | 14 d | 1.1.1 (FS) | 0 | The gate definitions in plan section 8.2 are already final |
| 1.4.2 | Configure the platform so the gates cannot be bypassed, enforce RBAC and block self-approval, harden tokens and PII handling, and run the negative and 3G tests | Configured platform, test results | Every negative test passes, page loads under 3 seconds on throttled 3G | Abdulrahman | Developer time | 14 d | 1.2.1 (FS) | 25,000 | The prototype's gate logic carries into the pilot configuration without a rewrite |
| 1.4.3 | Procure the sampling kits and run two simulated cases end to end, then log and clear the defects | Kits, two dry-run case files, defect log | Zero blocking defects open at the end of the dry run | Abdulrahman | Developer plus operations | 10 d | 1.3.1, 1.3.2, 1.3.3, 1.4.1 (FS) | 19,000 | Kits can be sourced inside the lead time |
| 1.5.1 | Enrol 8 to 10 farms with consent recorded and the entry fee collected | Enrolment record per farm | 8 farms enrolled, consent and payment recorded for each | Nada | Operations plus field engineer | 5 d | 1.4.3 (FS) | 20,000 | Eight farms can be enrolled inside one week of the dry run |
| 1.5.2 | Take samples, log and barcode them, dispatch to the laboratory, keep the chain of custody intact | Sample records and dispatch log | Every sample has a unique ID, a barcode and a dispatch record | Dr. Taher | Field engineer plus courier | 5 d | 1.5.1 | 42,000 | Laboratory turnaround holds inside the SLA |
| 1.5.3 | Link the laboratory report to the case and obtain G3 approval from an engineer who did not prepare the advice | G3 signed advisory per case | Every case has an independent G3 signature; no self-approval | Dr. Taher | Independent engineer | 5 d | 1.5.2 | 33,000 | An independent engineer is available within the turnaround window |
| 1.5.4 | Inspect the batch at G4, collect the 75 percent deposit and release the supplier purchase order at G5 | G4 inspection record, deposit receipt, purchase order | No purchase order without a deposit; no batch released without G4 clearance | Nada | Operations plus finance | 5 d | 1.5.3 | 30,000 | The deposit clears before the supplier invoice falls due |
| 1.5.5 | Deliver, record the delivery receipt, run the follow-up survey and save the farm history | Delivery receipts, survey results, farm record | Every farm has a completed record and a survey score | Nada | Field engineer plus operations | 5 d | 1.5.4 | 38,000 | Farmers answer the follow-up survey |
| 1.6.1 | Reconcile planned against actual cost and schedule, compute CPI, SPI, EAC and variances | EVM reconciliation report | Figures reconcile to the ledger and the schedule | Mostafa | PM time | 2 d | 1.5.5 (FS) | 0 | Actual cost data is recorded well enough to reconcile |
| 1.6.2 | Evaluate the eight KPIs against the thresholds in the charter and the dual success criteria | KPI evaluation | Every KPI has a result and a verdict against its threshold | Mostafa | PM time | 1 d | 1.6.1 | 0 | none |
| 1.6.3 | Write the closure pack and the lessons learned page | Closure pack, lessons learned | Both accepted by the team | Mostafa | all four members | 1 d | 1.6.2 | 0 | none |
| 1.6.4 | Write the Gate 3 report and record the GO, REVISE or STOP verdict | Signed Gate 3 report | Signed by the PM and the sponsor | Mostafa | PM plus sponsor | 1 d | 1.6.3 | 0 | none |
| | | | | | **Critical path** | **60 d** | | **225,000** | plus 25,000 contingency reserve, total 250,000 |

The duration column adds to 126 working days because packages run in parallel. The critical path is 60 working days (A1 5, A3 15, A8 10, A9 25, A10 5), and that is the figure that sets the finish date. The cost column adds to 225,000 of budgeted work; the 25,000 contingency reserve sits outside the packages and is not allocated to any of them.

## Assumptions the team must confirm

1. **1.1.2** - the plan's role labels are the agreed ones. The RACI file records an earlier review document assigning Abdulrahman a different role and calls it a drafting error, unconfirmed in writing.
2. **1.2.1 and 1.2.2** - the interview locations sit inside the zone the memo will describe, and interest converts at the tested price. Neither is proven; both are tested in these packages.
3. **1.3.1 and 1.3.2** - three accredited laboratories and three compost suppliers serve the zone, and a supplier will lock a price for 90 days in writing. Both are unverified until the quotes exist.
4. **1.3.3** - no licence is required to broker inputs. This is the one assumption that can stop the project at SG1 if it is wrong, which is why the clearance memo is a Gate 1 condition.
5. **1.4.2** - the prototype's gate logic carries into the pilot configuration. The prototype does enforce G1 to G6, but only two requirements are verified by automated tests (REQ-004 and REQ-005), so the rest of this package carries more risk than its duration suggests.
6. **1.4.3 and 1.5.x** - kit lead time, laboratory turnaround and the availability of an independent engineer all hold inside their windows. Each has a named backup in the risk register.

## Difference from the submitted plan

The plan's dictionary table carries ten packages with scope boundaries, acceptance criteria, duration, dependencies and owner. This file keeps every entry and adds the work description, the resource, the cost, the assumption, and the sixteen work packages the plan left at phase level. Three durations changed to match the network, which is the correction requested: 1.3.2 from 15 d to 13 d, 1.4.1 from 15 d to 14 d, 1.4.2 from 15 d to 14 d. The PERT expected duration in the schedule is authoritative, and the plan's rounded 15 d for those three packages was the inconsistent figure.
