import Link from "next/link";
import { DEVELOPERS_LIVE } from "@/lib/developers";

// Homepage: what the AI does on its own, what the analyst decides, and how to run Clarytas from another assistant.
const SOURCES = ["Sanctions", "PEP", "Courts", "Registries", "Media", "Owners", "Regulators"];

export default function Agentic() {
  return (
    <section id="agentic" className="pillars" aria-labelledby="ag-h">
      <div className="wrap">
        <h2 id="ag-h" className="pl-h">
          Agentic AI, <span className="ag-hl">with your analyst in charge.</span>
        </h2>
        <div className="ag-grid">
          <article className="pl-card pl-ai">
            <div className="pl-viz" aria-hidden="true">
              <div className="pl-core">
                <img src="/brand/clarytas-mark.png" alt="" />
                <span>Claire</span>
              </div>
              {SOURCES.map((s, i) => (
                <span key={s} className="pl-src" style={{ ["--a" as string]: `${(360 / SOURCES.length) * i}deg`, ["--d" as string]: `${i * 0.35}s` }}>
                  <i className="pl-ray" />
                  <b>{s}</b>
                </span>
              ))}
            </div>
            <h3>Ask Claire about a person or a company</h3>
            <p>
              Claire chooses the relevant checks, searches sanctions, corporate, court and media sources, and summarizes the
              findings with their sources. When you are ready, Claire drafts the report. Your analyst decides which results
              are about the subject and what they mean.
            </p>
            <Link href="/platform/how-it-works/">How Claire works →</Link>
          </article>
          <article className="pl-card pl-ai">
            <div className="ag-chat" aria-hidden="true">
              <span className="ag-bar">Your assistant</span>
              <span className="ag-you">Check Example Trading Ltd for sanctions.</span>
              <span className="ag-tool">
                <img src="/brand/clarytas-mark.png" alt="" />
                Clarytas · Sanctions &amp; PEP search
              </span>
              <span className="ag-it">One possible match, with its source. Should I add it to a report?</span>
              <span className="ag-you">Yes, draft it.</span>
            </div>
            <h3>Use your own assistant</h3>
            <p>
              Connect an MCP-compatible assistant and it can run Clarytas searches and draft reports from the results you
              select. Available on paid plans, once Clarytas enables API access
              for your account.
            </p>
            <Link href={DEVELOPERS_LIVE ? "/developers/integration-guide/" : "/integrations/"}>See how it connects →</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
