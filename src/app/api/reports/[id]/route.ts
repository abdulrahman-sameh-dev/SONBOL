import { getDb } from "@/lib/db";
import { getUser } from "@/lib/session";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getUser())) return new Response("unauthorized", { status: 401 });
  const { id } = await params;
  const [r] = await (await getDb()).query("SELECT file_name, file_mime, file_data FROM lab_reports WHERE id=$1", [Number(id)]);
  if (!r?.file_data) return new Response("not found", { status: 404 });
  return new Response(new Uint8Array(r.file_data), { headers: { "content-type": r.file_mime, "content-disposition": `inline; filename*=UTF-8''${encodeURIComponent(r.file_name)}`, "cache-control": "private, no-store" } });
}
