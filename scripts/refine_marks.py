"""Light variant: replace dash list markers with a small check mark, drop the hero 'AI DUE DILIGENCE · LIVE' pill."""
import re, glob, sys
root = sys.argv[1] if len(sys.argv) > 1 else "."
MK = '<span className="mk" aria-hidden="true" />'
pat = re.compile(r'<span\s+style=\{\{\s*color:\s*"[^"]+"\s*\}\}(?:\s+aria-hidden="true")?>\s*—\s*</span>')
n = 0
for f in glob.glob(f"{root}/components/**/*.tsx", recursive=True) + glob.glob(f"{root}/app/**/*.tsx", recursive=True):
    s = open(f).read()
    s2, k = pat.subn(MK, s)
    if f.endswith("MainContent.tsx"):
        i = s2.find("AI DUE DILIGENCE · LIVE")
        if i > 0:
            a = s2.rfind("\n            <span", 0, i)
            b = s2.find("</span>", i) + len("</span>")
            s2 = s2[:a] + s2[b:]
            k += 1
    if k:
        open(f, "w").write(s2); n += k
print("refine_marks:", n, "changes")
css = """
.mk{display:inline-block;flex:0 0 18px;width:18px;height:18px;margin-top:2px;border-radius:50%;background:rgba(31,91,255,.10) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M5.2 9.3l2.4 2.4 5-5.2' fill='none' stroke='%231F5BFF' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat}
.navyband .mk{background-color:rgba(94,227,245,.14);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M5.2 9.3l2.4 2.4 5-5.2' fill='none' stroke='%235EE3F5' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
"""
g = f"{root}/app/globals.css"
s = open(g).read()
if ".mk{" not in s:
    open(g, "a").write(css)

# homepage: replace the two text strips with a running logo band
mc = f"{root}/components/pages/MainContent.tsx"
s = open(mc).read()
a = s.find('<section className="sources" aria-label="Selected integrated sources">')
b = s.find('<section className="wf-sec"')
if a > 0 and b > a:
    s = s[:a] + "<LogoMarquee />\n      " + s[b:]
    s = s.replace('import Workflow from "@/components/Workflow";', 'import Workflow from "@/components/Workflow";\nimport LogoMarquee from "@/components/LogoMarquee";', 1)
    open(mc, "w").write(s)
    print("refine_marks: logo marquee")
css2 = """
.lm{border-top:1px solid rgba(27,58,107,.10);border-bottom:1px solid rgba(27,58,107,.10);background:#FFFFFF;padding:26px 0 30px}
.lm-l{margin:0 0 16px;text-align:center;font-size:13px;letter-spacing:.04em;color:#64748B}
.lm-view{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.lm-track{display:flex;width:max-content;animation:lm-run 38s linear infinite}
.lm:hover .lm-track{animation-play-state:paused}
.lm-row{display:flex;align-items:center;gap:72px;margin:0;padding:0 36px;list-style:none}
.lm-row li{display:flex;align-items:center;height:40px;white-space:nowrap}
.lm-row img{display:block;width:auto;max-width:180px;object-fit:contain;filter:grayscale(1);opacity:.72;transition:filter .2s,opacity .2s}
.lm-row li:hover img{filter:none;opacity:1}
.lm-word{font-size:22px;font-weight:600;letter-spacing:-.02em;color:#334155;opacity:.78}
@keyframes lm-run{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.lm-track{animation:none;flex-wrap:wrap;width:auto;justify-content:center}.lm-row[aria-hidden]{display:none}}
"""
s = open(g).read()
if ".lm{" not in s:
    open(g, "a").write(css2)

# About: small group logos in the corner of "Three companies, one standard" cards
import os
ab = f"{root}/components/pages/AboutContent.tsx"
s = open(ab).read()
s = s.replace("Part of Clarytas Group. One-line description to confirm.", "Detect. Explain. Report. Part of Clarytas Group.")
CO = {"Clarytas": "/brand/clarytas-mark.png", "Vector": "/logos/vector.png", "Academia OSINT": "/logos/academia-osint.svg"}
for name, src in CO.items():
    if not os.path.exists(f"{root}/public{src}"):
        continue
    h3 = re.compile(r'(<h3 style=\{\{ margin: "0", fontSize: "19px"[^>]*>\s*' + re.escape(name) + r'\s*</h3>)')
    s = h3.sub(lambda m: f'<img className="co-logo" src="{src}" alt="" />\n              ' + m.group(1), s, count=1)
open(ab, "w").write(s)
s = open(g).read()
if ".co-logo" not in s:
    open(g, "a").write(".card:has(> .co-logo){position:relative}\n.co-logo{position:absolute;top:24px;right:24px;height:28px;width:auto;max-width:78px;object-fit:contain;opacity:.9}\n.co-logo[src$='academia-osint.svg']{height:36px;top:20px;right:20px}\n")

# frame loose text: lists with check marks and info-page text blocks become cards
s = open(g).read()
if "/* framed2 */" not in s:
    open(g, "a").write("""/* framed2 */
ul:has(> li > .mk){background:#FFFFFF;border:1px solid rgba(27,58,107,.12);border-radius:18px;padding:28px 30px!important;box-shadow:0 1px 2px rgba(11,23,54,.04)}
[style*="border:1px"] ul:has(> li > .mk),.card ul:has(> li > .mk),.navyband ul:has(> li > .mk){background:none;border:0;border-radius:0;padding:0!important;box-shadow:none}
.ip-text{background:#FFFFFF;border:1px solid rgba(27,58,107,.12);border-radius:18px;padding:28px 30px;box-shadow:0 1px 2px rgba(11,23,54,.04)}
.ip-texts{gap:20px!important}
@media (min-width:900px){ul:has(> li:nth-child(6) > .mk):not([style*="border:1px"] ul){display:grid!important;grid-template-columns:1fr 1fr;column-gap:40px}}
""")

