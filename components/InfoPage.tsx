import Link from "next/link";
import JsonLd from "./JsonLd";
import Workflow from "./Workflow";
import OwnershipMap from "./OwnershipMap";
import LevelFinder from "./LevelFinder";
import Relationships from "./Relationships";
import { breadcrumbs } from "@/lib/seo";
import CodeBlock from "./CodeBlock";
import { INFO, type Info, type Section } from "@/lib/info";

// Layout shared by the Platform, Solutions, Resources and Company sub-pages. Text lives in lib/info.ts.
const name = (href: string) => {
  const hit = INFO.find((i) => i.path === href.replace(/\/$/, ""));
  if (hit) return hit.menu;
  const known: Record<string, string> = {
    "/platform": "Platform overview", "/solutions": "All solutions", "/integrations": "Integrations & MCP", "/service-levels": "Service levels", "/partners": "Partners",
    "/about": "About Clarytas", "/resources/what-ai-cannot-see": "What AI cannot see", "/resources/clean-report": "A clean report is not a complete report",
    "/resources/identity": "Is this the same person?", "/resources/economics": "The economics of automated EDD", "/resources/enhanced-due-diligence-vs-kyc": "EDD vs. KYC", "/resources/how-ai-is-changing-compliance-screening-in-2026": "How AI is changing screening", "/resources/sources": "Ranking sources in a report",
  };
  if (known[href]) return known[href];
  const last = href.split("/").filter(Boolean).pop() || "";
  const acr: Record<string, string> = { ubo: "UBO", pep: "PEP", kyc: "KYC", kyb: "KYB", aml: "AML" };
  if (acr[last]) return acr[last];
  const label = last.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
  return href.startsWith("/glossary/") ? label + " (glossary)" : label;
};

function Cta({ href, label, className }: { href: string; label: string; className: string }) {
  return href.endsWith(".pdf") ? <a href={href} className={className} download>{label}</a> : <Link href={href} className={className}>{label}</Link>;
}

// Text between `backticks` is shown as code.
function rich(text: string) {
  return text.split("`").map((t, i) => (i % 2 ? <code key={i} className="ic">{t}</code> : t));
}

