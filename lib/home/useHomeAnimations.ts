"use client";
// Canvas animations on the homepage: the fingerprint scan in the hero and the two globes
// (small globe in the sample report, big globe in "Regulatory Map & Watch").
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { REG_STEPS, BASE_RISK } from "./regwatch";

type Country = { n: string; rings: Float32Array[] };
const D = Math.PI / 180;

function buildFingerprint(): HTMLCanvasElement {
  const S = 1320;
  const b = document.createElement("canvas");
  b.width = S;
  b.height = S;
  const a = b.getContext("2d")!;
  a.fillStyle = "rgba(130,165,255,0.10)";
  for (let x = 30; x < S; x += 40) for (let y = 30; y < S; y += 40) a.fillRect(x, y, 2, 2);
  a.translate(S / 2, S / 2 + 20);
  a.rotate(-0.22);
  let sd = 7;
  const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;
  for (let k = 0; k < 40; k++) {
    const r = 18 + k * 10.5;
    const step = 6.4 / (r + 70);
    for (let th = -Math.PI; th < Math.PI; th += step) {
      let x = r * 0.86 * Math.sin(th);
      let y = -r * Math.cos(th);
      if (Math.cos(th) < 0) y *= 1 + Math.min(1.6, 260 / (r + 40));
      x += 30 * Math.sin(y / 130 + k * 0.04) + 12 * Math.cos(y / 61);
      y += 20 * Math.sin(x / 105 - k * 0.06);
      if ((x / 380) ** 2 + (y / 500) ** 2 > 1 || rnd() < 0.02) continue;
      const al = 0.55 + rnd() * 0.45;
      a.fillStyle = "rgba(110,165,255," + al.toFixed(2) + ")";
      a.beginPath();
      a.arc(x, y, 2.8 + rnd() * 1.6, 0, 6.3);
      a.fill();
    }
  }
  return b;
}

function drawFingerprint(c: HTMLCanvasElement, base: HTMLCanvasElement, t: number) {
  const g = c.getContext("2d")!;
  const S = 1320;
  g.clearRect(0, 0, S, S);
  g.drawImage(base, 0, 0);
  const y = S / 2 + 470 * Math.sin(t);
  g.save();
  g.globalCompositeOperation = "source-atop";
  const band = g.createLinearGradient(0, y - 140, 0, y);
  band.addColorStop(0, "rgba(94,227,245,0)");
  band.addColorStop(1, "rgba(94,227,245,0.95)");
  g.fillStyle = band;
  g.fillRect(0, y - 140, S, 140);
  g.restore();
  const gl = g.createLinearGradient(0, y - 70, 0, y);
  gl.addColorStop(0, "rgba(94,227,245,0)");
  gl.addColorStop(1, "rgba(94,227,245,0.18)");
  g.fillStyle = gl;
  g.fillRect(250, y - 70, 820, 70);
  g.fillStyle = "#5EE3F5";
  g.shadowColor = "#5EE3F5";
  g.shadowBlur = 18;
  g.fillRect(250, y, 820, 2);
  g.shadowBlur = 0;
  g.fillRect(246, y - 8, 4, 18);
  g.fillRect(1070, y - 8, 4, 18);
}

type GlobeOpt = { hi?: Record<string, string>; pins?: number[][]; col?: string; pulse?: number };

