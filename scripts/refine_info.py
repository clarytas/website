import sys, pathlib, re
ROOT = pathlib.Path(sys.argv[1])

def insert_before_section_containing(path, needle, block, imp=None):
    f = ROOT / path; L = f.read_text().split('\n')
    i = next(i for i, l in enumerate(L) if needle in l)
    s = max(j for j in range(i) if L[j].lstrip().startswith('<section'))
    L[s:s] = block.split('\n')
    t = '\n'.join(L)
    if imp and imp not in t:
        lines = t.split('\n'); idx = [j for j, l in enumerate(lines[:20]) if l.startswith('import') or l.startswith('"use client"')]
        lines.insert(idx[-1] + 1 if idx else 0, imp); t = '\n'.join(lines)
    f.write_text(t)

# Service levels: interactive recommender before the FAQ/closing sections
insert_before_section_containing('components/pages/ServiceLevelsContent.tsx', 'Frequently asked' if 'Frequently asked' in (ROOT/'components/pages/ServiceLevelsContent.tsx').read_text() else '<Faq',
    '      <section className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>\n        <div className="wrap" style={{ paddingTop: "88px", paddingBottom: "88px" }}>\n          <LevelFinder />\n        </div>\n      </section>',
    'import LevelFinder from "@/components/LevelFinder";')

# Partners: relationships before "From first call to first client"
insert_before_section_containing('components/pages/PartnersContent.tsx', 'From first call to first client',
    '      <section className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>\n        <div className="wrap" style={{ paddingTop: "88px", paddingBottom: "88px" }}>\n          <Relationships />\n        </div>\n      </section>',
    'import Relationships from "@/components/Relationships";')

# Homepage: "Who we work with" strip after the integrated-sources strip
f = ROOT / 'components/pages/MainContent.tsx'; t = f.read_text()
strip = '''      <section className="sources" aria-label="Who we work with" style={{ borderTop: "0" }}>
        <div className="wrap sources-in">
          <span className="sources-l">Who we work with</span>
          <ul>
            <li>BDO GCI</li>
            <li>Maltego</li>
            <li>OSINT Moldova</li>
          </ul>
          <a href="/partners/#relationships">Our relationships →</a>
        </div>
      </section>'''
anchor = '          <a href="/integrations/">Data coverage →</a>\n        </div>\n      </section>'
assert anchor in t
t = t.replace(anchor, anchor.replace('/integrations/', '/platform/data-coverage/') + '\n' + strip, 1)
f.write_text(t)

# Sitemap: add the new pages
sm = ROOT / 'app/sitemap.ts'; s = sm.read_text()
if 'lib/info' not in s:
    s = 'import { INFO } from "@/lib/info";\n' + s
    s = re.sub(r'(return\s*\[)', r'\1\n    ...INFO.map((i) => ({ url: `${SITE.url}${i.path}/`, changeFrequency: "monthly" as const, priority: 0.7 })),\n    { url: `${SITE.url}/solutions/`, changeFrequency: "monthly" as const, priority: 0.8 },', s, count=1)
    sm.write_text(s)

