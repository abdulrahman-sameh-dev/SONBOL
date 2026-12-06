# SONBOL - Closure and Lessons Learned

The pilot has not run, so this is the closure record for **Phase A** (planning and prototype, 14 September – 2 December 2026), not for the project.

## Phase A closure

| Closure item | Record |
|---|---|
| Deliverables accepted | Plan v2 in English and Arabic, financial model and tracker, working prototype with the six gates, defence presentation, this documentation pack |
| Outstanding items and limitations | Manual test evidence, pushed documentation, signed charter, video link, grading criteria, backup and retention implementation |
| Handover | The prototype and repository are handed to the team for Phase B; the documentation pack is the reference for the repository |
| Files and access | Repository https://github.com/abdulrahman-sameh-dev/SONBOL, deployed app https://sonbol-self.vercel.app, database on Neon |
| Budget and resources | No actual spend recorded against the EGP 250,000 ceiling in Phase A; the EVM figures at week 8 are planning estimates from a worked example, not measured spend |
| Lessons learned | Below |

## Lessons learned

**What to start**

- Writing the evidence before the claim. The requirement statuses and the market figures both travelled further than the evidence behind them, and cost time to correct.
- Recording a decision the moment it is made. Two decisions (the 5-to-8 farm rule and the speaking order) are still open because nobody wrote them down when they came up. The market figure was a third until the CAPMAS source settled it.

**What to stop**

- Presenting a planned control as an implemented one. Backups, retention and the two-hour token revocation read as working controls in the plan and are not in the code.
- Letting two documents hold different versions of the same number. The plan said 10.5M feddan and the deck 10.4M; a reader who compares them finds the gap. The pack now carries one sourced figure, 10.44M (CAPMAS 2023).

**What to continue**

- Enforcing a governance rule in code rather than in a checklist. The self-approval block is the strongest thing in the project because it cannot be argued with.
- Keeping the asset-light boundary. It is what makes a 250,000 pound pilot possible at all.

**Largest source of rework**

Documentation that described the intended system rather than the built one. Every correction after the fact cost more than writing it accurately the first time.

**What would change on a repeat**

A test plan and a documentation skeleton in week one, not week twelve. The structure was obvious in hindsight: eight folders and one test file per requirement would have absorbed everything as it was produced.

**Assumptions that needed validation**

- That farm owners would pay after receiving a result (untested; the gate design assumes the opposite and collects money first).
- That 3,000 feddan of pilot area is reachable within the budget (no source for the figure and no cost model per feddan).
- That the laboratory turnaround would stay within seven days (mitigated by a backup laboratory, not measured).
