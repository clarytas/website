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
