import sys, pathlib, re
ROOT = pathlib.Path(sys.argv[1]); DARK = pathlib.Path('/root/clarytas-web')
f = ROOT/'components/pages/MainContent.tsx'
L = f.read_text().split('\n'); D = (DARK/'components/pages/MainContent.tsx').read_text().split('\n')
def sec_range(lines, sid):
    s = next(i for i,l in enumerate(lines) if f'<section id="{sid}"' in l)
    e = next(i for i in range(s, len(lines)) if lines[i].strip() == '</section>')
    return s, e
# 1) navy band for service levels: take the dark original block
ls, le = sec_range(L, 'levels'); ds, de = sec_range(D, 'levels')
dark = D[ds:de+1]
dark[0] = '      <section id="levels" className="navyband" style={{ background: "#0B1736" }}>'
L[ls:le+1] = dark
# 2) CEE section after industries
CEE = '''      <section id="cee" className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap split2" style={{ paddingTop: "96px", paddingBottom: "96px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
            <span className="eyebrow">Central &amp; Eastern Europe</span>
            <h2 style={{ margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "400", letterSpacing: "-0.035em", color: "#0B1736" }}>
              Global research.
              <br />
              <span style={{ color: "#2457E8" }}>Regional expertise.</span>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#475569", maxWidth: "520px" }}>
              Based in Bucharest, our team brings local-language and source knowledge to cross-border due diligence,
              with particular experience in Central and Eastern Europe.
            </p>
            <a href="/contact/" className="btn-primary">Discuss regional research ↗</a>
          </div>
          <div className="panel" role="table" aria-label="Regional focus">
            <div className="panel-head">Regional focus</div>
            {[
              ["Romania", "Home market"],
              ["Moldova", "Romanian and Russian sources"],
              ["Central Europe", "Cross-border structures"],
              ["The Balkans", "Data-scarce jurisdictions"],
            ].map(([a, b]) => (
              <div key={a} className="panel-row" role="row">
                <strong role="cell">{a}</strong>
                <span role="cell">{b}</span>
              </div>
            ))}
            <div className="panel-foot">Source availability varies by country and record type.</div>
          </div>
        </div>
      </section>'''
s, e = sec_range(L, 'industries'); L[e+1:e+1] = CEE.split('\n')
# 3) integrated-sources strip right after the hero (before the 4-feature strip)
hero_end = next(i for i,l in enumerate(L) if l.strip() == '</section>')
STRIP = '''      <section className="sources" aria-label="Selected integrated sources">
        <div className="wrap sources-in">
          <span className="sources-l">Selected integrated sources</span>
          <ul>
            <li>OpenCorporates</li>
            <li>PACER</li>
            <li>SEC EDGAR</li>
            <li>CourtListener</li>
            <li>ASIC</li>
          </ul>
          <a href="/integrations/">Data coverage →</a>
        </div>
      </section>'''
L[hero_end+1:hero_end+1] = STRIP.split('\n')
f.write_text('\n'.join(L))
css = ROOT/'app/globals.css'
css.write_text(css.read_text() + '''
/* ---- Light theme refinements ---- */
body{background:#FFFFFF}
.orb{opacity:.38}
main h2{letter-spacing:-.035em!important}
.alt{background:#F5F8FC}
.eyebrow{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#2457E8}
.btn-primary{background:#1F5BFF;color:#FFFFFF!important;font-size:15px;font-weight:600;padding:14px 24px;border-radius:999px;box-shadow:0 8px 24px rgba(31,91,255,.25);transition:background .2s,transform .2s}
.btn-primary:hover{background:#2457E8;transform:translateY(-1px)}
.split2{display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:center}
@media (max-width:860px){.split2{grid-template-columns:1fr}}
.panel{background:#FFFFFF;border:1px solid rgba(27,58,107,.12);border-radius:18px;box-shadow:0 24px 60px rgba(15,30,70,.08);overflow:hidden}
.panel-head{background:#EEF3FB;color:#1B3A6B;font-weight:600;font-size:14px;padding:14px 22px}
.panel-row{display:grid;grid-template-columns:1fr 1.3fr;gap:16px;padding:15px 22px;border-top:1px solid rgba(27,58,107,.08);font-size:14.5px}
.panel-row strong{color:#0B1736;font-weight:600}.panel-row span{color:#475569}
.panel-foot{background:#F5F8FC;color:#64748B;font-size:12.5px;padding:12px 22px;border-top:1px solid rgba(27,58,107,.08)}
.sources{border-top:1px solid rgba(27,58,107,.08);border-bottom:1px solid rgba(27,58,107,.08);background:#FFFFFF}
.sources-in{display:flex;align-items:center;gap:32px;padding-top:22px;padding-bottom:22px;flex-wrap:wrap}
.sources-l{font-size:13px;color:#64748B}
.sources ul{display:flex;gap:40px;list-style:none;margin:0 auto;padding:0;flex-wrap:wrap;justify-content:center}
.sources li{font-weight:600;font-size:16px;color:#334155;letter-spacing:-.01em}
.sources a{font-size:13.5px;color:#1F5BFF;font-weight:500}
.navyband{position:relative;color:#E8EEFA}
.navyband a{color:#A9C6FF}
.card{box-shadow:0 1px 2px rgba(15,30,70,.04)}
.card:hover{border-color:rgba(31,91,255,.35)!important;box-shadow:0 18px 40px rgba(15,30,70,.10)!important}
#report,#integrations,#resources{background:#F5F8FC}
''')
