// Hero scene: the Clarytas fingerprint as a cloud of particles.
// - Identity scan: the fingerprint, with the scan line. It tilts towards the mouse pointer.
// - Ownership map: the same particles flow into a network of companies and people.
// - Risk review: one entity in the network is flagged.
// The fingerprint dots come from /data/fingerprint-points.json (dot centres of /brand/fingerprint.webp)
// plus the navy ridge dots that were drawn on top of it before, so the fingerprint looks the same as on the old hero.

export const STAGES = ["Identity scan", "Ownership map", "Risk review"] as const;

type P = { x: number; y: number; z: number; tx: number; ty: number; r: number; c: number; node: number };

// Ownership network (canvas units, centre = 0,0, box = 600 x 600)
const NODES: [number, number][] = [
  [0, 0], // 0 subject
  [-150, -150], // 1 holding
  [-10, -225], // 2 shareholder
  [150, -165], // 3 shareholder
  [235, -20], // 4 trust
  [175, 150], // 5 subsidiary
  [10, 225], // 6 subsidiary
  [-170, 160], // 7 director
  [-245, 10], // 8 related company
  [95, 55], // 9 flagged entity
  [-85, 70], // 10 nominee
];
const EDGES: [number, number][] = [
  [0, 1], [0, 3], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1],
  [0, 9], [9, 4], [9, 5], [0, 10], [10, 7], [10, 6], [1, 10], [2, 0],
];
const FLAG = 9;
const COLORS = [
  "rgba(110,165,254,", // light blue (fingerprint image)
  "rgba(27,58,107,", // navy ridge dots
  "rgba(31,91,255,", // brand blue
];

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

function build(raw: number[]): P[] {
  const rnd = rng(11);
  const pts: P[] = [];
  const add = (x: number, y: number, r: number, c: number) => {
    const d2 = (x * x + y * y) / (300 * 300);
    const z = Math.sqrt(Math.max(0, 1 - d2)) * 95;
    // network target
    let node = Math.floor(rnd() * NODES.length);
    let tx: number, ty: number;
    if (rnd() < 0.38) {
      const [a, b] = EDGES[Math.floor(rnd() * EDGES.length)];
      const t = rnd();
      tx = NODES[a][0] * t + NODES[b][0] * (1 - t) + (rnd() - 0.5) * 4;
      ty = NODES[a][1] * t + NODES[b][1] * (1 - t) + (rnd() - 0.5) * 4;
      node = -1;
    } else {
      const ang = rnd() * Math.PI * 2;
      const spread = (node === 0 ? 46 : node === FLAG ? 30 : 22) * Math.pow(rnd(), 1.6) + rnd() * 6;
      tx = NODES[node][0] + spread * Math.cos(ang);
      ty = NODES[node][1] + spread * Math.sin(ang);
    }
    pts.push({ x, y, z, tx, ty, r, c, node });
  };
  // 1) dots of the fingerprint image (900 x 900 image shown in a 600 x 600 box)
  for (let i = 0; i < raw.length; i += 3) {
    const a = 0.35 + raw[i + 2] * 0.07;
    add((raw[i] - 450) * (600 / 900), (raw[i + 1] - 450) * (600 / 900), 1.45, Math.round(a * 10));
  }
  // 2) navy ridge dots (same geometry as the previous canvas layer, 1320 box -> 600 box)
  const k = 600 / 1320;
  const rot = -0.22, cs = Math.cos(rot), sn = Math.sin(rot);
  const r2 = rng(7);
  for (let ring = 0; ring < 40; ring++) {
    const rr = 18 + ring * 10.5;
    const step = 6.4 / (rr + 70);
    for (let th = -Math.PI; th < Math.PI; th += step) {
      let x = rr * 0.86 * Math.sin(th);
      let y = -rr * Math.cos(th);
      if (Math.cos(th) < 0) y *= 1 + Math.min(1.6, 260 / (rr + 40));
      x += 30 * Math.sin(y / 130 + ring * 0.04) + 12 * Math.cos(y / 61);
      y += 20 * Math.sin(x / 105 - ring * 0.06);
      if ((x / 380) ** 2 + (y / 500) ** 2 > 1 || r2() < 0.02) continue;
      const al = 0.55 + r2() * 0.45;
      const X = (x * cs - y * sn) * k, Y = (x * sn + y * cs + 20) * k;
      add(X, Y, (2.8 + r2() * 1.6) * k, 100 + Math.round(al * 10));
    }
  }
  return pts;
}

