import Link from "next/link";
import JsonLd from "./JsonLd";
import { formatDate, type Doc } from "@/lib/content";
import { breadcrumbs } from "@/lib/seo";
import { INFO } from "@/lib/info";
import { INDUSTRIES, SITE } from "@/lib/site";

// Layout for one article (/resources/<slug>/) or glossary term (/glossary/<slug>/).
export default function DocPage({ doc, kind }: { doc: Doc; kind: "article" | "term" }) {
  const base = kind === "article" ? "/resources" : "/glossary";
  const section = kind === "article" ? "Resources" : "Glossary";
  const url = `${SITE.url}${base}/${doc.slug}/`;
  const related = (doc.related || [])
    .map((href) => {
      const ind = INDUSTRIES.find((i) => `/industries/${i.slug}` === href.replace(/\/$/, ""));
      if (ind) return { href, label: ind.name };
      const info = INFO.find((i) => i.path === href.replace(/\/$/, ""));
      if (info) return { href, label: info.menu };
      const parts = href.replace(/^\/|\/$/g, "").split("/");
      const ACR: Record<string, string> = { ubo: "UBO", pep: "PEP", kyc: "KYC", kyb: "KYB", aml: "AML", edd: "EDD", osint: "OSINT", ai: "AI" };
      const words = parts[parts.length - 1].split("-").map((w) => ACR[w] || w);
      let label = words.join(" ");
      label = label.charAt(0).toUpperCase() + label.slice(1);
      if (parts[0] === "glossary") label += " (glossary)";
      return { href, label };
    });
  const ld: object[] = [
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: section, path: base },
      { name: doc.title, path: `${base}/${doc.slug}` },
    ]),
    kind === "article"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: doc.title,
          description: doc.description,
          datePublished: doc.date,
          dateModified: doc.updated || doc.date,
          author: doc.author && doc.author !== "Clarytas team" ? { "@type": "Person", name: doc.author, url: `${SITE.url}/about/` } : { "@id": `${SITE.url}/#organization` },
          publisher: { "@id": `${SITE.url}/#organization` },
          image: doc.image ? `${SITE.url}${doc.image}` : `${SITE.url}/og.png`,
          mainEntityOfPage: url,
        }
      : {
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: doc.title,
          description: doc.description,
          url,
          inDefinedTermSet: { "@type": "DefinedTermSet", name: "Clarytas due diligence glossary", url: `${SITE.url}/glossary/` },
        },
  ];
  if (doc.faq?.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: doc.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });

  return (
    <article style={{ position: "relative" }}>
      <div className="gridbg" style={{ position: "absolute", inset: 0, height: "520px", zIndex: -1 }} aria-hidden="true" />
      <div className="orb" style={{ width: "520px", height: "520px", right: "-160px", top: "-140px", background: "rgba(31,91,255,.28)", zIndex: -1 }} aria-hidden="true" />
      <div className="wrap" style={{ maxWidth: "860px", paddingTop: "64px", paddingBottom: "96px" }}>
        
        <h1 style={{ margin: 0, fontWeight: 300, fontSize: "clamp(34px, 5vw, 52px)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#0B1736" }}>{doc.title}</h1>
        {doc.description && (
          <p style={{ margin: "20px 0 0", fontSize: "19px", lineHeight: 1.6, color: "#475569", fontWeight: 300 }}>{doc.description}</p>
        )}
        {kind === "article" && (
          <p style={{ margin: "22px 0 0", fontFamily: "var(--font-mono), monospace", fontSize: "12.5px", color: "#64748B" }}>
            {doc.author ? `${doc.author.toUpperCase()} · ` : ""}
            {formatDate(doc.date)}
            {doc.updated && doc.updated !== doc.date ? ` · UPDATED ${formatDate(doc.updated)}` : ""} · {doc.readingMinutes} MIN READ
          </p>
        )}
        {kind === "term" && doc.updated && (
          <p style={{ margin: "22px 0 0", fontFamily: "var(--font-mono), monospace", fontSize: "12.5px", color: "#64748B" }}>LAST REVIEWED {formatDate(doc.updated)}</p>
        )}
        {doc.image && <img src={doc.image} alt={doc.imageAlt || ""} style={{ width: "100%", borderRadius: "18px", marginTop: "36px", display: "block" }} />}
        <div className="prose" style={{ marginTop: "40px" }} dangerouslySetInnerHTML={{ __html: doc.html }} />
        {doc.faq?.length ? (
          <section style={{ marginTop: "48px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 300, color: "#0B1736", margin: "0 0 8px" }}>Frequently asked questions</h2>
            {doc.faq.map((f) => (
              <details key={f.q} className="faq" style={{ borderBottom: "1px solid rgba(27,58,107,.12)", padding: "20px 0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", gap: "20px", fontSize: "18px", color: "#0B1736", alignItems: "center" }}>
                  <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 400 }}>{f.q}</h3>
                  <span className="pl" aria-hidden="true" style={{ fontSize: "22px", color: "#2457E8" }}>+</span>
                </summary>
                <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: 1.65, color: "#475569" }}>{f.a}</p>
              </details>
            ))}
          </section>
        ) : null}
        <aside
          style={{ marginTop: "56px", border: "1px solid rgba(27,58,107,.14)", borderRadius: "20px", padding: "28px", background: "#FFFFFF", display: "flex", flexDirection: "column", gap: "14px" }}
        >
          <span style={{ color: "#0B1736", fontSize: "20px", fontWeight: 300 }}>See how Clarytas runs this check on your own subjects.</span>
          {related.length > 0 && (
            <span style={{ color: "#475569", fontSize: "15px" }}>
              Related:{" "}
              {related.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && " · "}
                  <Link href={r.href.endsWith("/") ? r.href : r.href + "/"}>{r.label}</Link>
                </span>
              ))}
            </span>
          )}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/contact/" style={{ background: "linear-gradient(135deg,#1F5BFF,#2F7BFF)", color: "#FFFFFF", fontSize: "15px", fontWeight: 600, padding: "13px 24px", borderRadius: "999px" }}>
              Request a demo
            </Link>
            <Link href={`${base}/`} style={{ border: "1px solid rgba(27,58,107,.25)", color: "#0B1736", fontSize: "15px", fontWeight: 500, padding: "12px 24px", borderRadius: "999px" }}>
              {kind === "article" ? "More articles" : "All terms"}
            </Link>
          </div>
        </aside>
      </div>
      <JsonLd data={ld} />
    </article>
  );
}
