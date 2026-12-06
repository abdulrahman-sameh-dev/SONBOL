# SONBOL - Risk Register

Scoring: probability × impact, each 1–5. Inherent score is before mitigation, residual is after. Scores are planning estimates, not measurements.

| ID | Category and risk | Inherent | Mitigation (proactive) | Contingency (if triggered) | Residual | Owner |
|---|---|---|---|---|---|---|
| R01 | Commercial: low farmer adoption | 20 (4×5) | Pre-SG1 pricing test; decoupled EGP 2,700 entry pack | Redirect budget to 3 demo plots; trigger SG2 REVISE | 8 (2×4) | Nada / week 4 |
| R02 | Financial: working-capital crunch | 20 (4×5) | Enforce the 75% G5 deposit before any supplier PO; weekly cash log | Freeze non-deposit POs; negotiate 15-day supplier credit | 6 (2×3) | Mostafa / week 4 |
| R03 | Operational: external laboratory delay | 16 (4×4) | Qualify a backup laboratory; binding 7-day SLA clause | Re-route samples to the backup at day 5; overlap activity A10 | 6 (2×3) | Dr. Taher / week 4 |
| R04 | Legal: regulatory non-compliance | 15 (3×5) | Written legal clearance before SG1; audit vendor licences | Immediate supply halt: suspend G5 orders until resolved | 5 (1×5) | Mostafa / week 4 |
| R05 | Quality: compost specification defect | 12 (3×4) | Mandatory G4 specification and source audit; qualify two suppliers | Reject the batch at G4; contractual replacement from the backup | 4 (2×2) | Nada / week 4 |
| R06 | Technical: data privacy breach | 12 (3×4) | RBAC, random tokens, masked personal data, HTTPS, weekly backups | Revoke the compromised token within 2 hours; restore backup; notify | 4 (1×4) | Abdulrahman / week 5 |
| R07 | Technical: incorrect G3 advice | 10 (2×5) | Software-enforced independent G3 engineer approval | Issue a corrected advisory and a free follow-up visit | 5 (1×5) | Dr. Taher / week 4 |

Residual risk with a score ≥ 5 is accepted by the PM and the sponsor; a score ≥ 15 escalates within 24 hours.

**Honest note on R06:** the mitigation lists weekly backups, but no backup, restore drill or retention job exists in the code. The mitigation is planned, not implemented. Either implement it in Phase B or reword the mitigation as planned.
