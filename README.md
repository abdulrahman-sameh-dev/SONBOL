# Sonbol (سنبل) MVP

Case tracker for soil analysis, engineer review, recommendations and follow-up. Fertilizer is resold; there is one simple order record per case and no prices.

Stack: Next.js (TypeScript, Arabic RTL) + Postgres. Free tiers only. Local dev uses embedded Postgres (PGlite); set `DATABASE_URL` for Neon or Supabase.

Hard rule: no recommendation reaches a farmer before a qualified engineer approves it (gate G3). Gates: G1 sample accepted, G2 lab report accepted, G3 recommendation approved, G4 product accepted, G5 order released, G6 case closed.

UI: English by default with an Arabic (RTL) switch in the header. Farmer status link at `/s/<token>`, no farmer login.

Admin: reset passwords, deactivate users. KPIs at `/kpi` (timestamps only, no targets). CSV export at `/api/export/<cases|samples|lab_reports|recommendations|orders|follow_ups|issues|audit>` (admin and ops).
