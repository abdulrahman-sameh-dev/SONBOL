# SONBOL — KPIs and Success Criteria

Two separate sets. Project acceptance measures whether the team delivered the pilot. Business viability measures whether the service deserves to scale. They are not interchangeable, and the pilot does not prove the second.

## Project acceptance (project management success)

| Criterion | Pass threshold |
|---|---|
| Scope | 100% of WBS deliverables accepted |
| Cost performance | CPI ≥ 0.90 |
| Schedule performance | SPI ≥ 0.90 |
| Governance | 100% of G3 approvals by an engineer who did not prepare the advice |
| Traceability | 100% of cases retrievable with a complete digital record |

## Business viability (product success, judged at Gate 3)

| Criterion | Pass threshold |
|---|---|
| Paying farms | ≥ 8 for a GO decision; 10 to recover the full EGP 250,000 ceiling |
| Unit margin | Verified contribution above 20% |
| Cash | Positive ending cash |
| Satisfaction | Farmer satisfaction ≥ 4/5 |
| Retention intent | Repeat-season intent ≥ 60% |

## Worked indicators at the Week 8 checkpoint

| Metric | Value | Interpretation |
|---|---|---|
| CPI | 0.923 | Cost efficiency below plan; corrective action required |
| SPI | 0.900 | Schedule performance exactly on the 0.90 threshold |
| EAC | EGP 270,833 | Forecast at completion, above the EGP 250,000 ceiling |
| VAC | −EGP 20,833 | Forecast overrun, not an approved budget |
| TCPI | 1.128 | Cost performance needed on remaining work to hold the ceiling |

Break-even: EGP 135,000 ÷ EGP 25,300 = 5.34, so **6 farms** cover field operations only; EGP 250,000 ÷ EGP 25,300 = 9.88, so **10 farms** recover the full ceiling.

## Where these are measured

- Platform KPI page at `/kpi` reports timestamps and counts only, with no targets. It does not yet compute CPI, SPI or margin.
- EVM is calculated in the plan and the Excel model, not by the application.

**Unconfirmed:** the plan does not state who updates each KPI and how often during Phase B. Assign an owner and a cadence before the pilot starts.
