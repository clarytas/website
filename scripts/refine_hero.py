import sys, pathlib, re
ROOT = pathlib.Path(sys.argv[1])
h = ROOT/'lib/home/useHomeAnimations.ts'; t = h.read_text()
t = t.replace('import { REG_STEPS, BASE_RISK } from "./regwatch";', 'import { REG_STEPS, BASE_RISK } from "./regwatch";\nimport { startScene } from "./heroScene";')
t = re.sub(r'function buildFingerprint\(\).*?(?=type GlobeOpt)', '', t, flags=re.S)
t = t.replace('    const base = buildFingerprint();\n', '    const scene = fp.current ? startScene(fp.current, reduce, () => {}) : null;\n')
t = t.replace('    if (fp.current) drawFingerprint(fp.current, base, t);\n', '')
t = re.sub(r'      if \(!s\.fpPaused && fp\.current\) \{\n        t \+= 0\.018;\n        drawFingerprint\(fp\.current, base, t\);\n      \}\n', '', t)
t = t.replace('    let t = 0;\n', '')
t = t.replace('      alive = false;\n      window.clearInterval(timer);', '      alive = false;\n      scene?.destroy();\n      window.clearInterval(timer);')
assert 'drawFingerprint' not in t and 'startScene(fp.current' in t and 'scene?.destroy' in t
h.write_text(t)
m = ROOT/'components/pages/MainContent.tsx'; L = m.read_text().split('\n')
# drop the static fingerprint image
i = next(i for i,l in enumerate(L) if 'src="/brand/fingerprint.webp"' in l)
s = max(j for j in range(i) if L[j].strip() == '<img'); e = next(j for j in range(i, len(L)) if L[j].strip() == '/>')
del L[s:e+1]
# drop the "FIG. 01 · IDENTITY SCAN" label and pause button
i = next(i for i,l in enumerate(L) if 'FIG. 01' in l)
s = max(j for j in range(i) if L[j].strip() == '<div'); e = next(j for j in range(i, len(L)) if L[j].strip() == '</div>')
del L[s:e+1]
m.write_text('\n'.join(L))
css = ROOT/'app/globals.css'; c = css.read_text()
c = c.replace('radial-gradient(560px circle at var(--mx,-999px) var(--my,-999px),rgba(31,91,255,.16),transparent 70%)', 'radial-gradient(620px circle at var(--mx,-999px) var(--my,-999px),rgba(31,91,255,.21),transparent 70%)')
c = c.replace('rgba(14,165,200,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,200,.22) 1px', 'rgba(14,165,200,.30) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,200,.30) 1px')
c = c.replace('mask-image:radial-gradient(240px circle', 'mask-image:radial-gradient(280px circle')
css.write_text(c)
