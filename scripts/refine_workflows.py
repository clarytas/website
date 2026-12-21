import sys, pathlib, json
ROOT = pathlib.Path(sys.argv[1])

def block_end(lines, start):
    """index of the line that closes the element opened at lines[start] (div or section)."""
    tag = 'section' if '<section' in lines[start] else 'div'
    depth = 0
    for i in range(start, len(lines)):
        l = lines[i]
        depth += l.count('<' + tag) - l.count('</' + tag + '>')
        if depth == 0 and i > start or (depth == 0 and l.strip().endswith('</' + tag + '>')):
            return i
    raise SystemExit('no end')

def wf(steps, label, indent):
    js = json.dumps(steps, ensure_ascii=False)
    return [indent + f'<Workflow label={json.dumps(label)} steps={{{js}}} />']

def add_import(text):
    if 'components/Workflow' in text: return text
    lines = text.split('\n')
    idx = [j for j, l in enumerate(lines[:20]) if l.startswith('import') or l.startswith('"use client"')]
    lines.insert(idx[-1] + 1 if idx else 0, 'import Workflow from "@/components/Workflow";')
    return '\n'.join(lines)

# Homepage: the four numbered features become a workflow strip
f = ROOT / 'components/pages/MainContent.tsx'
L = f.read_text().split('\n')
s = next(i for i, l in enumerate(L) if 'Direct database access' in l)
s = max(i for i in range(s) if L[i].strip() == '<section')
e = block_end(L, s)
L[s:e + 1] = ['      <section className="wf-sec" aria-label="How a Clarytas check works">',
              '        <div className="wrap" style={{ paddingTop: "64px", paddingBottom: "64px" }}>'] + wf([
    {"icon": "search", "title": "Query the records", "text": "Litigation, sanctions, PEP and corporate registries, not just web mentions."},
    {"icon": "link", "title": "Connect the findings", "text": "Claire links people, companies and events into one subject file."},
    {"icon": "check", "title": "Verify with an analyst", "text": "Compliance professionals review findings before they reach you."},
    {"icon": "doc", "title": "Deliver a sourced report", "text": "Numbered footnotes link every claim to its source."},
], "How a Clarytas check works", '          ') + ['        </div>', '      </section>']
f.write_text(add_import('\n'.join(L)))

# Platform: "Five steps, one subject file"
f = ROOT / 'components/pages/PlatformContent.tsx'
L = f.read_text().split('\n')
h = next(i for i, l in enumerate(L) if 'Five steps, one subject file' in l)
s = next(i for i in range(h, len(L)) if L[i].strip().startswith('<div style={{ display: "flex", flexWrap: "wrap"'))
e = block_end(L, s)
L[s:e + 1] = wf([
    {"icon": "search", "title": "Search", "text": "Enter a company or person"},
    {"icon": "link", "title": "Cross-check", "text": "AI queries every source in parallel"},
    {"icon": "check", "title": "Verify", "text": "A certified analyst confirms findings"},
    {"icon": "doc", "title": "Report", "text": "Sourced report, ready to file"},
    {"icon": "bell", "title": "Monitor", "text": "Alerts when anything changes"},
], "Five steps, one subject file", '          ')
f.write_text(add_import('\n'.join(L)))

# Partners: "From first call to first client"
f = ROOT / 'components/pages/PartnersContent.tsx'
L = f.read_text().split('\n')
h = next(i for i, l in enumerate(L) if 'From first call to first client' in l)
s = next(i for i in range(h, len(L)) if L[i].strip().startswith('<div style={{ display: "flex", flexWrap: "wrap"'))
e = block_end(L, s)
L[s:e + 1] = wf([
    {"icon": "user", "title": "Apply", "text": "Tell us about your firm, your clients and the programme that fits."},
    {"icon": "gear", "title": "Get set up", "text": "We agree terms, train your team and give you partner access to the platform."},
    {"icon": "grow", "title": "Grow together", "text": "Joint pitches, co-branded material and a named partner manager."},
], "From first call to first client", '          ')
f.write_text(add_import('\n'.join(L)))

css = ROOT / 'app/globals.css'
css.write_text(css.read_text() + '''
/* ---- Workflow steps ---- */
.wf-sec{border-top:1px solid rgba(27,58,107,.08);border-bottom:1px solid rgba(27,58,107,.08);background:#FFFFFF}
.wf{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:28px;list-style:none;margin:0;padding:0}
.wf-line{position:absolute;top:27px;left:calc(50% / var(--n));right:calc(50% / var(--n));height:2px;background:linear-gradient(90deg,rgba(31,91,255,.18),rgba(14,165,200,.35),rgba(31,91,255,.18));overflow:hidden;border-radius:2px}
.wf-pulse{position:absolute;top:0;left:-20%;width:20%;height:2px;background:linear-gradient(90deg,transparent,#1F5BFF,#22B8D6,transparent);animation:wfpulse 4.8s cubic-bezier(.45,0,.25,1) infinite}
@keyframes wfpulse{to{left:100%}}
.wf-step{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.wf-node{width:56px;height:56px;border-radius:50%;background:#FFFFFF;border:1px solid rgba(31,91,255,.28);color:#1F5BFF;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(31,91,255,.12);margin-bottom:8px;position:relative;z-index:1;animation:wfnode 4.8s ease-in-out infinite;animation-delay:calc(var(--i) * 4.8s / var(--n))}
@keyframes wfnode{0%,100%{box-shadow:0 8px 24px rgba(31,91,255,.12);border-color:rgba(31,91,255,.28)}12%{box-shadow:0 0 0 6px rgba(31,91,255,.10),0 10px 30px rgba(31,91,255,.25);border-color:#1F5BFF}}
.wf-title{font-weight:600;font-size:16.5px;color:#0B1736}
.wf-text{font-size:14px;line-height:1.55;color:#475569;max-width:250px}
@media (max-width:760px){.wf{grid-template-columns:1fr;gap:22px}.wf-line{left:27px;right:auto;top:28px;bottom:28px;width:2px;height:auto;background:linear-gradient(180deg,rgba(31,91,255,.18),rgba(14,165,200,.35),rgba(31,91,255,.18))}.wf-pulse{display:none}.wf-step{display:grid;grid-template-columns:56px 1fr;column-gap:16px;align-items:start;text-align:left}.wf-node{grid-row:span 2;margin:0}.wf-text{max-width:none}}
''')
