# SONBOL - Risk Management Plan

| Field | Value |
|---|---|
| Document | Risk management plan: strategy, appetite, process, triggers and reserve mapping |
| Version | v1.0 |
| Date | 8 December 2026 |
| Owner | Mostafa Abdelmawgoud (project manager), risk owners as listed |
| Approval | Pending team sign-off |
| Built from | plan v2 section 7 (quantitative risk register, scoring criteria, RAID governance) and `2026-12-06_SONBOL_RiskRegister_v1.0.md` |
| Companion files | `2026-12-06_SONBOL_RiskRegister_v1.0.md` (the register itself, R01 to R07), `2026-12-08_SONBOL_Budget_v1.0.md` (the reserve), `2026-12-08_SONBOL_StakeholderAnalysis_v1.0.md` (who is affected) |

**How this file relates to the submitted plan.** The plan v2 of 5 December 2026 is the submitted version and is not replaced here. This file pulls one subject out of it into a standalone artifact, adds what a reviewer needs to see on its own, and is the authoritative version of that subject from today. Where this file and the submitted plan differ, this file governs and the difference is listed at the end.

## 1. What this file adds

The pack has a good risk register and no risk plan. The register says what the risks are; this file says how the team manages risk: appetite, structure, process, cadence, triggers and the link to the EGP 25,000 reserve. The register is not replaced and stays the single list of risks.

## 2. Risk appetite and tolerance

Appetite is what the team is willing to accept before acting; tolerance is the measurable line.

| Category | Appetite | Tolerance, the line that triggers escalation |
|---|---|---|
| Legal and regulatory | **Zero** | No supply activity of any kind before the written clearance memo is archived. Any licensing question open at SG1 stops the gate |
| Data privacy and security | **Zero** for a breach of farmer data | Any unauthorised access or token exposure: revoke within 2 hours, notify the sponsor the same day |
| Cost | **Low** | The EGP 25,000 reserve is the whole tolerance. A forecast EAC above 250,000 means stop and re-baseline |
| Schedule | **Moderate** | Five working days absorbed by the documented recovery plan without moving SG3. Beyond five days, SG3 moves and the sponsor is told before the date passes |
| Quality of advice | **Low** | Zero tolerance for a G3 advisory published without independent engineer approval |
| Commercial adoption | **High, this is what the pilot is for** | Eight paying farms is the target; below five the Gate 3 verdict is REVISE or STOP, and that is an acceptable outcome, not a failure of the project |

Residual risk with a score of 5 or more is accepted by the PM and the sponsor. A residual score of 15 or more escalates within 24 hours. Both thresholds come from the plan and are unchanged.

## 3. Risk breakdown structure

| RBS | Category | Risks in the register |
|---|---|---|
| 1 | Commercial and market | R01 Low farmer adoption |
| 2 | Financial | R02 Working-capital crunch |
| 3 | Operational and supply | R03 External laboratory delay |
| 4 | Legal and regulatory | R04 Regulatory non-compliance |
| 5 | Quality | R05 Compost specification defect |
| 6 | Technical | R06 Data privacy breach, R07 Incorrect G3 advice |
| 7 | Programme and people | none logged, see section 9 |

Categories 1 to 6 come from the plan's own risk labelling. Category 7 is added because a four-person team, a supervisor and an assessment deadline are real sources of risk and nothing in the register covers them.

## 4. Process

| Step | What happens | Output | Owner |
|---|---|---|---|
| Identify | Risks raised by any team member at the weekly meeting, from a stakeholder, from the issue log, or from a gate review | New row in the register, with an owner | Whoever raises it |
| Analyse | Probability and impact scored 1 to 5 on the scales in section 6; inherent score recorded before mitigation, residual after | Scored row, plus EMV | Risk owner |
| Plan response | Mitigation for the proactive part, contingency for the triggered part, a trigger, and an early warning indicator | Completed row | Risk owner |
| Implement | The mitigation actions are scheduled as work; where they are real work they appear in the WBS and the schedule | Work package or action tracker item | Action owner |
| Monitor | Weekly review of triggers and indicators; full re-score at SG1, SG2 and SG3 | Status report section | PM |
| Close | Risk closed when the window passes or the exposure is gone; recorded with the reason | Closed row, kept for the closure pack | PM |

The issue log and the change log stay separate: an issue is a risk that has happened, a change is a decision to alter the baseline. Both live in `07_Meetings_and_Logs/`.

## 5. Roles

- **Risk owner** names the person accountable for the exposure and its response, one per risk.
- **Action owner** does the mitigation work and may be someone else.
- **PM** runs the process, owns the reserve request and reports exposure.
- **Sponsor** approves acceptance of residual risk at 5 or above and every release of reserve.
- **CCB** approves any change that follows from a risk event.

## 6. Scoring scales and the money conversion

The scales are the plan's, unchanged. The money column is new: it converts the plan's impact anchors into a single value per level so expected monetary value can be computed. It is an assumption, stated here so a reviewer can check it.

| Score | Probability | Impact, time and money anchors from the plan | Impact value used for EMV, EGP |
|---|---|---|---|
| 1 | under 10 percent | Negligible, under 2 days, under 5,000 | 2,500 |
| 2 | 10 to 25 percent | Minor | 7,500 |
| 3 | 25 to 50 percent | Moderate, about 1 week, about 15,000 | 15,000 |
| 4 | 50 to 75 percent | Major, about 2 weeks, about 35,000 | 35,000 |
| 5 | above 75 percent | Critical, over 2 weeks, legal halt, over 50,000 | 50,000 |

