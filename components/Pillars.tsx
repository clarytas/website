const SOURCES = ["SEC EDGAR", "IAPD", "Sanctions", "Courts", "Registries", "Media", "Regulatory Map", "PEP"];

export default function Pillars() {
  return (
    <section className="pillars" aria-labelledby="pl-h">
      <div className="wrap">
        <span className="eyebrow">Under the hood</span>
        <h2 id="pl-h" className="pl-h">One AI behind every check.</h2>
        <p className="pl-lead">
          Claire, the Clarytas AI, plans the research, queries every source directly and drafts a cited report.
          SEC filings and the Regulatory Map are built in, not bolted on.
        </p>
        <div className="pl-grid">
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
            <div className="pl-txt">
              <h3>Claire orchestrates everything</h3>
              <p>A powerful AI agent runs the whole check: it decides which sources to query, reads filings and documents, screens every name it finds and separates confirmed findings from name-only matches. Analysts review what matters.</p>
              <a href="/platform/how-it-works/">How Claire works →</a>
            </div>
          </article>
          <article className="pl-card">
            <span className="pl-ic" aria-hidden="true">SEC</span>
            <h3>SEC EDGAR, built in</h3>
            <p>A full EDGAR workspace for any US registrant: filings in plain language, owners and insiders screened against sanctions and PEP lists, and red flags explained. Ask filings and Claire answers with citations to the exact section.</p>
            <ul className="pl-tags">
              <li>10-K, 10-Q, 8-K, proxy</li>
              <li>13D/G and Forms 3, 4, 5</li>
              <li>Subsidiaries from Exhibit 21</li>
              <li>Five years of XBRL financials</li>
              <li>Form ADV and IAPD</li>
            </ul>
            <a href="/platform/data-coverage/">Data coverage →</a>
          </article>
          <article className="pl-card">
            <span className="pl-ic" aria-hidden="true">MAP</span>
            <h3>Regulatory Map</h3>
            <p>An interactive globe of AML legislation with the current FATF black and grey lists and the EU high-risk list, plus each country&apos;s FIU, supervisors, UBO register access and sanctions authority.</p>
            <div className="pl-stats">
              <div><b>200+</b><span>jurisdictions</span></div>
              <div><b>FATF</b><span>and EU lists</span></div>
            </div>
            <a href="/platform/">Explore the platform →</a>
          </article>
        </div>
      </div>
    </section>
  );
}
