# Deploy (free tiers)

1. Vercel (Hobby): import this repo. Hobby blocks commits that are not authored by the account owner, so all commits to main must use the owner's GitHub email.
2. Database: add Neon (Vercel Marketplace) or Supabase Postgres, both free plans. Copy the connection string into the Vercel env var `DATABASE_URL`.
3. Env vars: `DATABASE_URL`, `SESSION_SECRET` (long random string), optional `ALLOW_SELF_APPROVAL` (default false).
4. Create tables and the first admin, once, from a local shell: `DATABASE_URL=... npm run db:migrate` then `DATABASE_URL=... ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed`.
5. Lab PDFs/photos are stored in Postgres (max 5 MB each). Check the free database size limit of the chosen host; move files to object storage if the pilot outgrows it.

Local dev: `npm install && npm run db:seed && npm run dev` (embedded Postgres in `.pglite`, no setup). Tests: `npm test`.
