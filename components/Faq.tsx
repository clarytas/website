import FAQS from "@/lib/faqs.json";
import JsonLd from "./JsonLd";

// Frequently asked questions for a page. Edit the questions and answers in lib/faqs.json.
// The same list is published as FAQPage structured data for Google and AI assistants.
export default function Faq({ path }: { path: string }) {
  const items = (FAQS as Record<string, { q: string; a: string }[]>)[path] || [];
  if (!items.length) return null;
  return (
    <div>
      {items.map((it) => (
        <details key={it.q} className="faq" style={{ borderBottom: "1px solid rgba(160,190,255,.12)", padding: "20px 0" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", gap: "20px", fontSize: "18px", color: "#FFFFFF", fontWeight: 400, minHeight: "32px", alignItems: "center" }}>
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 400 }}>{it.q}</h3>
            <span className="pl" aria-hidden="true" style={{ fontSize: "22px", color: "#5EE3F5" }}>
              +
            </span>
          </summary>
          <p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: 1.65, color: "#A7B5CF", maxWidth: "860px" }}>{it.a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
        }}
      />
    </div>
  );
}
