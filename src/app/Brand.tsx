import Link from "next/link";
// Small logo mark + name. Plain <img> (96px PNG, ~16 KB) keeps mobile loads light.
export default function Brand({ name, href = "/" }: { name: string; href?: string }) {
  return (<Link href={href} style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", textDecoration: "none", color: "inherit", fontWeight: 700 }}>
    <img src="/mark.png" alt="" width={34} height={34} style={{ borderRadius: 8, background: "#fff" }} />{name}</Link>);
}