For EMV, probability uses the midpoint of its band: 5, 17.5, 37.5, 62.5 and 85 percent. The impact value is the money figure in the last column. EMV equals probability times impact value.

## 7. Expected monetary value of the current register

| ID | Risk | Inh. P x I | Inh. score | Inh. EMV, EGP | Res. P x I | Res. score | Res. EMV, EGP |
|---|---|---|---|---|---|---|---|
| R01 | Low farmer adoption | 4 x 5 | 20 | 31,250 | 2 x 4 | 8 | 6,125 |
| R02 | Working-capital crunch | 4 x 5 | 20 | 31,250 | 2 x 3 | 6 | 2,625 |
| R03 | External laboratory delay | 4 x 4 | 16 | 21,875 | 2 x 3 | 6 | 2,625 |
| R04 | Regulatory non-compliance | 3 x 5 | 15 | 18,750 | 1 x 5 | 5 | 2,500 |
| R05 | Compost specification defect | 3 x 4 | 12 | 13,125 | 2 x 2 | 4 | 1,312 |
| R06 | Data privacy breach | 3 x 4 | 12 | 13,125 | 1 x 4 | 4 | 1,750 |
| R07 | Incorrect G3 advice | 2 x 5 | 10 | 8,750 | 1 x 5 | 5 | 2,500 |
| | **Total** | | | **138,125** | | | **19,437** |

Two readings of that table matter. First, mitigation reduces expected exposure from about 138,000 to about 19,400, which is the value of doing the mitigation work at all. Second, the EGP 25,000 contingency reserve covers the residual 19,437 at a ratio of 1.29, which is the first real argument in this pack for the size of that buffer.

## 8. Triggers and early warning indicators

| ID | Trigger or indicator | Threshold that fires it | Response when it fires |
|---|---|---|---|
| R01 | Conversion from visit to paid G1 | fewer than 2 of the first 4 farms pay | Stop onboarding, redirect to 3 demo plots, SG2 REVISE |
| R02 | Cash balance or purchase order discipline | cash below 150,000, or any purchase order raised before a deposit | Freeze non-deposit purchase orders, negotiate 15-day supplier credit |
| R03 | Laboratory turnaround | any result later than 5 working days, or an SLA breach | Re-route to the backup laboratory at day 5, overlap A10 |
| R04 | Regulatory correspondence | any licensing question open at SG1, or a new query after clearance | Immediate supply halt at G5 until resolved |
| R05 | G4 rejection rate | more than 1 batch in 10 rejected | Switch to the backup supplier, contractual replacement |
| R06 | Security events | any unauthorised access attempt, or a token exposed in a log | Revoke the token within 2 hours, restore from backup, notify the sponsor |
| R07 | G3 corrections | any advisory corrected after it was published | Corrected advisory plus a free follow-up visit, root-cause review |
| RBS 7 | Team capacity | any owner above 20 hours a week for two consecutive weeks, or two critical activities with one owner | Re-sequence inside float, or escalate to the sponsor at SG2 |

## 9. Known gaps in risk coverage

1. **R06 is mitigated on paper only.** The register's own note is right: weekly backups are listed as a mitigation, but no backup, restore drill or retention job exists in the code. Until it does, R06's residual score is optimistic and the mitigation should be read as planned, not implemented. This is the one risk where the plan overstates its controls.
2. **No opportunity risks are logged.** A pilot can also go better than planned, for example a laboratory offering free sample runs or a supplier offering terms. None is recorded.
3. **Seven risks is thin for a 12-week field pilot.** Programme and people risk is unrepresented (RBS 7), and so is weather and seasonality, which affects sampling and field visits in the pilot window.
4. **No historical data** supports the probability bands; they are the team's judgement. That is acceptable for a pilot if it is said out loud, which is why it is said here.

## 10. Reserve mapping and release

| Item | Value | Note |
|---|---|---|
| Contingency reserve | EGP 25,000 | Inside the 250,000 ceiling |
| Residual EMV of the register | EGP 19,437 | Section 7 |
| Cover ratio | 1.29 | Reserve divided by residual EMV |
| Release authority | CCB with the sponsor in writing | One release per event, tied to a risk ID |
| If exposure exceeds the reserve | Change request to the sponsor | Never spend past the ceiling |

## 11. Cadence and reporting

- **Weekly:** triggers and indicators reviewed at the weekly meeting; a one-line risk note in the status report.
- **At each stage gate:** every risk re-scored, the register re-issued with a new version number, exposure restated against the reserve.
- **On a trigger:** the risk owner informs the PM the same day; the PM decides whether to escalate.
- **Report format:** the top five risks by residual score, the triggers that fired since the last report, reserve drawn and remaining, and any change to appetite.

## 12. Difference from the submitted plan

The plan's section 7 gives the register, the scoring criteria and the acceptance and escalation thresholds. This file keeps all of that, adds the risk breakdown structure, the appetite table, the process and cadence, the triggers and early warning indicators, the money conversion and the reserve mapping. The register file is unchanged; three additions are recommended for it at its next revision: a trigger column, an EMV column, and a note that R06's backup mitigation is planned rather than implemented.
