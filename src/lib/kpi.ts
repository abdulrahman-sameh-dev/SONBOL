import type { Db } from "./db";

// KPIs computed only from recorded timestamps. No targets, no invented numbers: targets are set after a baseline exists.
export interface Kpis {
  cases_total: number; cases_closed: number;
  gate_counts: Record<string, number>;
  lab_turnaround_days: number | null;      // sample dispatched -> lab report recorded
  recommendation_turnaround_days: number | null; // G2 passed -> G3 passed
  case_cycle_days: number | null;          // case created -> closed
  approval_rate_pct: number | null;        // approved versions / submitted-or-approved-or-superseded versions
  traceability_complete_pct: number | null; // cases whose sample has code, dates, lab, identity, custody, acceptance
  issues_total: number; issues_open: number; critical_open: number;
  complaint_resolution_days: number | null;
  followups_total: number; followups_done: number; followups_overdue: number;
}
const n = (v: any) => (v === null || v === undefined ? null : Math.round(Number(v) * 10) / 10);

export async function computeKpis(db: Db): Promise<Kpis> {
  const one = async (sql: string) => (await db.query(sql))[0] ?? {};
  const c = await one("SELECT count(*)::int total, count(closed_at)::int closed FROM cases");
  const gates = await db.query("SELECT gate, count(*)::int n FROM case_gates GROUP BY gate");
  const lab = await one("SELECT avg(extract(epoch FROM (r.created_at - s.dispatched_at))/86400) v FROM lab_reports r JOIN samples s ON s.id=r.sample_id WHERE s.dispatched_at IS NOT NULL AND r.created_at >= s.dispatched_at");
  const rec = await one("SELECT avg(extract(epoch FROM (g3.passed_at - g2.passed_at))/86400) v FROM case_gates g2 JOIN case_gates g3 ON g3.case_id=g2.case_id AND g3.gate='G3' WHERE g2.gate='G2'");
  const cyc = await one("SELECT avg(extract(epoch FROM (closed_at - created_at))/86400) v FROM cases WHERE closed_at IS NOT NULL");
  const ap = await one("SELECT count(*) FILTER (WHERE status IN ('approved'))::int a, count(*) FILTER (WHERE status IN ('submitted','approved','superseded'))::int s FROM recommendations");
  const tr = await one("SELECT count(*)::int total, count(*) FILTER (WHERE s.id IS NOT NULL AND s.sample_code IS NOT NULL AND s.collected_at IS NOT NULL AND s.lab_name IS NOT NULL AND s.dispatched_at IS NOT NULL AND s.received_at IS NOT NULL AND s.identity_ok AND s.custody_ok AND s.lab_accepted)::int ok FROM cases c LEFT JOIN samples s ON s.case_id=c.id");
  const is = await one("SELECT count(*)::int total, count(*) FILTER (WHERE status='open')::int open, count(*) FILTER (WHERE status='open' AND critical)::int crit FROM issues");
  const cr = await one("SELECT avg(extract(epoch FROM (closed_at - created_at))/86400) v FROM issues WHERE kind='complaint' AND closed_at IS NOT NULL");
  const fu = await one("SELECT count(*)::int total, count(done_at)::int done, count(*) FILTER (WHERE done_at IS NULL AND due_at < current_date)::int overdue FROM follow_ups");
  return {
    cases_total: c.total ?? 0, cases_closed: c.closed ?? 0,
    gate_counts: Object.fromEntries(gates.map((g: any) => [g.gate, g.n])),
    lab_turnaround_days: n(lab.v), recommendation_turnaround_days: n(rec.v), case_cycle_days: n(cyc.v),
    approval_rate_pct: ap.s ? n((100 * ap.a) / ap.s) : null,
    traceability_complete_pct: tr.total ? n((100 * tr.ok) / tr.total) : null,
    issues_total: is.total ?? 0, issues_open: is.open ?? 0, critical_open: is.crit ?? 0,
    complaint_resolution_days: n(cr.v),
    followups_total: fu.total ?? 0, followups_done: fu.done ?? 0, followups_overdue: fu.overdue ?? 0,
  };
}
