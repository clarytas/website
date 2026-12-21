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
