"use client";
// Canvas animations on the homepage: the fingerprint scan in the hero and the two globes
// (small globe in the platform tour, big globe in "Regulatory Map & Watch").
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { REG_STEPS, BASE_RISK } from "./regwatch";
import { startScene } from "./heroScene";

type Country = { n: string; rings: Float32Array[] };
const D = Math.PI / 180;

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
  g.strokeStyle = "rgba(27,58,107,0.08)";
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
    let fill = BASE_RISK[ct.n] || "#475569";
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
    g.strokeStyle = opt.col || "#22B8D6";
    g.globalAlpha = 1 - pulse;
    g.lineWidth = 2 * k;
    g.beginPath();
    g.arc(q[0], q[1], (6 + 22 * pulse) * k, 0, 6.2832);
    g.stroke();
    g.globalAlpha = 1;
    g.fillStyle = "#FFFFFF";
    g.shadowColor = opt.col || "#22B8D6";
    g.shadowBlur = 14 * k;
    g.beginPath();
    g.arc(q[0], q[1], 4.5 * k, 0, 6.2832);
    g.fill();
    g.shadowBlur = 0;
  }
}

const loadWorld = (): Promise<Country[]> =>
  fetch("/data/world-110m.json")
    .then((r) => r.json())
    .then((raw: [string, number[][]][]) => raw.map(([n, rings]) => ({ n, rings: rings.map((r) => Float32Array.from(r, (x) => x * D)) })));

// Slowly turning globe inside the platform tour.
export function useSmallGlobe() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let alive = true, timer = 0, lon = 20;
    loadWorld()
      .then((world) => {
        if (!alive) return;
        const draw = () => ref.current && drawGlobe(ref.current, world, lon, 18, { pulse: 0 });
        draw();
        if (!reduce)
          timer = window.setInterval(() => {
            if (document.hidden) return;
            lon -= 0.35;
            draw();
          }, 33);
      })
      .catch(() => {});
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);
  return ref;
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
const stepOn: CSSProperties = { ...stepBase, background: "rgba(14,165,200,.07)", border: "1px solid rgba(14,165,200,.55)", boxShadow: "0 0 0 3px rgba(14,165,200,.08)", opacity: 1 };
const stepOff: CSSProperties = { ...stepBase, background: "#FFFFFF", border: "1px solid rgba(27,58,107,.12)", opacity: 0.62 };

export function useHomeAnimations() {
  const [fpPaused, setFpPaused] = useState(false);
  const [rwPaused, setRwPaused] = useState(false);
  const [rwStep, setRwStep] = useState(0);
  const fp = useRef<HTMLCanvasElement | null>(null);
  const rgBig = useRef<HTMLCanvasElement | null>(null);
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
    const scene = fp.current ? startScene(fp.current, reduce) : null;
    let world: Country[] | null = null;
    const view = { lon: REG_STEPS[0].lon, lat: REG_STEPS[0].lat };
    let alive = true;
    loadWorld()
      .then((w) => {
        if (alive) world = w;
      })
      .catch(() => {});
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const s = st.current;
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
      const box = rgBig.current?.getBoundingClientRect();
      if (rgBig.current && box && box.bottom > 0 && box.top < window.innerHeight) drawGlobe(rgBig.current, world, view.lon, view.lat, { hi, pins: cur.pins, col: cur.col, pulse: s.reduce ? 0.3 : pulse });
    }, 33);
    return () => {
      alive = false;
      scene?.destroy();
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