function drawGlobe(c: HTMLCanvasElement, world: Country[], lon0: number, lat0: number, opt: GlobeOpt) {
  const g = c.getContext("2d")!;
  const W = c.width, cx = W / 2, cy = W / 2, R = W * 0.43;
  const l0 = lon0 * D, p0 = lat0 * D, sp0 = Math.sin(p0), cp0 = Math.cos(p0);
  g.clearRect(0, 0, W, W);
  const halo = g.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.16);
  halo.addColorStop(0, "rgba(94,140,255,0.35)");
  halo.addColorStop(1, "rgba(94,140,255,0)");
  g.fillStyle = halo;
  g.fillRect(0, 0, W, W);
  const sea = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
  sea.addColorStop(0, "#24407F");
  sea.addColorStop(1, "#0C1838");
  g.fillStyle = sea;
  g.beginPath();
  g.arc(cx, cy, R, 0, 6.2832);
  g.fill();
  const P = (lam: number, phi: number): [number, number, number] => {
    const cl = Math.cos(phi), dl = lam - l0, cd = Math.cos(dl);
    let x = cl * Math.sin(dl), y = cp0 * Math.sin(phi) - sp0 * cl * cd;
    const v = sp0 * Math.sin(phi) + cp0 * cl * cd;
    if (v < 0) {
      const m = Math.hypot(x, y) || 1;
      x /= m;
      y /= m;
    }
    return [cx + R * x, cy - R * y, v];
  };
  g.strokeStyle = "rgba(160,190,255,0.08)";
  g.lineWidth = W / 900;
  for (let la = -60; la <= 60; la += 30) {
    g.beginPath();
    let f = true;
    for (let lo = -180; lo <= 180; lo += 4) {
      const q = P(lo * D, la * D);
      if (q[2] < 0) { f = true; continue; }
      if (f) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]);
      f = false;
    }
    g.stroke();
  }
  for (let lo = -180; lo < 180; lo += 30) {
    g.beginPath();
    let f = true;
    for (let la = -90; la <= 90; la += 4) {
      const q = P(lo * D, la * D);
      if (q[2] < 0) { f = true; continue; }
      if (f) g.moveTo(q[0], q[1]); else g.lineTo(q[0], q[1]);
      f = false;
    }
    g.stroke();
  }
  const hi = opt.hi || {}, pulse = opt.pulse || 0;
  g.lineWidth = W / 1400;
  g.strokeStyle = "rgba(12,24,56,0.9)";
  for (const ct of world) {
    let fill = BASE_RISK[ct.n] || "#6F86C4";
    if (hi[ct.n]) fill = hi[ct.n];
    g.beginPath();
    let any = false;
    for (const r of ct.rings) {
      let vis = false;
      const pts: [number, number, number][] = [];
      for (let i = 0; i < r.length; i += 2) {
        const q = P(r[i], r[i + 1]);
        if (q[2] >= 0) vis = true;
        pts.push(q);
      }
      if (!vis) continue;
      any = true;
      g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.closePath();
    }
    if (!any) continue;
    g.globalAlpha = hi[ct.n] ? 0.75 + 0.25 * pulse : BASE_RISK[ct.n] ? 0.85 : 0.55;
    g.fillStyle = fill;
    g.fill();
    g.globalAlpha = 1;
    g.stroke();
  }
  const shade = g.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.2, cx, cy, R * 1.02);
  shade.addColorStop(0, "rgba(255,255,255,0.10)");
  shade.addColorStop(0.6, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,10,0.45)");
  g.fillStyle = shade;
  g.beginPath();
  g.arc(cx, cy, R, 0, 6.2832);
  g.fill();
  for (const [lo, la] of opt.pins || []) {
    const q = P(lo * D, la * D);
    if (q[2] < 0.05) continue;
    const k = W / 520;
    g.strokeStyle = opt.col || "#5EE3F5";
    g.globalAlpha = 1 - pulse;
    g.lineWidth = 2 * k;
    g.beginPath();
    g.arc(q[0], q[1], (6 + 22 * pulse) * k, 0, 6.2832);
    g.stroke();
    g.globalAlpha = 1;
    g.fillStyle = "#FFFFFF";
    g.shadowColor = opt.col || "#5EE3F5";
    g.shadowBlur = 14 * k;
    g.beginPath();
    g.arc(q[0], q[1], 4.5 * k, 0, 6.2832);
    g.fill();
    g.shadowBlur = 0;
  }
}

const stepBase: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  textAlign: "left",
  width: "100%",
  padding: "14px 16px",
  borderRadius: "14px",
  cursor: "pointer",
  fontFamily: "inherit",
  transition: "background .4s, border-color .4s, opacity .4s",
};
const stepOn: CSSProperties = { ...stepBase, background: "rgba(94,227,245,.07)", border: "1px solid rgba(94,227,245,.55)", boxShadow: "0 0 0 3px rgba(94,227,245,.08)", opacity: 1 };
const stepOff: CSSProperties = { ...stepBase, background: "rgba(255,255,255,.02)", border: "1px solid rgba(160,190,255,.12)", opacity: 0.62 };