css = ROOT / 'app/globals.css'
css.write_text(css.read_text() + '''
/* ---- Header / footer (light) ---- */
.hd{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.86);backdrop-filter:saturate(1.4) blur(14px);-webkit-backdrop-filter:saturate(1.4) blur(14px);border-bottom:1px solid rgba(27,58,107,.08)}
.hd-in{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:14px;padding-bottom:14px}
.hd-logo img{height:30px;width:auto;display:block}
.hd-nav{display:flex;align-items:center;gap:6px;font-size:14.5px}
.hd-top{display:flex;align-items:center;gap:6px;color:#334155;padding:10px 12px;border-radius:999px;transition:background .2s,color .2s}
.hd-top:hover,.dd:focus-within .hd-top{background:#F1F5FB;color:#0B1736}
.hd-top[aria-current="page"]{color:#1F5BFF}
.hd-menu{position:absolute;left:-12px;top:100%;margin-top:6px;width:340px;padding:8px;background:#FFFFFF;border:1px solid rgba(27,58,107,.1);border-radius:16px;box-shadow:0 24px 60px rgba(15,30,70,.14);flex-direction:column;gap:2px;z-index:50}
.hd-menu.wide{width:600px;display:none;grid-template-columns:1fr 1fr}
.dd:hover .hd-menu.wide,.dd:focus-within .hd-menu.wide{display:grid}
.dd::after{content:"";position:absolute;left:0;right:0;top:100%;height:10px}
.hd-item{display:flex;flex-direction:column;gap:1px;padding:10px 12px;border-radius:10px;color:#0B1736}
.hd-item b{font-weight:500;font-size:14px}.hd-item span{font-size:12.5px;color:#64748B}
.hd-item:hover,.hd-item[aria-current="page"]{background:#F1F5FB;color:#1F5BFF}
.hd-actions{display:flex;align-items:center;gap:6px;white-space:nowrap}
.hd-sign{font-size:14px;color:#0B1736;padding:12px 14px}
.hd-cta{background:#0B1736;color:#FFFFFF!important;font-size:14px;font-weight:600;padding:11px 18px;border-radius:999px}
.hd-cta:hover{background:#1F5BFF}
.hd-burger{width:44px;height:44px;margin-left:6px;border-radius:50%;border:1px solid rgba(27,58,107,.2);display:flex;align-items:center;justify-content:center;color:#0B1736}
.hd-mp{position:absolute;right:0;top:54px;width:280px;max-height:75vh;overflow:auto;padding:8px;display:flex;flex-direction:column;background:#FFFFFF;border:1px solid rgba(27,58,107,.12);border-radius:16px;box-shadow:0 30px 80px rgba(15,30,70,.18);z-index:60}
.hd-mp a{color:#0B1736!important}.hd-mg summary{cursor:pointer;padding:10px 12px;font-weight:600;color:#0B1736;list-style:none}.hd-mg a{padding-left:22px!important;font-size:14px!important}
@media (max-width:1080px){.hd-nav{display:none}.mnav{display:block}}
@media (max-width:620px){.hd-sign{display:none}}
.ft{border-top:1px solid rgba(27,58,107,.08);background:#F7F9FC;color:#475569}
.ft-in{display:grid;grid-template-columns:1.4fr repeat(5,1fr);gap:28px;padding-top:64px;padding-bottom:40px;font-size:14px}
@media (max-width:1000px){.ft-in{grid-template-columns:repeat(2,1fr)}}
.ft-brand{display:flex;flex-direction:column;gap:12px;line-height:1.6}.ft-brand img{height:26px;width:auto;align-self:flex-start}
.ft-brand a{color:#1F5BFF}
.ft-col{display:flex;flex-direction:column;gap:9px}.ft-col b{color:#0B1736;font-weight:600;margin-bottom:4px}.ft-col a{color:#475569}.ft-col a:hover{color:#1F5BFF}
.ft-bar{border-top:1px solid rgba(27,58,107,.08);padding-top:20px;padding-bottom:28px;font-family:var(--font-mono),monospace;font-size:12px;color:#64748B;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.ft-bar a{color:#64748B}
/* ---- Info pages ---- */
.ip-hero{position:relative;overflow:hidden;border-bottom:1px solid rgba(27,58,107,.08);background:linear-gradient(180deg,#F5F8FD,#FFFFFF)}
.ip-hero-in{position:relative;display:grid;grid-template-columns:1fr;gap:48px;padding-top:88px;padding-bottom:88px;align-items:center}
.ip-hero-in[data-panel="1"]{grid-template-columns:1.15fr 1fr}
@media (max-width:900px){.ip-hero-in[data-panel="1"]{grid-template-columns:1fr}}
.ip-hero-text{display:flex;flex-direction:column;gap:18px;align-items:flex-start;max-width:720px}
.ip-hero h1{margin:0;font-size:clamp(36px,5vw,56px);line-height:1.06;font-weight:400;letter-spacing:-.035em;color:#0B1736}
.ip-hero p{margin:0;font-size:18px;line-height:1.65;color:#475569}
.ip-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px}
.btn-ghost{border:1px solid rgba(27,58,107,.2);color:#0B1736!important;font-size:15px;font-weight:500;padding:13px 22px;border-radius:999px;background:#FFFFFF}
.btn-ghost:hover{border-color:#1F5BFF}
.tone-ok{color:#15803D!important;font-weight:500}.tone-warn{color:#B45309!important;font-weight:500}.tone-risk{color:#B42318!important;font-weight:500}.tone-info{color:#1F5BFF!important;font-weight:500}
.ip-body{display:flex;flex-direction:column;gap:80px;padding-top:88px;padding-bottom:96px}
.ip-h2{margin:0 0 8px;font-size:34px;line-height:1.12;font-weight:400;letter-spacing:-.03em;color:#0B1736}
.ip-intro{margin:0;color:#475569;font-size:16.5px;line-height:1.6;max-width:720px}
.ip-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:28px}
.ip-card{display:flex;flex-direction:column;gap:8px;padding:22px;border:1px solid rgba(27,58,107,.12);border-radius:16px;background:#FFFFFF;color:#475569;font-size:14.5px;line-height:1.55}
.ip-card b{color:#0B1736;font-weight:600;font-size:16.5px}.ip-card em{font-style:normal;color:#1F5BFF;font-size:14px;margin-top:auto}
.ip-lists{display:grid;grid-template-columns:repeat(var(--cols),1fr);gap:20px}
@media (max-width:860px){.ip-lists{grid-template-columns:1fr}}
.ip-list{padding:26px 28px;border:1px solid rgba(27,58,107,.12);border-radius:18px;background:#FFFFFF}
.ip-list h3,.ip-text h3{margin:0 0 14px;font-size:19px;font-weight:600;color:#0B1736;letter-spacing:-.01em}
.ip-list ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}
.ip-list li{position:relative;padding-left:26px;color:#334155;font-size:15px;line-height:1.5}
.ip-list li::before{content:"";position:absolute;left:0;top:6px;width:14px;height:14px;border-radius:50%;background:rgba(31,91,255,.12);box-shadow:inset 0 0 0 4px #FFFFFF;border:1.5px solid #1F5BFF;box-sizing:border-box}
.ip-texts{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px}
.ip-text p{margin:0;color:#475569;font-size:16px;line-height:1.7}
.ip-tablewrap{overflow-x:auto;margin-top:24px;border:1px solid rgba(27,58,107,.12);border-radius:16px;background:#FFFFFF}
.ip-table{width:100%;border-collapse:collapse;font-size:14.5px;min-width:640px}
.ip-table th,.ip-table td{text-align:left;padding:14px 18px;border-bottom:1px solid rgba(27,58,107,.08);vertical-align:top;line-height:1.5}
.ip-table thead th{background:#F5F8FC;color:#1B3A6B;font-weight:600;font-size:13px}
.ip-table tbody th{color:#0B1736;font-weight:600;white-space:nowrap}.ip-table td{color:#475569}
.ip-table tr:last-child th,.ip-table tr:last-child td{border-bottom:0}
.ip-faq{display:flex;flex-direction:column;border-top:1px solid rgba(27,58,107,.1)}
.ip-faq details{border-bottom:1px solid rgba(27,58,107,.1)}
.ip-faq summary{display:flex;justify-content:space-between;gap:20px;padding:20px 4px;font-size:17px;color:#0B1736;font-weight:500}
.ip-faq summary .pl{color:#1F5BFF;font-size:22px;line-height:1}
.ip-faq p{margin:0 4px 22px;color:#475569;font-size:15.5px;line-height:1.7;max-width:820px}
.ip-note{margin:0 0 20px;font-size:13.5px;color:#64748B;font-style:italic}
.ip-cases{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}
.ip-case{padding:26px 28px;border:1px solid rgba(27,58,107,.12);border-radius:18px;background:#FFFFFF;display:flex;flex-direction:column;gap:10px}
.ip-case h3{margin:0;font-size:20px;font-weight:500;color:#0B1736;letter-spacing:-.01em}
.ip-case dl{margin:6px 0 0;display:grid;gap:4px}.ip-case dt{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#1F5BFF;margin-top:10px}.ip-case dd{margin:0;color:#475569;font-size:14.5px;line-height:1.6}
.ip-related h2{margin:0 0 16px;font-size:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#64748B}
.ip-related>div{display:flex;flex-wrap:wrap;gap:10px}
.ip-rel{padding:12px 18px;border:1px solid rgba(27,58,107,.14);border-radius:999px;background:#FFFFFF;color:#0B1736;font-size:14.5px}
.ip-cta{border-top:1px solid rgba(27,58,107,.08);background:radial-gradient(60% 120% at 50% 100%,rgba(31,91,255,.10),transparent 70%),#F7F9FC;text-align:center}
.ip-cta .wrap{padding-top:96px;padding-bottom:96px;display:flex;flex-direction:column;align-items:center;gap:14px}
.ip-cta h2{margin:0;font-size:clamp(30px,4vw,44px);font-weight:300;letter-spacing:-.03em;color:#0B1736}.ip-cta h2 b{font-weight:600}
.ip-cta p{margin:0 0 8px;color:#475569}
/* ---- Ownership map ---- */
.om{display:grid;grid-template-columns:1.5fr 1fr;gap:24px;align-items:stretch}
@media (max-width:900px){.om{grid-template-columns:1fr}}
.om-map{position:relative;min-height:440px;border-radius:20px;background:radial-gradient(80% 80% at 50% 40%,rgba(31,91,255,.08),transparent 70%),#FFFFFF;border:1px solid rgba(27,58,107,.12);background-image:radial-gradient(rgba(27,58,107,.12) 1px,transparent 1.4px);background-size:18px 18px}
.om-map svg{position:absolute;inset:0;width:100%;height:100%}
.om-l{stroke:rgba(31,91,255,.45);stroke-width:.35;stroke-dasharray:1.2 1;vector-effect:non-scaling-stroke;stroke-width:1.5}
.om-l.hot{stroke:#E5484D;stroke-dasharray:none}
.om-tag{position:absolute;transform:translate(-50%,-50%);background:#FFFFFF;border:1px solid rgba(27,58,107,.14);border-radius:999px;padding:2px 8px;font-size:11.5px;color:#475569;font-family:var(--font-mono),monospace}
.om-node{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:flex-start;gap:1px;max-width:190px;text-align:left;padding:10px 14px;border-radius:14px;background:#FFFFFF;border:1px solid rgba(27,58,107,.16);box-shadow:0 10px 30px rgba(15,30,70,.08);cursor:pointer;font:inherit;transition:transform .2s,box-shadow .2s,border-color .2s}
.om-node b{font-size:13.5px;color:#0B1736;font-weight:600}.om-node span{font-size:11.5px;color:#64748B}
.om-node:hover{transform:translate(-50%,-52%)}
.om-node[aria-pressed="true"]{border-color:#1F5BFF;box-shadow:0 0 0 4px rgba(31,91,255,.12),0 14px 34px rgba(31,91,255,.18)}
.om-node.t-risk{border-color:rgba(229,72,77,.5)}.om-node.t-risk[aria-pressed="true"]{border-color:#E5484D;box-shadow:0 0 0 4px rgba(229,72,77,.14),0 14px 34px rgba(229,72,77,.18)}
.om-node.t-subject{background:#0B1736;border-color:#0B1736}.om-node.t-subject b{color:#FFFFFF}.om-node.t-subject span{color:#A7B5CF}
.om-card{padding:28px;border:1px solid rgba(27,58,107,.12);border-radius:20px;background:#FFFFFF;display:flex;flex-direction:column;gap:8px}
.om-card h3{margin:4px 0 0;font-size:22px;font-weight:500;color:#0B1736}.om-card p{margin:0;color:#475569;font-size:15px;line-height:1.6}
.om-role{color:#1F5BFF!important;font-weight:500}.om-src{font-family:var(--font-mono),monospace;font-size:12.5px!important;color:#64748B!important;margin-top:6px!important}
.om-note{font-size:12.5px!important;color:#64748B!important;font-style:italic;margin-top:auto!important;padding-top:12px}
@media (max-width:640px){.om-map{min-height:520px}.om-node{max-width:140px;padding:8px 10px}}
/* ---- Level finder ---- */
.lf{display:grid;grid-template-columns:1.1fr 1fr;gap:24px}
@media (max-width:860px){.lf{grid-template-columns:1fr}}
.lf-form{display:flex;flex-direction:column;gap:16px;padding:32px;border:1px solid rgba(27,58,107,.12);border-radius:20px;background:#FFFFFF}
.lf-form h2{margin:0 0 4px;font-size:30px;font-weight:400;letter-spacing:-.03em;color:#0B1736}
.lf-q{display:flex;flex-direction:column;gap:6px;font-size:14px;color:#334155;font-weight:500}
.fi{background:#FFFFFF!important;color:#0B1736!important;border-color:rgba(27,58,107,.22)!important}
.lf-out{padding:32px;border-radius:20px;border:1px dashed rgba(27,58,107,.25);background:#F7F9FC;display:flex;flex-direction:column;gap:12px;justify-content:center;transition:background .3s,border-color .3s}
.lf-out.on{border-style:solid;border-color:rgba(31,91,255,.35);background:linear-gradient(180deg,#FFFFFF,#F3F7FF);box-shadow:0 20px 50px rgba(31,91,255,.10);justify-content:flex-start;align-items:flex-start}
.lf-out h3{margin:0;font-size:28px;font-weight:500;color:#0B1736;letter-spacing:-.02em}.lf-out p{margin:0;color:#475569;line-height:1.6}
.lf-out ul{list-style:none;margin:4px 0 10px;padding:0;display:flex;flex-direction:column;gap:8px}
.lf-out li{padding-left:28px;position:relative;font-size:15px}.lf-out li.y{color:#0B1736}.lf-out li.n{color:#94A3B8}
.lf-out li.y::before{content:"✓";position:absolute;left:0;color:#15803D;font-weight:700}.lf-out li.n::before{content:"○";position:absolute;left:0;color:#94A3B8}
.lf-wait{color:#64748B!important;font-size:15px}
/* ---- Relationships / founders ---- */
.rel-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:24px}
.rel-card{padding:24px;border:1px solid rgba(27,58,107,.12);border-radius:18px;background:#FFFFFF;display:flex;flex-direction:column;gap:6px}
.rel-card b{font-size:20px;color:#0B1736;font-weight:600;letter-spacing:-.01em}.rel-card p{margin:0;color:#475569;font-size:14.5px;line-height:1.6}
.rel-kind{font-family:var(--font-mono),monospace;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#1F5BFF}
.fd{display:flex;flex-direction:column;gap:48px}
.fd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px}
.fd-card{margin:0;display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:start;padding:22px;border:1px solid rgba(27,58,107,.12);border-radius:20px;background:#FFFFFF}
.fd-card img{width:150px;height:150px;border-radius:16px;object-fit:cover}
.fd-card b{display:block;font-size:20px;color:#0B1736;font-weight:600}.fd-role{display:block;color:#1F5BFF;font-size:14px;margin:2px 0 10px}.fd-card p{margin:0;color:#475569;font-size:15px;line-height:1.6}
@media (max-width:520px){.fd-card{grid-template-columns:1fr}.fd-card img{width:100%;height:auto}}
.fd-beliefs{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;padding:32px;border-radius:20px;background:#0B1736;color:#C9D4E6}
.fd-beliefs p{margin:10px 0 0;font-size:17px;line-height:1.7}.fd-beliefs .eyebrow{color:#7FB2FF}
.fd-beliefs ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.fd-beliefs li{padding:12px 16px;border:1px solid rgba(160,190,255,.18);border-radius:12px;color:#FFFFFF;font-size:15.5px}
@media (max-width:760px){.fd-beliefs{grid-template-columns:1fr}}
''')
