"use client";
export default function PrintButton({ label }: { label: string }) {
  return <button type="button" className="noprint" onClick={() => window.print()} style={{ width: "100%", padding: ".8rem" }}>{label}</button>;
}