// Long reference material stays closed until the reader opens it.
function Fold({ folded, label, children }: { folded?: boolean; label: string; children: React.ReactNode }) {
  if (!folded) return <>{children}</>;
  return (
    <details className="fold">
      <summary>{label}<span className="pl" aria-hidden="true">+</span></summary>
      {children}
    </details>
  );
}

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "cards":
      return (
        <div className="ip-block">
          <h2 className="ip-h2">{s.title}</h2>
          {s.intro && <p className="ip-intro">{s.intro}</p>}
          <div className="ip-cards">
            {s.items.map((c) => {
              const inner = (
                <>
                  <b>{c.title}</b>
                  <span>{c.text}</span>
                  {c.href && <em>Learn more →</em>}
                </>
              );
              return c.href ? (
                <Link key={c.title} href={c.href} className="ip-card card">{inner}</Link>
              ) : (
                <div key={c.title} className="ip-card">{inner}</div>
              );
            })}
          </div>
        </div>
      );
    case "lists":
      return (
        <div className="ip-block">
          {s.title && <h2 className="ip-h2">{s.title}</h2>}
          <div className="ip-lists" style={{ ["--cols" as string]: Math.min(3, s.items.length) }}>
            {s.items.map((l) => (
              <div key={l.title} className="ip-list">
                {s.title ? <h3 className="ip-h3">{l.title}</h3> : <h2 className="ip-h3">{l.title}</h2>}
                <ul>{l.points.map((p) => <li key={p}>{rich(p)}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      );
    case "text":
      return (
        <div className="ip-block ip-texts">
          {s.items.map((t) => (
            <div key={t.title} className="ip-text">
              <h2 className="ip-h3">{t.title}</h2>
              <p>{rich(t.text)}</p>
            </div>
          ))}
        </div>
      );
    case "steps":
      return (
        <div className="ip-block">
          <h2 className="ip-h2">{s.title}</h2>
          {s.intro && <p className="ip-intro">{s.intro}</p>}
          <div style={{ marginTop: "36px" }}>
            <Workflow label={s.title} steps={s.steps} />
          </div>
        </div>
      );
    case "table":
      return (
        <div className="ip-block">
          <h2 className="ip-h2">{s.title}</h2>
          {s.intro && <p className="ip-intro">{rich(s.intro)}</p>}
          <Fold folded={s.folded} label="Show all fields">
          <div className="ip-tablewrap">
            <table className="ip-table">
              <thead><tr>{s.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {s.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{rich(c)}</th> : <td key={i} data-l={s.head[i]}>{rich(c)}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
          </Fold>
          {s.note && <p className="ip-tnote">{rich(s.note)}</p>}
        </div>
      );
    case "code":
      return (
        <div className="ip-block">
          <h2 className="ip-h2">{s.title}</h2>
          {s.intro && <p className="ip-intro">{rich(s.intro)}</p>}
          {s.items.map((c) => (
            <Fold key={c.label} folded={c.folded} label={`Show the ${c.label.toLowerCase()}`}>
              <CodeBlock label={c.label} code={c.code} />
              {c.note && <p className="ip-tnote">{rich(c.note)}</p>}
            </Fold>
          ))}
        </div>
      );
    case "faq":
      return (
        <div className="ip-block">
          {s.title !== "Questions" && <h2 className="ip-h2" style={{ marginBottom: "20px" }}>{s.title}</h2>}
          <div className="ip-faq">
            {s.items.map((f) => (
              <details key={f.q} className="faq">
                <summary><span>{f.q}</span><span className="pl" aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      );
    case "cases":
      return (
        <div className="ip-block">
          {s.note && <p className="ip-note">{s.note}</p>}
          <div className="ip-cases">
            {s.items.map((c) => (
              <article key={c.title} className="ip-case">
                <span className="eyebrow">{c.tag}</span>
                <h2>{c.title}</h2>
                <dl>
                  <dt>Challenge</dt><dd>{c.challenge}</dd>
                  <dt>How Claire helps</dt><dd>{c.help}</dd>
                  <dt>What the team gets</dt><dd>{c.outcome}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      );
    case "widget":
      return (
        <div className="ip-block">
          {s.name === "ownership" && <OwnershipMap />}
          {s.name === "levels" && <LevelFinder />}
          {s.name === "relationships" && <Relationships />}
        </div>
      );
  }
}

export default function InfoPage({ page, children }: { page: Info; children?: React.ReactNode }) {
  const crumbs = [{ name: "Home", path: "/" }];
  const parts = page.path.split("/").filter(Boolean);
  if (parts.length > 1) crumbs.push({ name: parts[0] === "developers" ? "Developers" : name("/" + parts[0]), path: "/" + parts[0] });
  crumbs.push({ name: page.menu, path: page.path });
  const ld: object[] = [breadcrumbs(crumbs)];
  if (page.path.startsWith("/solutions/") || page.path.startsWith("/platform/"))
    ld.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.menu,
      description: page.description,
      serviceType: page.menu,
      provider: { "@id": "https://clarytas.com/#organization" },
      audience: { "@type": "BusinessAudience", audienceType: "Compliance, legal, procurement and investment teams" },
      areaServed: ["United States", "Worldwide"],
      url: `https://clarytas.com${page.path}/`,
    });
  for (const s of page.sections)
    if (s.type === "faq")
      ld.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: s.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
  return (
    <>
      <JsonLd data={ld} />
      <section className="ip-hero">
        <div className="gridbg" aria-hidden="true" style={{ position: "absolute", inset: 0 }} />
        <div className="wrap ip-hero-in" data-panel={page.panel ? "1" : "0"}>
          <div className="ip-hero-text">
            <h1>{page.h1}</h1>
            <p>{rich(page.lead)}</p>
            <div className="ip-actions noprint">
              <Cta href={page.cta.href} className="btn-primary" label={page.cta.label} />
              {page.cta2 && <Cta href={page.cta2.href} className="btn-ghost" label={page.cta2.label} />}
            </div>
          </div>
          {page.panel && (
            <div className="panel" role="table" aria-label={page.panel.title}>
              <div className="panel-head" role="rowgroup"><span role="columnheader">{page.panel.title}</span></div>
              {page.panel.rows.map(([a, b], i) => (
                <div key={a} className="panel-row" role="row">
                  <strong role="cell">{a}</strong>
                  <span role="cell" className={"tone-" + (page.panel?.tone?.[i] || "")}>{rich(b)}</span>
                </div>
              ))}
              {page.panel.note && <div className="panel-foot">{page.panel.note}</div>}
            </div>
          )}
        </div>
      </section>
      <div className="wrap ip-body">
        {children}
        {page.sections.map((s, i) => <Block key={i} s={s} />)}
        {page.related.length > 0 && (
          <nav className="ip-related" aria-label="Related pages">
            <h2>Related pages</h2>
            <div>
              {page.related.map((r) => (
                <Link key={r} href={r + "/"} className="ip-rel card">{name(r)} →</Link>
              ))}
            </div>
          </nav>
        )}
      </div>
      <section className="ip-cta">
        <div className="wrap">
          <h2>{page.close?.title || "See Clarytas on"} <b>{page.close?.bold || "your own subject."}</b></h2>
          <p>{page.close?.text || "A live walkthrough with our team."}</p>
          <div className="ip-actions" style={{ justifyContent: "center" }}>
            <Link href={page.close ? page.cta.href : "/contact/"} className="btn-primary">{page.close ? page.cta.label : "Request a demo"}</Link>
            <Link href="/service-levels/" className="btn-ghost">Compare service levels</Link>
          </div>
        </div>
      </section>
    </>
  );
}
