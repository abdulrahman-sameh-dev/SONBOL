# SONBOL - Case Gates G1 to G6

Six gates govern every farm case. They are the project's quality control: each gate has an entry criterion, a named check owner, system evidence, a rejection rule and an exit state. G3 is the hard control - the engineer who prepared the advice cannot approve it.

| Gate | Entry criteria | Check owner / approver | System evidence | Rejection criteria | Exit criteria |
|---|---|---|---|---|---|
| G1 Sample | Intake form completed; EGP 2,700 analysis and visit fee paid | Field / Nada | Barcoded sample form and photo | Unlabelled bag, damaged seal | Sample logged and dispatched |
| G2 Lab report | Laboratory certificate received | Laboratory / Dr. Taher | Uploaded PDF with sample ID match | Sample ID mismatch, missing unit | Report linked to the case |
| G3 Advice | G2 passed and a draft recommendation written | Independent engineer | Timestamped G3 digital sign-off | Preparer attempts to self-approve | Advice published to the farmer |
| G4 Product | Farmer requests supply | Operations / Nada | Supplier batch specification and inspection | Foreign matter, unverified source | Batch cleared for dispatch |
| G5 Order | G3 and G4 passed; 75% deposit received | Operations / Mostafa | Deposit receipt and signed purchase order | Missing deposit, G3 or G4 failed | Supplier purchase order released |
| G6 Closure | Compost delivered and follow-up done | Field / Nada | Delivery receipt and survey ≥ 4/5 | Open critical defect or complaint | Case saved to the farm history |

## What the software actually enforces, and what a person checks

| Gate | Enforced in software | Manual |
|---|---|---|
| G1 | Sample fields, identity and custody checks | Payment of the EGP 2,700 fee |
| G2 | Report upload, sample ID match | Laboratory signature and certificate validity |
| G3 | Hard block on self-approval; gate order | Engineer's professional judgement |
| G4 | Batch recorded against the case | Physical inspection of the batch |
| G5 | G3 and G4 must be passed; no open critical issue | The 75% deposit receipt |
| G6 | Closure rules | Delivery confirmation and the satisfaction survey |

Stating this split plainly is stronger than claiming the software does everything. The two manual checks are deliberate: money changes hands outside the system in the pilot.
