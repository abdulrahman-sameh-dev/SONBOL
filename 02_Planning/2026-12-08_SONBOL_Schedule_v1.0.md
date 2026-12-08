# SONBOL - Schedule

| Field | Value |
|---|---|
| Document | Schedule, critical path and baseline |
| Version | v1.0 |
| Date | 8 December 2026 |
| Owner | Mostafa Abdelmawgoud (project manager) |
| Approval | Pending team sign-off |
| Built from | plan v2 section 6.1 (CPM and PERT network, forward and backward pass, the +5 working day stress test) and the workbook sheet *CPM & Schedule* |
| Companion files | `2026-12-08_SONBOL_WBS_v1.0.md` (work packages), `2026-12-08_SONBOL_Budget_v1.0.md` (monthly planned value), `figures/2026-12-08_SONBOL_Gantt_PhaseB_v1.0.png` (corrected Gantt) |

**How this file relates to the submitted plan.** The plan v2 of 5 December 2026 is the submitted version and is not replaced here. This file pulls one subject out of it into a standalone artifact, adds what a reviewer needs to see on its own, and is the authoritative version of that subject from today. Where this file and the submitted plan differ, this file governs and the difference is listed at the end.

## Calendar assumption, read this first

The pack gives no calendar start date for Phase B. It says only "Q1 2027, post-Gate 1 approval". Every date in this file derives from one labelled assumption:

> **Assumption CAL-1:** SG1 is approved by 31 December 2026 and the pilot starts on **Monday 4 January 2027**, working a five-day week.

If SG1 lands on a different date, shift every date here by the same number of working days and change nothing else: the day offsets from the submitted network are authoritative and do not change. Public holidays are not deducted from this calendar. Confirm the official holiday list at SG1 and add the affected working days.

## 1. Activity list with dates

Optimistic, most likely and pessimistic durations, the PERT expected duration (tE), the forward and backward pass and the float all come from the submitted network unchanged. Only the calendar columns are new.

| ID | Activity | WBS | Dependency | O / M / P (d) | tE | ES | EF | LS | LF | Float | Critical | Planned start | Planned finish |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | Charter, governance and RACI | 1.1.x | none | 3 / 5 / 7 | 5 | 0 | 5 | 0 | 5 | 0 | Yes | Mon 04 Jan 2027 | Fri 08 Jan 2027 |
| A2 | Zone confirmation and pricing test | 1.2.x | A1 (SS) | 8 / 10 / 12 | 10 | 0 | 10 | 5 | 15 | 5 | No | Mon 04 Jan 2027 | Fri 15 Jan 2027 |
| A3 | Laboratory qualification and SLA | 1.3.1 | A1 (FS) | 10 / 15 / 20 | 15 | 5 | 20 | 5 | 20 | 0 | Yes | Mon 11 Jan 2027 | Fri 29 Jan 2027 |
| A4 | Compost supplier qualification | 1.3.2 | A1 (FS) | 10 / 13 / 16 | 13 | 5 | 18 | 7 | 20 | 2 | No | Mon 11 Jan 2027 | Wed 27 Jan 2027 |
| A5 | Legal and regulatory clearance | 1.3.3 | A1 (FS) | 10 / 15 / 20 | 15 | 5 | 20 | 5 | 20 | 0 | Yes | Mon 11 Jan 2027 | Fri 29 Jan 2027 |
| A6 | SOPs and G1 to G6 checklists | 1.4.1 | A1 (FS) | 10 / 14 / 18 | 14 | 5 | 19 | 6 | 20 | 1 | No | Mon 11 Jan 2027 | Thu 28 Jan 2027 |
| A7 | Platform security and database | 1.4.2 | A2 (FS) | 10 / 14 / 18 | 14 | 10 | 24 | 16 | 30 | 6 | No | Mon 18 Jan 2027 | Thu 04 Feb 2027 |
| A8 | Sampling kits and internal dry run | 1.4.3 | A3, A4, A5, A6 (FS) | 8 / 10 / 12 | 10 | 20 | 30 | 20 | 30 | 0 | Yes | Mon 01 Feb 2027 | Fri 12 Feb 2027 |
| A9 | Controlled pilot execution, 8 to 10 farms | 1.5.x | A7, A8 (FS) | 20 / 25 / 30 | 25 | 30 | 55 | 30 | 55 | 0 | Yes | Mon 15 Feb 2027 | Fri 19 Mar 2027 |
| A10 | Final evaluation and Gate 3 verdict | 1.6.x | A9 (FS) | 4 / 5 / 6 | 5 | 55 | 60 | 55 | 60 | 0 | Yes | Mon 22 Mar 2027 | Fri 26 Mar 2027 |

Dependency types are as submitted: FS finish to start, SS start to start. No lag is used anywhere in the network, and that is deliberate: the two places the plan needs overlap (A1 to A2, and the recovery plan for A9 to A10) are handled as an SS relationship or as the documented recovery, not as hidden lag.

## 2. Critical path

A1, A3, A8, A9, A10, with zero total float: 5 + 15 + 10 + 25 + 5 = **60 working days**, ending Fri 26 March 2027 under CAL-1.

Float available: A2 has 5 days, A4 has 2, A6 has 1, A7 has 6. Every other activity is critical.

## 3. Milestones

