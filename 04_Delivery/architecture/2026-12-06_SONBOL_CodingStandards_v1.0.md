# SONBOL — Coding Standards and Naming Conventions

The code is TypeScript throughout, formatted with Prettier and linted with ESLint using the Next.js configuration.

## Language and types

- TypeScript strict mode; no `any` in new code unless the value genuinely crosses an untyped boundary, and then it is narrowed immediately.
- Prefer `type` for object shapes and unions; interfaces only where extension is expected.
- All database access goes through `src/lib/*` helpers. Pages and components do not build SQL.

## Naming

| Kind | Convention | Example |
|---|---|---|
| Files and folders | `kebab-case` for routes, `PascalCase.tsx` for components | `src/app/request/page.tsx`, `src/app/Brand.tsx` |
| Variables and functions | `camelCase` | `recordSample`, `caseId` |
| Types and components | `PascalCase` | `CaseSummary`, `ShareButtons` |
| Database tables | `snake_case`, plural | `case_gates`, `lab_reports` |
| Environment variables | `SCREAMING_SNAKE_CASE` | `DATABASE_URL`, `SESSION_SECRET` |
| Gates | `G1` … `G6` everywhere, never "gate 1" or "step 1" | `case_gates.gate = 'G3'` |

## Structure

- Route files only orchestrate: validate input, call a library function, return a result. Business rules live in `src/lib/`.
- Gate rules live in one module (`src/lib/gates.ts`). No page decides on its own whether a gate may pass.
- Components are server components unless they need interaction; client components are marked explicitly and kept small.

## Security and error handling

- Every server action checks the session and the role before writing.
- Inputs are validated on the server, not only in the browser.
- Database errors are caught and returned as a user-facing message with no SQL or stack trace.
- Secrets come from environment variables only; nothing is hard-coded. `.env` is git-ignored; `.env.example` documents the variables with empty or safe values.
- No personal data in logs.

## Comments

Comments explain why, not what. Every non-obvious control (self-approval block, gate ordering, rate limiting) carries a comment naming the requirement it implements, for example `// REQ-005: the preparer cannot approve`.

## Testing conventions

- Test files live in `tests/` and are named `<area>.test.ts` (`gates.test.ts`, `flow.test.ts`, `admin.test.ts`, `requests.test.ts`, `traceability.test.ts`).
- A test that proves a requirement cites the requirement ID in its name.
