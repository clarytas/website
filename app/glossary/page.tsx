import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getTerms } from "@/lib/content";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "/glossary",
  "Due Diligence & AML Glossary | Clarytas",
  "Plain-language definitions of due diligence, KYC, KYB, EDD, UBO, PEP, sanctions screening, adverse media and other compliance terms."
);

export default function Page() {
  const terms = getTerms();
  return (
    <section style={{ position: "relative", paddingTop: "72px", paddingBottom: "110px" }}>
      <div className="gridbg" style={{ position: "absolute", inset: 0, height: "520px", zIndex: -1 }} aria-hidden="true" />
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "760px" }}>
          <h1 style={{ margin: 0, fontWeight: 300, fontSize: "54px", lineHeight: 1.06, letterSpacing: "-0.03em", color: "#FFFFFF" }}>Due diligence glossary</h1>
          <p style={{ margin: 0, fontSize: "18px", lineHeight: 1.6, color: "#A7B5CF", fontWeight: 300 }}>
            Short, sourced definitions of the terms compliance teams and investigators use every day.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          {terms.map((t) => (
            <Link
              key={t.slug}
              href={`/glossary/${t.slug}/`}
              className="card"
              style={{ border: "1px solid rgba(160,190,255,.12)", background: "rgba(255,255,255,.02)", borderRadius: "18px", padding: "24px", display: "flex", flexDirection: "column", gap: "10px", color: "inherit" }}
            >
              <span style={{ color: "#FFFFFF", fontSize: "19px", fontWeight: 500 }}>{t.title}</span>
              <span style={{ color: "#A7B5CF", fontSize: "15px", lineHeight: 1.55 }}>{t.description}</span>
            </Link>
          ))}
        </div>
      </div>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Glossary", path: "/glossary" }]),
          {
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: "Clarytas due diligence glossary",
            url: `${SITE.url}/glossary/`,
            hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.title, url: `${SITE.url}/glossary/${t.slug}/` })),
          },
        ]}
      />
    </section>
  );
}
