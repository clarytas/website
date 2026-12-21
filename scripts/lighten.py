import re, sys, pathlib
ROOT = pathlib.Path(sys.argv[1])
INK = "#0B1736"
BLUEBG = re.compile(r'background\w*\s*:\s*"?[^";\n]*(#1F5BFF|#2F7BFF|#2457E8|#5E8BFF|#E5484D|#22C55E|#C0392B|#F59E0B|#0B1736|#1E3266|#0E1A3A)', re.I)
SIMPLE = {
 "#03081A": "#F7F9FC", "#070D22": "#FFFFFF", "#081026": "#FFFFFF", "#0B1430": "#EEF3FB", "#18254D": "#DCE5F3",
 "#E8EEFA": INK, "#C9D4E6": "#334155", "#A7B5CF": "#475569", "#B7C4DD": "#475569",
 "#8FA0C2": "#64748B", "#8D9DBB": "#64748B", "#7F93B8": "#64748B", "#A9C6FF": "#1F5BFF",
 "#8FB6FF": "#1F5BFF", "#6F82A6": "#64748B", "#FFB4B4": "#DC2626", "#DDF7FB": "#0E7490", "#CFE0FF": "#1B3A6B",
 "#C4A8FF": "#7C3AED", "#C3CEE3": "#334155", "#A9BCDD": "#475569", "#9FB4D8": "#475569", "#7FB2FF": "#1F5BFF", "#6F86C4": "#475569",
 "#6EE7A0": "#15803D", "#FF9A9A": "#DC2626", "#FBBF4B": "#B45309", "#A98BEB": "#7C3AED", "#E86B6B": "#DC2626",
}
def rgba_map(m):
    r,g,b,a = m.group(1), m.group(2), m.group(3), m.group(4)
    key=(r.strip(),g.strip(),b.strip())
    if key in [("160","190","255"),("130","165","255"),("110","165","255")]: return f"rgba(27,58,107,{a})"
    if key==("94","227","245"): return f"rgba(14,165,200,{a})"
    if key==("255","255","255") and a.strip() in (".02",".03","0.02","0.03"): return "#FFFFFF"
    if key==("12","22","50"): return f"rgba(255,255,255,.85)"
    if key==("8","14","36"): return f"rgba(255,255,255,{a})"
    if key==("3","8","26"): return f"rgba(247,249,252,{a})"
    if key==("0","0","0") and a.strip() in (".45",".5"): return "rgba(15,30,70,.12)"
    return m.group(0)
RGBA = re.compile(r'rgba\((\s*\d+),(\s*\d+),(\s*\d+),([^)]*)\)')
def fix_obj(s):
    # s = inside of a style object / css rule
    # inverted pill buttons (white bg + dark text) become navy pills with white text
    if re.search(r'background\s*:\s*"?#FFFFFF', s, re.I) and re.search(r'\bcolor\s*:\s*"?#03081A', s, re.I):
        s = re.sub(r'(background\s*:\s*"?)#FFFFFF', r'\1'+INK, s, flags=re.I)
        s = re.sub(r'(\bcolor\s*:\s*"?)#03081A', r'\1#FFFFFF', s, flags=re.I)
        return s
    dark_bg = bool(BLUEBG.search(s))
    if not dark_bg:
        s = re.sub(r'(\bcolor\s*:\s*"?)#FFFFFF', r'\1'+INK, s, flags=re.I)
    s = re.sub(r'(\bcolor\s*:\s*"?)#5EE3F5', r'\1#0891B2', s, flags=re.I)
    return s
def process(text, css=False):
    if css:
        text = re.sub(r'\{[^{}]*\}', lambda m: fix_obj(m.group(0)), text)
    else:
        text = re.sub(r'style=\{\s*\{[^{}]*\}', lambda m: fix_obj(m.group(0)), text, flags=re.S)
        text = re.sub(r'const \w+(?:: [\w.]+)? = \{[^{}]*\}', lambda m: fix_obj(m.group(0)), text, flags=re.S)
        text = re.sub(r'(const \w+: CSSProperties = \{.*?\};)', lambda m: fix_obj(m.group(0)), text, flags=re.S)
    for k,v in SIMPLE.items():
        text = re.sub(re.escape(k)+r'(?![0-9A-Fa-f])', v, text, flags=re.I)
    text = RGBA.sub(rgba_map, text)
    text = re.sub(r'#5EE3F5', '#22B8D6', text, flags=re.I)  # decorative cyan, a bit deeper on white
    return text
files = list((ROOT/"components").rglob("*.tsx")) + list((ROOT/"lib").rglob("*.ts")) + list((ROOT/"app").rglob("*.tsx"))
for f in files:
    t=f.read_text(); n=process(t)
    if n!=t: f.write_text(n)
hdr=ROOT/'components/Header.tsx'; hdr.write_text(hdr.read_text().replace('active ? "#FFFFFF"','active ? "'+INK+'"'))
css=ROOT/"app/globals.css"; t=css.read_text(); t=process(t, css=True)
t=t.replace("a:hover{color:#FFFFFF}","a:hover{color:"+INK+"}").replace(".nav a:hover{color:#FFFFFF}",".nav a:hover{color:"+INK+"}")
t=t.replace("linear-gradient(110deg,#FFFFFF 30%,#1F5BFF 45%,#22B8D6 55%,#FFFFFF 70%)","linear-gradient(110deg,"+INK+" 30%,#1F5BFF 45%,#22B8D6 55%,"+INK+" 70%)")
css.write_text(t)
for f in files:
    t=f.read_text()
    if "clarytas-logo.png" in t: f.write_text(t.replace("/brand/clarytas-logo.png","/brand/clarytas-logo-dark.png"))
