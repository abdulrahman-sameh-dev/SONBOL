# SONBOL - Budget and Cost Baseline

| Field | Value |
|---|---|
| Document | Budget, cost baseline by work package, planned value and funding requirement |
| Version | v1.0 |
| Date | 8 December 2026 |
| Owner | Mostafa Abdelmawgoud (project manager, finance) |
| Approval | Pending team sign-off |
| Built from | plan v2 section 6.3 (cost baseline, scenarios, cash flow, sensitivity) and the workbook sheet *Financial & Cash Flow* |
| Companion files | `2026-12-08_SONBOL_WBS_v1.0.md` (crosswalk), `2026-12-08_SONBOL_Schedule_v1.0.md` (months and dates), `2026-12-08_SONBOL_RiskManagementPlan_v1.0.md` (reserve mapping) |

**How this file relates to the submitted plan.** The plan v2 of 5 December 2026 is the submitted version and is not replaced here. This file pulls one subject out of it into a standalone artifact, adds what a reviewer needs to see on its own, and is the authoritative version of that subject from today. Where this file and the submitted plan differ, this file governs and the difference is listed at the end.

## Two assumptions, read these first

> **Assumption CAL-1 (from the schedule):** SG1 is approved by 31 December 2026 and the pilot starts on Monday 4 January 2027. The four monthly periods below are January, February, March, and a closure buffer in April 2027. If SG1 moves, the month boundaries move with it and no total changes.

> **Assumption ALLOC-1 (the allocation):** the plan budgets by cost category, not by work package. The cost baseline below allocates the same four category totals down to the work packages, using the basis stated on each row. **No category total and no project total changes.** The allocation is a judgement call and needs the team's sign-off; it does not add or remove a single pound.

## 1. Cost baseline by work package

| WBS | Work package | Field operations | Seed tests and visits | Platform and kits | Total EGP | Allocation basis |
|---|---|---|---|---|---|---|
| 1.1.1 to 1.1.4 | Initiation and governance | 0 | 0 | 0 | 0 | Team time, no cash line in the plan |
| 1.2.1 | Zone confirmation | 0 | 2,000 | 0 | 2,000 | Seed tests: one field visit to fix the zone |
| 1.2.2 | Pricing test | 0 | 6,000 | 0 | 6,000 | Seed tests: 10 tests at EGP 600 travel and material each |
| 1.2.3 | Zone and price memo signed | 0 | 0 | 0 | 0 | Team time |
| 1.3.1 | Laboratory qualification | 0 | 6,000 | 0 | 6,000 | Seed tests: trial samples and courier for lab evaluation |
| 1.3.2 | Supplier qualification | 0 | 4,000 | 0 | 4,000 | Seed tests: specification lab tests for two suppliers |
| 1.3.3 | Legal and regulatory check | 0 | 0 | 0 | 0 | Team time plus advice in kind, no cash line in the plan |
| 1.4.1 | SOPs and gate checklists | 0 | 0 | 0 | 0 | Team time |
| 1.4.2 | Platform and security | 0 | 0 | 25,000 | 25,000 | Platform share of the platform and kits line |
| 1.4.3 | Kits and dry run | 0 | 4,000 | 15,000 | 19,000 | Kits 15,000; two simulated cases at EGP 2,000 each |
| 1.5.1 | Farm onboarding | 20,000 | 0 | 0 | 20,000 | Field operations, share of the 135,000 by package |
| 1.5.2 | G1 sampling and dispatch | 30,000 | 12,000 | 0 | 42,000 | Field operations 30,000; sampling and courier 12,000 |
| 1.5.3 | G2 report and G3 approval | 25,000 | 8,000 | 0 | 33,000 | Field operations 25,000; expert visits 8,000 |
| 1.5.4 | G4 clearance and G5 order | 30,000 | 0 | 0 | 30,000 | Field operations: batch inspection and supply coordination |
| 1.5.5 | G6 delivery and record | 30,000 | 8,000 | 0 | 38,000 | Field operations 30,000; follow-up visits 8,000 |
| 1.6.1 to 1.6.4 | Evaluation and Gate 3 | 0 | 0 | 0 | 0 | Team time |
| | **Budgeted work** | **135,000** | **50,000** | **40,000** | **225,000** | |
| | Contingency reserve, held at project level | | | | **25,000** | Inside the ceiling, released only by CCB and sponsor |
| | **Total, equal to the plan's BAC** | | | | **250,000** | |

Every category total matches the plan exactly: field operations 135,000 (54 percent), seed tests and visits 50,000 (20 percent), platform and sampling kits 40,000 (16 percent), contingency 25,000 (10 percent). Check the columns: 135,000 + 50,000 + 40,000 = 225,000, and 225,000 + 25,000 = 250,000.

## 2. Monthly planned value

Planned value is the value of work scheduled in each month, taken from the schedule. It deliberately **excludes** the EGP 25,000 contingency reserve, because reserve is not scheduled work: it enters the forecast only when the CCB releases it. Field operations burn evenly at EGP 33,750 a month for four months, exactly as the plan states; seed tests follow the case volume, three farms in February and five in March.

