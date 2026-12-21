const SOURCES = ["SEC EDGAR", "IAPD", "Sanctions", "Courts", "Registries", "Media", "Regulatory Map", "PEP"];

export default function Pillars() {
  return (
    <section className="pl" aria-labelledby="pl-h">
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
              <p>A powerful AI agent runs the whole check: it decides which sources to query, reads documents in their original language, resolves identities and writes every finding with its source. Analysts review what matters.</p>
              <a href="/platform/how-it-works/">How Claire works →</a>
            </div>
          </article>
          <article className="pl-card">
            <span className="pl-ic" aria-hidden="true">SEC</span>
            <h3>SEC filings, integrated</h3>
            <p>Claire queries SEC EDGAR and IAPD directly, so US filings and adviser records sit in the same report as sanctions, litigation and media.</p>
            <ul className="pl-tags">
              <li>Annual and quarterly reports</li>
              <li>Current reports</li>
              <li>Ownership filings</li>
              <li>Adviser records (IAPD)</li>
            </ul>
            <a href="/platform/data-coverage/">Data coverage →</a>
          </article>
          <article className="pl-card">
            <span className="pl-ic" aria-hidden="true">MAP</span>
            <h3>Regulatory Map &amp; Watch</h3>
            <p>AML laws, FATF and EU high-risk lists for 209 jurisdictions in one view, with changes flagged as they land and linked to your checks.</p>
            <div className="pl-stats">
              <div><b>209</b><span>jurisdictions</span></div>
              <div><b>FATF</b><span>and EU lists</span></div>
            </div>
            <a href="/platform/">Explore the platform →</a>
          </article>
        </div>
      </div>
    </section>
  );
}
