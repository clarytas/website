import { notFound } from "next/navigation";
import { getPage, formatDate } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/privacy", "Privacy notice | Clarytas", "How Clarytas handles the personal data you share through clarytas.com.");

// Text lives in content/pages/privacy.md
export default function Page() {
  const doc = getPage("privacy");
  if (!doc) notFound();
  return (
    <section className="wrap" style={{ maxWidth: "820px", paddingTop: "72px", paddingBottom: "110px" }}>
      <h1 className="t-page">{doc.title}</h1>
      <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12.5px", color: "#5A6A82" }}>LAST UPDATED {formatDate(doc.updated || doc.date)}</p>
      <div className="prose" style={{ marginTop: "32px" }} dangerouslySetInnerHTML={{ __html: doc.html }} />
    </section>
  );
}