| Month | Window | Field operations | Seed tests and visits | Platform and kits | Monthly PV | Cumulative PV |
|---|---|---|---|---|---|---|
| M1 | 4 to 29 Jan 2027 | 33,750 | 18,000 (1.2.x, 1.3.1, 1.3.2) | 15,000 (1.4.2) | 66,750 | 66,750 |
| M2 | 1 to 26 Feb 2027 | 33,750 | 14,000 (1.4.3, 1.5.x) | 25,000 (1.4.2 balance, 1.4.3 kits) | 72,750 | 139,500 |
| M3 | 1 to 26 Mar 2027 | 33,750 | 18,000 (1.5.x) | 0 | 51,750 | 191,250 |
| M4 | 29 Mar to 30 Apr 2027, closure buffer | 33,750 | 0 | 0 | 33,750 | 225,000 |
| **Total** | | **135,000** | **50,000** | **40,000** | **225,000** | |

Planned value at SG2, end of week 8 on 26 February 2027, is **EGP 139,500**, or 62 percent of the 225,000 budgeted work. The plan's EVM worked example uses a week-8 PV of EGP 160,000 against a BAC of 250,000. The two are not the same measure and section 5 explains why; the worked example is a teaching calculation with round numbers and is not a statement about this baseline.

## 3. Reserve, funding requirement and release rules

| Item | EGP | Rule |
|---|---|---|
| Contingency reserve | 25,000 | Inside the 250,000 ceiling. Released by the CCB with the sponsor's written approval, one release per event, logged in the change log with the risk ID it answers |
| Management reserve | 0 | None. The team has no authority to spend above the ceiling |
| **Funding requirement** | **250,000** | Drawn as planned value plus any released reserve |

Reserve cover is measured against the risk register in `2026-12-08_SONBOL_RiskManagementPlan_v1.0.md`: residual expected monetary value of the seven logged risks is **EGP 19,437** against a reserve of 25,000, a cover ratio of **1.29**. If a risk lands that pushes residual exposure above the reserve, the answer is not to spend past the ceiling: it is a change request, and the sponsor decides.

## 4. Control thresholds

| Measure | Threshold | Action |
|---|---|---|
| CPI and SPI | 1.00 or above | Green, no action |
| CPI and SPI | 0.90 to 0.99 | Amber, root-cause review at the weekly meeting |
| CPI or SPI | below 0.90 | Red, mandatory corrective action and sponsor escalation within 24 hours |
| Variance on a single cost line | plus or minus 10,000 | Within the PM's delegated authority |
| Variance on a single cost line | above 10,000 | CCB decision; any use of reserve also needs the sponsor |
| Forecast EAC | above 250,000 | Stop and re-baseline through the CCB; do not continue spending |
| Direct cost per farm | above 67,400 by more than 5 percent | Re-quote before the next purchase order |

## 5. Reconciliation with the plan and the workbook

1. **Totals are unchanged.** Every figure a reviewer will check against the plan is identical: 250,000 ceiling, 135,000 field operations, 50,000 seed tests and visits, 40,000 platform and kits, 25,000 contingency.
2. **BAC includes the reserve.** The plan sets BAC at 250,000 with the contingency buffer inside it, which is the standard treatment for a contingency reserve. At the week-8 checkpoint the plan's CPI of 0.923 gives an EAC of 270,833 on that basis. If the reserve were treated as outside BAC, BAC would be 225,000 and EAC 243,750. This file keeps the plan's 250,000 and does not change the worked example.
3. **Planned value is not cash flow.** The workbook's *Financial & Cash Flow* sheet is a cash forecast: customer inflows at EGP 185,400 a month, direct variable outflows at 134,800, field operations at 33,750. The PV curve here is the value of scheduled work. Both are correct and they answer different questions; neither replaces the other.
4. **The direct variable cost per farm is not in the ceiling.** The EGP 67,400 per farm (30 tonnes of compost at 2,200, a 1,000 visit and a 400 lab test) is recovered from the farmer's 92,700, not spent from the 250,000. The ceiling funds fixed and setup cost plus field operations.
5. **Unit economics unchanged:** revenue 92,700 per 5-feddan farm, direct cost 67,400, contribution 25,300 at 27.3 percent. Operating break-even 5.34 farms, full-ceiling break-even 9.88 farms. The three scenarios, the monthly cash flow and the plus 15 percent compost sensitivity all stand as submitted in the workbook.

## 6. Gaps a reviewer will find

1. Every cost is a planning estimate. Supplier and laboratory quotes are pending, which is why the plan says "quotes pending" against the ceiling.
2. The cost of a laboratory delay is not modelled anywhere in the plan or the workbook. If asked, the honest answer is that it is not costed; the recovery plan absorbs the delay in time, not in money.
3. Contingency is held as a single project-level reserve, not allocated to individual risks. The risk management plan maps it against residual exposure, which is the closest the team can get without historical data.
4. There is no earned-value baseline by activity beyond the monthly PV in section 2. Activity-level EV will be recorded in the tracking table in the schedule file during execution.
