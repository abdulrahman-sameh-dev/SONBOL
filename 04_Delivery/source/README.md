# Source code

The application source code is not duplicated in this documentation pack. It lives at the repository root, unchanged, and this folder explains where each part is.

| Path (repository root) | Contents |
|---|---|
| `src/app/` | Routes and pages: public pages (`page.tsx`, `request/`, `s/`), staff portal (`login/`, `cases/`, `admin/`, `users/`, `kpi/`), API route handlers (`api/`) |
| `src/lib/` | Domain logic: `gates.ts` (gate order and the self-approval block), `cases.ts`, `auth.ts`, `session.ts`, `users.ts`, `requests.ts`, `kpi.ts`, `csv.ts`, `db.ts` |
| `migrations/` | `001_init.sql`, `002_requests.sql` - the physical schema, and the source of truth for the ER diagram |
| `tests/` | `gates.test.ts`, `flow.test.ts`, `admin.test.ts`, `requests.test.ts` (12 tests at commit `5833c04`), plus `traceability.test.ts` on the documentation branch (4 more) |
| `scripts/` | `migrate.ts`, `seed.ts`, `diagnose.mjs` |
| `public/` | Logo, mark, two public-domain photographs (credits in `../../../CREDITS.md`) |

Standards the code follows are written in `../architecture/2026-12-06_SONBOL_CodingStandards_v1.0.md`. Version control practice is in `../architecture/2026-12-06_SONBOL_BranchingStrategy_v1.0.md`.

## Application README

`2026-11-28_SONBOL_ApplicationREADME_v1.0.md` is a copy of the repository's own `README.md` (commit `5833c04`), kept here so the root README of this pack can be the submission index.