| Milestone | Meaning | Working day | Date under CAL-1 |
|---|---|---|---|
| MS-1 | Charter signed and baselines approved | 5 | Fri 08 Jan 2027 |
| MS-2 | Two laboratories and two suppliers qualified, legal clearance archived | 20 | Fri 29 Jan 2027 |
| **SG1** | Readiness to start field execution, Gate 1 decision | 20 | **Fri 29 Jan 2027** |
| MS-3 | Dry run cleared with zero blocking defects | 30 | Fri 12 Feb 2027 |
| MS-4 | First farm enrolled and sampled | 31 | Mon 15 Feb 2027 |
| **SG2** | Mid-pilot checkpoint and EVM review | 40 | **Fri 26 Feb 2027** |
| MS-5 | Eighth farm complete through G6 | 55 | Fri 19 Mar 2027 |
| **SG3** | GO / REVISE / STOP on business viability | 60 | **Fri 26 Mar 2027** |

SG1, SG2 and SG3 sit at the end of weeks 4, 8 and 12 as the plan states. The plan's gates were never converted to a calendar; this is that conversion, under CAL-1.

## 4. Schedule stress test and recovery

Unchanged from the plan. A five-working-day delay on A3 pushes the finish from day 60 to day 65 because A3 and A9 are both critical. Two-step recovery: fast-track by splitting samples to the pre-qualified backup laboratory and overlapping A10 with the last three days of A9 G6 follow-ups, recovering 3 days at no cost; then crash by assigning Dr. Taher and Nada to parallel weekend field verification, recovering 2 days, bringing the finish back to day 60 without drawing on the EGP 25,000 contingency. If only one of the two steps is applied, the finish moves to day 62 or day 63 and SG3 moves with it.

## 5. Corrected Gantt

The submitted plan carries a figure captioned "12-Week Pilot Gantt Chart" whose dates run 14 September to 2 December 2026. Those are Phase A dates, the planning period that had already closed, not the pilot the network describes. The same figure labels its bars with WBS IDs that repeat (1.3 three times, 1.4 three times, 1.5 twice, 1.6 twice) and with names that do not exist in the WBS table. It is superseded.

The corrected Gantt is `figures/2026-12-08_SONBOL_Gantt_PhaseB_v1.0.png` (for pasting into the plan at its next revision) and the diagram below, which renders on GitHub. Bars use the WBS work packages, the critical path is separated, and the three stage gates are marked at their computed dates.

```mermaid
gantt
    title SONBOL Phase B controlled pilot, corrected Gantt under CAL-1 (start Monday 4 January 2027)
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Readiness, critical path
    A1 Charter, governance and RACI            :a1, 2027-01-04, 2027-01-08
    A3 Laboratory qualification and SLA        :a3, 2027-01-11, 2027-01-29
    A5 Legal and regulatory clearance          :a5, 2027-01-11, 2027-01-29
    A8 Sampling kits and internal dry run      :a8, 2027-02-01, 2027-02-12

    section Readiness, parallel
    A2 Zone confirmation and pricing test      :a2, 2027-01-04, 2027-01-15
    A4 Compost supplier qualification          :a4, 2027-01-11, 2027-01-27
    A6 SOPs and G1 to G6 checklists            :a6, 2027-01-11, 2027-01-28
    A7 Platform security and database          :a7, 2027-01-18, 2027-02-04

    section Pilot
    A9 Controlled pilot execution, 8-10 farms  :a9, 2027-02-15, 2027-03-19
    A10 Final evaluation and Gate 3 verdict    :a10, 2027-03-22, 2027-03-26

    section Stage gates
    SG1 readiness to start field execution     :milestone, sg1, 2027-01-29, 0d
    SG2 mid-pilot EVM review                   :milestone, sg2, 2027-02-26, 0d
    SG3 GO / REVISE / STOP                     :milestone, sg3, 2027-03-26, 0d
```

## 6. Baseline and tracking

The baseline is the planned start and finish above, taken at SG1 approval. Tracking is filled in during execution, monthly, in the status report. A slip is measured against the baseline finish, not against the previous month.

| ID | Baseline start | Baseline finish | Actual start | Actual finish | % complete | EV, EGP | Note |
|---|---|---|---|---|---|---|---|
| A1 | 04 Jan 2027 | 08 Jan 2027 | | | | | |
| A2 | 04 Jan 2027 | 15 Jan 2027 | | | | | |
| A3 | 11 Jan 2027 | 29 Jan 2027 | | | | | |
| A4 | 11 Jan 2027 | 27 Jan 2027 | | | | | |
| A5 | 11 Jan 2027 | 29 Jan 2027 | | | | | |
| A6 | 11 Jan 2027 | 28 Jan 2027 | | | | | |
| A7 | 18 Jan 2027 | 04 Feb 2027 | | | | | |
| A8 | 01 Feb 2027 | 12 Feb 2027 | | | | | |
| A9 | 15 Feb 2027 | 19 Mar 2027 | | | | | |
| A10 | 22 Mar 2027 | 26 Mar 2027 | | | | | |

Re-baselining, meaning a change to the baseline finish dates rather than to the forecast, requires a change request through the CCB. Forecast slippage inside the float does not.

## 7. Difference from the submitted plan

1. Calendar dates added under assumption CAL-1. The plan had working-day offsets only.
2. The Gantt figure replaced, with the reason in section 5.
3. Float for A2 stated as 5 days. The reading copy in `2026-12-06_SONBOL_ProjectPlan_v1.0.md` said 6, which contradicted the network table; the network governs and the reading copy has been corrected.
4. Dependency types stated explicitly and lag set to zero everywhere.
5. Durations for 1.3.2, 1.4.1 and 1.4.2 follow the PERT expected duration (13, 14, 14) rather than the rounded 15 days in the plan's dictionary table.
