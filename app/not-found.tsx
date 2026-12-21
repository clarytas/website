import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{ position: "relative", padding: "140px 0 160px" }}>
      <div className="gridbg" style={{ position: "absolute", inset: 0, zIndex: -1 }} aria-hidden="true" />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px" }}>
        <span style={{ fontFamily: "var(--font-mono), monospace", color: "#0891B2", fontSize: "13px" }}>404 · NO RECORD FOUND</span>
        <h1 style={{ margin: 0, fontWeight: 300, fontSize: "48px", color: "#0B1736", letterSpacing: "-0.03em" }}>This page does not exist</h1>
        <p style={{ margin: 0, color: "#475569", fontSize: "18px", maxWidth: "560px", lineHeight: 1.6 }}>
          It may have moved when we rebuilt the site. Try the homepage or ask the assistant in the corner.
        </p>
        <Link href="/" style={{ background: "#0B1736", color: "#FFFFFF", fontWeight: 600, padding: "13px 24px", borderRadius: "999px", fontSize: "15px" }}>
          Go to the homepage
        </Link>
      </div>
    </section>
  );
}
