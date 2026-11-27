import { getDb } from "@/lib/db";
import { getUser } from "@/lib/session";
import { toCsv } from "@/lib/csv";

// Files themselves (lab PDFs) are never exported, only their metadata. Admin and ops only.
const QUERIES: Record<string, string> = {
  cases: "SELECT c.code, c.package, c.created_at, c.closed_at, f.code AS farm_code, f.owner_name, f.village, p.code AS plot_code, p.crop, p.variety, p.growth_stage, p.irrigation, p.area_feddan, COALESCE((SELECT string_agg(gate, ' ' ORDER BY gate) FROM case_gates g WHERE g.case_id=c.id),'') AS gates_passed FROM cases c JOIN farms f ON f.id=c.farm_id JOIN plots p ON p.id=c.plot_id ORDER BY c.id",
  samples: "SELECT c.code AS case_code, s.sample_code, s.collected_at, s.depth_cm, s.points, s.lab_name, s.dispatched_at, s.received_at, s.identity_ok, s.custody_ok, s.lab_accepted, s.custody_note FROM samples s JOIN cases c ON c.id=s.case_id ORDER BY s.id",
  lab_reports: "SELECT c.code AS case_code, s.sample_code, r.report_date, r.methods, r.results, r.file_name, r.right_sample, r.tests_complete, r.units_checked, r.created_at FROM lab_reports r JOIN cases c ON c.id=r.case_id JOIN samples s ON s.id=r.sample_id ORDER BY r.id",
  recommendations: "SELECT c.code AS case_code, r.version, r.status, r.sections, u.name AS prepared_by, a.name AS approved_by, r.approved_at, r.created_at FROM recommendations r JOIN cases c ON c.id=r.case_id LEFT JOIN users u ON u.id=r.prepared_by LEFT JOIN users a ON a.id=r.approved_by ORDER BY r.id",
  orders: "SELECT c.code AS case_code, o.product_name, o.supplier_name, o.quantity, o.status, o.delivery_date, o.docs_checked, o.note FROM product_orders o JOIN cases c ON c.id=o.case_id ORDER BY o.id",
  follow_ups: "SELECT c.code AS case_code, f.kind, f.due_at, f.done_at, f.note, f.farmer_feedback FROM follow_ups f JOIN cases c ON c.id=f.case_id ORDER BY f.id",
  issues: "SELECT c.code AS case_code, i.kind, i.critical, i.description, i.status, i.disposition, i.created_at, i.closed_at FROM issues i JOIN cases c ON c.id=i.case_id ORDER BY i.id",
  audit: "SELECT a.at, u.name AS user_name, a.action, a.entity, a.entity_id FROM audit_log a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id",
};

export async function GET(_: Request, { params }: { params: Promise<{ kind: string }> }) {
  const me = await getUser();
  if (!me) return new Response("unauthorized", { status: 401 });
  if (!["admin", "ops"].includes(me.role)) return new Response("forbidden", { status: 403 });
  const { kind } = await params;
  const sql = QUERIES[kind];
  if (!sql) return new Response("unknown export", { status: 404 });
  const rows = await (await getDb()).query(sql);
  return new Response(toCsv(rows), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="sonbol-${kind}.csv"`, "cache-control": "private, no-store" } });
}
