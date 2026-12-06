# SONBOL — Technical Documentation

## System summary

A single Next.js (TypeScript) web application with a Postgres database. Farmers use public pages with no account; staff use a role-based portal. Six case gates are enforced in code, and the engineer who prepares a recommendation cannot approve it.

- Live: https://sonbol-self.vercel.app
- Source: https://github.com/abdulrahman-sameh-dev/SONBOL (commit `5833c04` at the time of writing)
- Architecture and diagrams: `../04_Delivery/architecture/2026-12-06_SONBOL_Architecture_v1.0.md`
- Schema: `migrations/001_init.sql`, `migrations/002_requests.sql`

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router), React, TypeScript strict |
| Styling | Plain CSS, no framework |
| Database | Postgres; PGlite locally, Neon in production |
| Hosting | Vercel, auto-deploy from `main` |
| Auth | Session cookie signed with `SESSION_SECRET`; passwords hashed in the database |
| Testing | Test files in `tests/`, run with `npm test` |

## Data model

Twelve tables: `farms`, `plots`, `cases`, `case_gates`, `samples`, `lab_reports`, `recommendations`, `product_orders`, `follow_ups`, `issues`, `farm_requests`, `users`, plus an audit record written on case and gate actions.

Key relationships: a farm has many plots and many cases; a case belongs to one farm and one plot; a case has many gate records, at most one sample, at most one laboratory report, at most one recommendation, at most one order and many follow-ups. `case_gates` is keyed by (case, gate) so a gate cannot be recorded twice. The public status URL uses a random token on `cases`, not a sequential id.

Full entity-relationship diagram: `../04_Delivery/analysis-design/2026-12-06_SONBOL_ERDiagram_v1.0.md`.

## Gates in code

`src/lib/gates.ts` holds the order and the preconditions. The rules: a gate cannot be recorded unless its predecessor is passed; G3 cannot be recorded by the user who prepared the recommendation; G5 cannot be recorded with an open critical issue; G6 cannot close with an open critical defect. Each rule has an automated test.

## Roles

| Role | Can do |
|---|---|
| admin | Users, roles, password resets, exports |
| operations | Cases, laboratory reports, orders, exports |
| field | Sample records, follow-ups, closure |
| engineer | Recommendation review and G3 approval (never their own) |

## Endpoints

| Endpoint | Method | Access | Purpose |
|---|---|---|---|
| `/api/export/<kind>` | GET | admin, operations | CSV export of cases, samples, lab_reports, recommendations, orders, follow_ups, issues, audit |
| `/api/reports/<id>` | GET | authenticated staff | Retrieve a stored laboratory report |

All other writes are server actions invoked from authenticated pages or the public intake form.

## Security

- Role checks on every server action and export route.
- Server-side validation of all input.
- Random tracking tokens for public status pages; no enumerable identifiers in public URLs.
- Personal data masked where not needed.
- Secrets in environment variables only.

## Known technical debt

| Item | Consequence |
|---|---|
| No backup or restore procedure | Data loss would be unrecoverable |
| No retention job | The 12-month deletion policy is unenforced |
| No CI test gate | A failing test does not block a deploy |
| Report files stored in the database | 5 MB per file, database size pressure |
| No page-level authorisation tests | Role rules proven at the action and export layer only |
| `ALLOW_SELF_APPROVAL` flag | Disables the central control if set; must stay `false` |

## Running and deploying

Local: `npm install`, `npm run db:seed`, `npm run dev`. Production: `../04_Delivery/architecture/2026-12-06_SONBOL_DeploymentStrategy_v1.0.md`.