export type Scene = {
  setStage(i: number): void;
  setPaused(p: boolean): void;
  destroy(): void;
};

export function startScene(canvas: HTMLCanvasElement, reduce: boolean, onStage: (i: number) => void): Scene {
  const g = canvas.getContext("2d")!;
  let pts: P[] = [];
  let stage = 0, morph = 0, goal = 0, paused = reduce, t = 0, auto = !reduce, stageT = performance.now();
  const m = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0, last = 0, alive = true;

  const size = () => {
    const w = canvas.clientWidth || 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * dpr);
  };

  const draw = () => {
    const W = canvas.width, s = W / 600;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, W);
    g.setTransform(s, 0, 0, s, W / 2, W / 2);
    // dotted grid
    g.fillStyle = "rgba(27,58,107,.10)";
    for (let x = -285; x <= 285; x += 18) for (let y = -285; y <= 285; y += 18) g.fillRect(x, y, 0.9, 0.9);
    // corner brackets
    g.strokeStyle = "rgba(31,91,255,.35)";
    g.lineWidth = 1;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      g.beginPath();
      g.moveTo(sx * 282, sy * 252);
      g.lineTo(sx * 282, sy * 282);
      g.lineTo(sx * 252, sy * 282);
      g.stroke();
    }
    const mm = morph;
    const ry = m.x * 0.42 + 0.05 * Math.sin(t * 0.7), rx = -m.y * 0.3;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const shiftX = m.x * 16 * (1 - mm), shiftY = m.y * 12 * (1 - mm);
    // network edges
    if (mm > 0.02) {
      g.globalAlpha = mm * 0.9;
      g.lineWidth = 1;
      for (const [a, b] of EDGES) {
        const hot = stage === 2 && (a === FLAG || b === FLAG);
        g.strokeStyle = hot ? "rgba(229,72,77,.75)" : "rgba(31,91,255,.55)";
        g.beginPath();
        g.moveTo(NODES[a][0] + m.x * 10, NODES[a][1] + m.y * 8);
        g.lineTo(NODES[b][0] + m.x * 10, NODES[b][1] + m.y * 8);
        g.stroke();
      }
      g.globalAlpha = 1;
    }
    // particles, batched by colour
    const groups = new Map<string, Path2D>();
    for (const p of pts) {
      // rotate the fingerprint towards the pointer (y axis, then x axis) with perspective
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y1 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      const f = 620 / (620 - z2);
      const fx = x1 * f + shiftX, fy = y1 * f + shiftY;
      const X = fx + (p.tx + m.x * 10 - fx) * mm;
      const Y = fy + (p.ty + m.y * 8 - fy) * mm;
      let key: string;
      if (stage === 2 && p.node === FLAG && mm > 0.6) key = "rgba(229,72,77,.9)";
      else if (mm > 0.5) key = COLORS[2] + (((p.c >= 100 ? p.c - 100 : p.c) / 10) * 0.9).toFixed(1) + ")";
      else if (p.c >= 100) key = COLORS[1] + ((p.c - 100) / 10).toFixed(1) + ")";
      else key = COLORS[0] + (p.c / 10).toFixed(1) + ")";
      let path = groups.get(key);
      if (!path) groups.set(key, (path = new Path2D()));
      const r = p.r * (0.85 + z2 / 400) * (1 - 0.25 * mm);
      path.moveTo(X + r, Y);
      path.arc(X, Y, r, 0, 6.2832);
    }
    for (const [key, path] of groups) {
      g.fillStyle = key;
      g.fill(path);
    }
    // flagged entity: pulse ring and label
    if (stage === 2 && mm > 0.6) {
      const [nx, ny] = NODES[FLAG];
      const X = nx + m.x * 10, Y = ny + m.y * 8;
      const ph = (t * 0.9) % 1;
      g.strokeStyle = `rgba(229,72,77,${(0.6 * (1 - ph)).toFixed(2)})`;
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(X, Y, 18 + ph * 26, 0, 6.2832);
      g.stroke();
      g.font = "600 11px var(--font-inter), system-ui, sans-serif";
      const label = "Sanctions match · review";
      const w = g.measureText(label).width + 20;
      g.fillStyle = "rgba(255,255,255,.95)";
      g.strokeStyle = "rgba(229,72,77,.5)";
      g.beginPath();
      g.roundRect(X + 24, Y - 34, w, 24, 12);
      g.fill();
      g.stroke();
      g.fillStyle = "#B42318";
      g.fillText(label, X + 34, Y - 18);
    }
    // scan line (identity scan only)
    if (mm < 0.98) {
      g.globalAlpha = 1 - mm;
      const yv = Math.sin(t * 0.9) * 215;
      const band = g.createLinearGradient(0, yv - 60, 0, yv);
      band.addColorStop(0, "rgba(14,165,200,0)");
      band.addColorStop(1, "rgba(14,165,200,.22)");
      g.fillStyle = band;
      g.fillRect(-250, yv - 60, 500, 60);
      g.fillStyle = "#22B8D6";
      g.shadowColor = "#22B8D6";
      g.shadowBlur = 12;
      g.fillRect(-255, yv, 510, 1.4);
      g.shadowBlur = 0;
      g.beginPath();
      g.arc(-255, yv, 3, 0, 6.2832);
      g.arc(255, yv, 3, 0, 6.2832);
      g.fill();
      g.globalAlpha = 1;
    }
  };

  const setStage = (i: number) => {
    stage = ((i % 3) + 3) % 3;
    goal = stage ? 1 : 0;
    stageT = performance.now();
    onStage(stage);
    if (paused) {
      morph = goal;
      draw();
    }
  };

  const frame = (now: number) => {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    if (now - last < 30 || document.hidden) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    const r = canvas.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    m.x += (m.tx - m.x) * 0.08;
    m.y += (m.ty - m.y) * 0.08;
    if (!paused) {
      t += dt;
      if (auto && now - stageT > (stage === 0 ? 9000 : 5500)) setStage(stage + 1);
    }
    morph += (goal - morph) * 0.07;
    if (Math.abs(goal - morph) < 0.001) morph = goal;
    draw();
  };

  const onMove = (e: PointerEvent) => {
    if (reduce) return;
    const r = canvas.getBoundingClientRect();
    const cxp = r.left + r.width / 2, cyp = r.top + r.height / 2;
    m.tx = Math.max(-1, Math.min(1, (e.clientX - cxp) / (window.innerWidth * 0.5)));
    m.ty = Math.max(-1, Math.min(1, (e.clientY - cyp) / (window.innerHeight * 0.6)));
  };

  size();
  window.addEventListener("resize", size);
  window.addEventListener("pointermove", onMove, { passive: true });
  fetch("/data/fingerprint-points.json")
    .then((r) => r.json())
    .then((raw: number[]) => {
      if (!alive) return;
      pts = build(raw);
      draw();
    })
    .catch(() => {});
  raf = requestAnimationFrame(frame);

  return {
    setStage: (i) => {
      auto = false;
      setStage(i);
    },
    setPaused: (p) => {
      paused = p;
      if (!p) stageT = performance.now();
    },
    destroy: () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
    },
  };
}
