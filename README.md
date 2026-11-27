# Sonbol (سنبل) MVP

Case tracker for soil analysis, engineer review, recommendations and follow-up. Fertilizer is resold; there is one simple order record per case and no prices.

Stack: Next.js (TypeScript, Arabic RTL) + Postgres. Free tiers only. Local dev uses embedded Postgres (PGlite); set `DATABASE_URL` for Neon or Supabase.

Hard rule: no recommendation reaches a farmer before a qualified engineer approves it (gate G3). Gates: G1 sample accepted, G2 lab report accepted, G3 recommendation approved, G4 product accepted, G5 order released, G6 case closed.

Status: work in progress. See `src/lib/gates.ts` and `migrations/001_init.sql`.
