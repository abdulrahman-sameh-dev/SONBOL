# SONBOL — Application README (as it stands in the repository)

Copied unchanged from `README.md` at the repository root, commit `5833c04` (28 Nov 2026), so that the project README in this pack can serve as the submission index without losing the application's own run and troubleshooting notes. If the application README changes, update this copy.

---

# Sonbol (سنبل) MVP

Case tracker for soil analysis, engineer review, recommendations and follow-up. Fertilizer is resold; there is one simple order record per case and no prices.

Stack: Next.js (TypeScript, Arabic RTL) + Postgres. Free tiers only. Local dev uses embedded Postgres (PGlite); set `DATABASE_URL` for Neon or Supabase.

Hard rule: no recommendation reaches a farmer before a qualified engineer approves it (gate G3). Gates: G1 sample accepted, G2 lab report accepted, G3 recommendation approved, G4 product accepted, G5 order released, G6 case closed.

UI: English by default with an Arabic (RTL) switch in the header. Farmer status link at `/s/ `, no farmer login.

Admin: reset passwords, deactivate users. KPIs at `/kpi` (timestamps only, no targets). CSV export at `/api/export/<cases|samples|lab_reports|recommendations|orders|follow_ups|issues|audit>` (admin and ops).

## Troubleshooting local run
- Needs Node 20.9 or newer (`node -v`). Older Node makes `npm run dev` exit immediately.
- Run only one `npm run dev` at a time, and do not run `db:seed` while the dev server is running (the embedded database in `.pglite` can only be opened by one process). Stop the server with Ctrl+C, seed, then start it again.
- If `.pglite` is damaged (a run was killed halfway): stop everything, delete the `.pglite` folder, run the seed again. Local data is lost, so do this only on test data.
- If the page does not open: the address is http://localhost:3000. If port 3000 is taken, run `npm run dev -- -p 3100` and open that port.
- Stale lock: if you see "another instance of next dev", delete the `.next` folder and start again.
- Dev server prints "Ready" and then returns to the prompt with no error: first run `npm run dev; echo "exit: $status"` (fish) or `echo "exit: $?"` (bash) to see the exit code. Then try `npm run dev:webpack` (same app without Turbopack), or `npm run local` (production build and start, then open http://localhost:3000).
- On WSL keep the project inside the Linux home (for example `~/SONBOL`), not under `/mnt/d` or `/mnt/c`. File watching and file locks on mounted Windows drives are unreliable. If `node_modules` was installed from Windows, run `rm -rf node_modules .next && npm install` inside WSL.
