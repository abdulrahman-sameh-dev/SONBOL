# SONBOL — Software Architecture

## Style

A single Next.js application (App Router) with server actions and route handlers, talking to a relational database over SQL. No separate API service, no message queue, no client-side state store. Chosen for a four-person team and a twelve-week pilot: one deployable, one language, one data store.

| Layer | Technology | Responsibility |
|---|---|---|
| Presentation | Next.js 15 App Router, React server and client components, plain CSS | Farmer pages, staff portal, status page, receipts |
| Application | Server actions and route handlers in TypeScript | Validation, gate enforcement, authorisation, exports |
| Domain rules | `src/lib/gates.ts`, `src/lib/cases.ts`, `src/lib/auth.ts` | Gate order, self-approval block, role checks |
| Data | Postgres via `postgres` driver; PGlite locally, Neon in production | Farms, plots, cases, gates, samples, reports, recommendations, orders, follow-ups, issues, users, audit |
| Platform | Vercel (hosting), GitHub (source), Neon (database) | Deployment, version control, managed Postgres |

## Component diagram

```mermaid
flowchart TB
  subgraph Browser
    FP["Farmer pages<br/>/ , /request , /s/[token] , /demo"]
    SP["Staff portal<br/>/login , /cases , /admin , /users , /kpi"]
  end

  subgraph Vercel["Vercel — Next.js application"]
    RSC["Server components and layouts"]
    ACT["Server actions<br/>src/app/actions.ts"]
    API["Route handlers<br/>/api/export/[kind] , /api/reports/[id]"]
    GATES["Gate engine<br/>src/lib/gates.ts"]
    AUTH["Auth and roles<br/>src/lib/auth.ts , session.ts"]
    KPI["KPI aggregation<br/>src/lib/kpi.ts"]
    CSV["CSV builder<br/>src/lib/csv.ts"]
  end

  subgraph Data
    PG[("Postgres<br/>Neon in production, PGlite locally")]
  end

  subgraph External
    LB["Accredited laboratory"]
    SUP["Compost supplier"]
  end

  FP --> RSC
  SP --> RSC
  RSC --> ACT
  RSC --> API
  ACT --> GATES
  ACT --> AUTH
  ACT --> PG
  API --> AUTH
  API --> CSV
  API --> PG
  KPI --> PG
  GATES --> PG
  AUTH --> PG
  LB -.->|"PDF report, uploaded by staff"| ACT
  SUP -.->|"batch spec and invoice, recorded manually"| ACT
```

## Deployment diagram

```mermaid
flowchart LR
  U["Farmer or staff<br/>phone or laptop"] -->|"HTTPS"| V["Vercel edge network<br/>Next.js app, region auto"]
  V -->|"TLS, pooled connection"| N[("Neon Postgres<br/>managed, free tier")]
  G["GitHub repository<br/>main branch"] -->|"push to main triggers build"| V
  DEV["Developer workstation<br/>npm run dev, PGlite"] -->|"git push"| G
  DEV --- L[(".pglite local database")]
```

## Data model summary

Twelve tables: `farms`, `plots`, `cases`, `case_gates`, `samples`, `lab_reports`, `recommendations`, `product_orders`, `follow_ups`, `issues`, `farm_requests`, `users`, plus an audit trail written on case and gate actions. Keys are surrogate integers except `case_gates` (composite on case and gate) and the tracking token on `cases`, which is a random string used in the public status URL. Full diagram: `../analysis-design/2026-12-06_SONBOL_ERDiagram_v1.0.md`. Physical schema: `migrations/001_init.sql` and `migrations/002_requests.sql` at the repository root.

## API documentation

The application exposes two route families. There is no public write API: all writes go through server actions from authenticated pages or the public intake form.

| Endpoint | Method | Access | Purpose |
|---|---|---|---|
| `/api/export/<kind>` | GET | admin, operations | CSV export. `kind` is one of `cases`, `samples`, `lab_reports`, `recommendations`, `orders`, `follow_ups`, `issues`, `audit` |
| `/api/reports/<id>` | GET | authenticated staff | Retrieves a stored laboratory report file |

Server actions (not REST): submit request, record sample, upload report, approve recommendation, record order, confirm delivery, close case, manage users. Each action checks the session, the role and the gate preconditions before writing.

Error behaviour: unauthorised requests return 401 or 403 by role; validation failures return the form with inline errors and write nothing.

## Architectural decisions and their reasons

| Decision | Reason | Trade-off accepted |
|---|---|---|
| No separate backend service | One deployable for a four-person team | Server actions are harder to reuse from a future mobile client |
| Gate rules in code, not in a checklist | The control must not depend on discipline (REQ-004, REQ-005) | Rule changes need a deploy, not a policy edit |
| Random tracking token instead of farmer accounts | Zero friction at intake (REQ-001) | No farmer self-service history; a lost link means calling the office |
| Payment and deposit outside the system | No payment integration within the pilot budget | Two manual checks; the system cannot prove payment |
| PDFs stored in Postgres | One data store, no object storage cost | 5 MB per file limit; must move to object storage if the pilot grows |
