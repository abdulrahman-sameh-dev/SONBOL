# SONBOL - Deployment Strategy

## Environments

| Environment | Where | Database | Purpose |
|---|---|---|---|
| Local | Developer machine | Embedded Postgres (PGlite, `.pglite` folder) | Development and automated tests |
| Production | Vercel (Hobby tier) | Neon or Supabase Postgres | The live prototype at https://sonbol-self.vercel.app |

## CI/CD

Continuous integration and deployment are provided by the platform, not by a pipeline file: **a push to `main` triggers a Vercel build and deploy automatically**. There is no GitHub Actions workflow in the repository, and no separate test gate before deploy - tests are run locally with `npm test`. Adding a workflow that runs `npm test` on every pull request is a one-file change and is the recommended next step (not yet done).

Note from the deployment notes: the Vercel Hobby tier rejects commits that are not authored by the account owner, so all commits to `main` must come from the owner's GitHub identity.

## Deployment steps

1. Import the repository into Vercel (Hobby plan).
2. Add a Postgres database: Neon through the Vercel marketplace, or Supabase. Both have free plans.
3. Set the environment variables: `DATABASE_URL`, `SESSION_SECRET` (a long random string), and optionally `ALLOW_SELF_APPROVAL` (**leave it unset or `false`** - see `../../../CREDITS.md`).
4. Create the tables and the first administrator once, from a local shell:
   `DATABASE_URL=... npm run db:migrate` then `DATABASE_URL=... ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed`.
5. Verify: open the public form, submit a test request, open the tracking link, sign in as staff and walk a case to G1.

## Operating limits and risks

| Limit | Effect | Mitigation |
|---|---|---|
| Hobby tier build and function limits | Slower cold starts under load | Acceptable for a pilot of 8–10 farms |
| Free database size | Laboratory PDFs count against it (5 MB each) | Move files to object storage if the pilot grows |
| Single region database | Latency for users far from the region | Pilot users are in one governorate |
| No automated backup in the free tier | Data loss risk | Weekly logical dump; **not yet set up** |

## Scaling

Out of scope for the pilot. The first scaling step would be to move report files out of the database and add a read replica, not to change the application architecture.