export function useHomeAnimations() {
  const [fpPaused, setFpPaused] = useState(false);
  const [rwPaused, setRwPaused] = useState(false);
  const [rwStep, setRwStep] = useState(0);
  const fp = useRef<HTMLCanvasElement | null>(null);
  const rgBig = useRef<HTMLCanvasElement | null>(null);
  const rgSmall = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ fpPaused: false, rwPaused: false, rwStep: 0, rwT0: 0, reduce: false });
  st.current.fpPaused = fpPaused;
  st.current.rwPaused = rwPaused;
  st.current.rwStep = rwStep;

  useEffect(() => {
    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    st.current.reduce = reduce;
    if (reduce) {
      setFpPaused(true);
      setRwPaused(true);
    }
    const base = buildFingerprint();
    let t = 0;
    let world: Country[] | null = null;
    const view = { lon: REG_STEPS[0].lon, lat: REG_STEPS[0].lat };
    let smallLon = 20;
    let alive = true;
    fetch("/data/world-110m.json")
      .then((r) => r.json())
      .then((raw: [string, number[][]][]) => {
        if (!alive) return;
        world = raw.map(([n, rings]) => ({ n, rings: rings.map((r) => Float32Array.from(r, (x) => x * D)) }));
      })
      .catch(() => {});
    if (fp.current) drawFingerprint(fp.current, base, t);
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const s = st.current;
      if (!s.fpPaused && fp.current) {
        t += 0.018;
        drawFingerprint(fp.current, base, t);
      }
      if (!world) return;
      const now = performance.now();
      if (!s.rwT0) s.rwT0 = now;
      let step = s.rwStep;
      if (!s.rwPaused && now - s.rwT0 > 5200) {
        s.rwT0 = now;
        step = (step + 1) % REG_STEPS.length;
        s.rwStep = step;
        setRwStep(step);
      }
      const cur = REG_STEPS[step];
      const dl = ((cur.lon - view.lon + 540) % 360) - 180;
      const k = s.rwPaused && s.reduce ? 1 : 0.06;
      view.lon += dl * k;
      view.lat += (cur.lat - view.lat) * k;
      const pulse = (now % 1800) / 1800;
      const hi: Record<string, string> = {};
      cur.hi.forEach((n) => (hi[n] = cur.col));
      if (rgBig.current) drawGlobe(rgBig.current, world, view.lon, view.lat, { hi, pins: cur.pins, col: cur.col, pulse: s.reduce ? 0.3 : pulse });
      if (!s.reduce) smallLon -= 0.35;
      if (rgSmall.current) drawGlobe(rgSmall.current, world, smallLon, 18, { pulse: 0 });
    }, 33);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);

  const go = useCallback((i: number) => () => {
    st.current.rwT0 = performance.now();
    setRwStep(i);
  }, []);

  const cur = REG_STEPS[rwStep];
  return {
    fpRef: fp,
    rgBigRef: rgBig,
    rgSmallRef: rgSmall,
    toggleFp: () => setFpPaused((p) => !p),
    fpIcon: fpPaused ? "▶" : "Ⅱ",
    fpLabel: fpPaused ? "Play fingerprint animation" : "Pause fingerprint animation",
    rwToggle: () => {
      st.current.rwT0 = performance.now();
      setRwPaused((p) => !p);
    },
    rwBtn: rwPaused ? "PLAY TOUR" : "PAUSE TOUR",
    rwLabel: rwPaused ? "Play the regulatory changes tour" : "Pause the regulatory changes tour",
    rwTag: cur.tag,
    rwPlace: cur.place,
    rwGo0: go(0), rwGo1: go(1), rwGo2: go(2), rwGo3: go(3), rwGo4: go(4),
    rwS0: rwStep === 0 ? stepOn : stepOff,
    rwS1: rwStep === 1 ? stepOn : stepOff,
    rwS2: rwStep === 2 ? stepOn : stepOff,
    rwS3: rwStep === 3 ? stepOn : stepOff,
    rwS4: rwStep === 4 ? stepOn : stepOff,
  };
}