# platform pillars: Claire AI, SEC filings, Regulatory Map (home after logo band, Platform after hero)
s = open(mc).read()
if "<Pillars" not in s:
    s = s.replace('<section id="report"', '<Pillars />\n      <section id="report"', 1)
    s = s.replace('import LogoMarquee from "@/components/LogoMarquee";', 'import LogoMarquee from "@/components/LogoMarquee";\nimport Pillars from "@/components/Pillars";', 1)
    open(mc, "w").write(s)
pc = f"{root}/components/pages/PlatformContent.tsx"
s = open(pc).read()
if "<Pillars" not in s:
    j = s.find("What every check covers")
    i = s.rfind("<section", 0, j)
    s = s[:i] + "<Pillars />\n      " + s[i:]
    if "\nimport " in s or s.startswith("import") or s.startswith('"use client"'):
        lines = s.split("\n"); k = max([j for j, l in enumerate(lines[:20]) if l.startswith("import ") or l.startswith('"use client"')] or [-1])
        lines.insert(k + 1, 'import Pillars from "@/components/Pillars";'); s = "\n".join(lines)
    else:
        s = 'import Pillars from "@/components/Pillars";\n' + s
    open(pc, "w").write(s)
s = open(g).read()
if "/* pillars */" not in s:
    open(g, "a").write("""/* pillars */
.pl{padding:88px 0 88px;border-top:1px solid rgba(27,58,107,.08);background:linear-gradient(180deg,#F7F9FC,#FFFFFF)}
.pl-h{margin:12px 0 12px;font-size:clamp(28px,3vw,38px);font-weight:300;letter-spacing:-.03em;color:#0B1736;line-height:1.08}
.pl-lead{max-width:640px;margin:0 0 36px;color:#475569;font-size:16px;line-height:1.6}
.pl-grid{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:18px}
@media (max-width:1000px){.pl-grid{grid-template-columns:1fr}}
.pl-card{display:flex;flex-direction:column;gap:12px;padding:30px;background:#FFFFFF;border:1px solid rgba(27,58,107,.12);border-radius:22px;box-shadow:0 1px 2px rgba(11,23,54,.04),0 18px 40px -28px rgba(11,23,54,.25)}
.pl-card h3{margin:0;font-size:21px;font-weight:600;letter-spacing:-.015em;color:#0B1736}
.pl-card p{margin:0;color:#475569;font-size:15px;line-height:1.6}
.pl-card a{margin-top:auto;padding-top:6px;color:#2457E8;font-size:14.5px;font-weight:500}
.pl-ic{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;background:rgba(31,91,255,.08);color:#1F5BFF;font:600 12px/1 var(--font-mono),monospace;letter-spacing:.06em}
.pl-tags{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 0;padding:0;list-style:none}
.pl-tags li{padding:6px 11px;border-radius:999px;background:#F1F5FB;border:1px solid rgba(27,58,107,.10);color:#334155;font-size:12.5px}
.pl-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
.pl-stats div{padding:12px 14px;border-radius:14px;background:#F1F5FB;border:1px solid rgba(27,58,107,.10)}
.pl-stats b{display:block;font-size:22px;font-weight:600;color:#0B1736;letter-spacing:-.02em}
.pl-stats span{font-size:12.5px;color:#64748B}
.pl-txt{display:flex;flex-direction:column;gap:12px;flex:1}
.pl-ai{background:radial-gradient(120% 90% at 50% 0%,rgba(31,91,255,.07),transparent 60%),#FFFFFF}
.pl-viz{position:relative;height:250px;margin:-4px 0 6px}
.pl-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 18px;border-radius:20px;background:#FFFFFF;border:1px solid rgba(31,91,255,.25);box-shadow:0 0 0 8px rgba(31,91,255,.06),0 12px 30px -12px rgba(31,91,255,.45)}
.pl-core img{width:30px;height:30px;object-fit:contain}
.pl-core span{font-size:13px;font-weight:600;color:#0B1736}
.pl-src{position:absolute;left:50%;top:50%;width:0;height:0;transform:rotate(var(--a))}
.pl-ray{position:absolute;left:0;top:-1px;width:118px;height:2px;background:linear-gradient(90deg,rgba(31,91,255,.05),rgba(31,91,255,.35));overflow:hidden}
.pl-ray::after{content:"";position:absolute;top:0;left:-30%;width:30%;height:100%;background:linear-gradient(90deg,transparent,#22B8D6,transparent);animation:pl-pulse 2.8s linear infinite;animation-delay:var(--d)}
.pl-src b{position:absolute;left:118px;top:0;transform:rotate(calc(-1 * var(--a))) translate(-50%,-50%);transform-origin:0 0;white-space:nowrap;padding:5px 10px;border-radius:999px;background:#FFFFFF;border:1px solid rgba(27,58,107,.14);font-size:11.5px;font-weight:600;color:#1B3A6B;box-shadow:0 4px 12px -6px rgba(11,23,54,.25)}
@keyframes pl-pulse{from{left:-30%}to{left:100%}}
@media (prefers-reduced-motion:reduce){.pl-ray::after{animation:none;display:none}}
@media (max-width:560px){.pl-ray{width:84px}.pl-src b{left:84px;font-size:10.5px}}
""")
