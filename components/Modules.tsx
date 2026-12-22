import Link from "next/link";

// Homepage cards: what a visitor can check (links to the Solutions and Platform pages), and the free resources strip.
const MODS = [
  { t: "Enhanced due diligence", d: "Ownership, media, litigation and sanctions in one cited report.", h: "/solutions/enhanced-due-diligence/", p: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" },
  { t: "Sanctions & PEP screening", d: "OFAC, EU, UK and UN lists, with the match details side by side.", h: "/solutions/sanctions-pep-screening/", p: "M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6zM8.5 12l2.5 2.5 4.5-5" },
  { t: "Adverse media", d: "News in the subject's own languages, read in context.", h: "/solutions/adverse-media/", p: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5" },
  { t: "Ownership and UBO", d: "Who controls the company, with a source for every link.", h: "/solutions/ownership-intelligence/", p: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4" },
  { t: "Corporate investigations", d: "The company, its directors and its related entities.", h: "/solutions/corporate-investigations/", p: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.5-4.5" },
  { t: "Ongoing monitoring", d: "Alerts when lists, courts, directors or news change.", h: "/solutions/monitoring/", p: "M3 12h4l3-7 4 14 3-7h4" },
  { t: "Bulk screening", d: "Upload a list and screen a whole portfolio at once.", h: "/integrations/", p: "M4 5h16v4H4zM4 11h16v4H4zM4 17h16v3H4z" },
  { t: "Case management", d: "Assign, review and document decisions with an audit trail.", h: "/platform/", p: "M4 8h16v12H4zM9 8V5h6v3M4 13h16" },
];

export default function Modules() {
  return (
    <section id="platform" className="mods">
      <div className="wrap">
        <h2>
          What do you need <span style={{ color: "#1F5BFF" }}>to check?</span>
        </h2>
        <p className="mods-lead">One workspace, from the first screen to the final report.</p>
        <div className="mods-grid">
          {MODS.map((m) => (
            <Link key={m.t} href={m.h} className="mod card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={m.p} />
              </svg>
              <b>{m.t}</b>
              <span>{m.d}</span>
            </Link>
          ))}
        </div>
        <Link href="/solutions/supply-chain-due-diligence/" className="mod-wide card">
          <span>
            <b>Supply chain due diligence</b>
            Upload your supplier list. Every company and its owners are screened for sanctions, corruption, litigation, labor and environmental reporting, and the few that need it go to an analyst.
          </span>
          <em>Check your suppliers →</em>
        </Link>
      </div>
    </section>
  );
}

const RES = [
  { t: "AI Due Diligence Toolkit", d: "Five annotated EDD prompts, a comparison of AI tool types, a 20-point verification checklist and a gap analysis framework.", a: "Get the free toolkit", h: "/resources/toolkit/" },
  { t: "Typical engagements", d: "Seven examples, from API onboarding for a bank to checking a supplier in a new market.", a: "See how teams use Clarytas", h: "/resources/case-scenarios/" },
  { t: "Research methodology", d: "How we rank sources, confirm identity and decide what a finding means.", a: "Read the methodology", h: "/resources/methodology/" },
];

export function HomeResources() {
  return (
    <section id="resources" className="hr">
      <div className="wrap">
        <h2 style={{ marginBottom: "28px" }}>Useful before you talk to us.</h2>
        <div className="hr-grid">
          {RES.map((r) => (
            <Link key={r.t} href={r.h} className="hr-card card">
              <b>{r.t}</b>
              <span>{r.d}</span>
              <em>{r.a} →</em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
