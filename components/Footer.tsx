import Link from "next/link";
import { INDUSTRIES, SITE } from "@/lib/site";

const col = { display: "flex", flexDirection: "column" } as const;
const head = { color: "#0B1736", fontWeight: 500 } as const;
const link = { color: "#64748B" } as const;

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(27,58,107,.1)", color: "#64748B", position: "relative" }}>
      <div
        className="wrap"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "32px",
          paddingTop: "64px",
          paddingBottom: "40px",
          fontSize: "14px",
          lineHeight: 2,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" width={198} height={44} style={{ height: "26px", width: "auto", alignSelf: "flex-start" }} />
          <span style={{ lineHeight: 1.6 }}>{SITE.tagline}</span>
        </div>
        <div style={col}>
          <span style={head}>Platform</span>
          <Link href="/platform" style={link}>Overview</Link>
          <Link href="/service-levels" style={link}>Service levels</Link>
          <Link href="/integrations" style={link}>Integrations</Link>
          <a href={SITE.appUrl} style={link}>Sign in</a>
        </div>
        <div style={col}>
          <span style={head}>Industries</span>
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} style={link}>
              {i.name}
            </Link>
          ))}
        </div>
        <div style={col}>
          <span style={head}>Company</span>
          <Link href="/about" style={link}>About us</Link>
          <Link href="/partners" style={link}>Partners</Link>
          <Link href="/resources" style={link}>Resources</Link>
          <Link href="/glossary" style={link}>Glossary</Link>
          <Link href="/contact" style={link}>Contact</Link>
        </div>
        <div style={col}>
          <span style={head}>Clarytas Group</span>
          <Link href="/" style={link}>Clarytas</Link>
          <a href={SITE.vector} style={link}>Vector</a>
          <a href={SITE.academy} style={link}>Academia OSINT</a>
        </div>
      </div>
      <div
        className="wrap"
        style={{
          borderTop: "1px solid rgba(27,58,107,.08)",
          paddingTop: "20px",
          paddingBottom: "28px",
          fontFamily: "var(--font-mono), monospace",
          fontSize: "12px",
          color: "#64748B",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <span>
          © {new Date().getFullYear()} {SITE.legalName} · {SITE.city}, {SITE.country}
        </span>
        <span>
          <Link href="/privacy" style={{ color: "#64748B" }}>Privacy</Link>
        </span>
      </div>
    </footer>
  );
}
