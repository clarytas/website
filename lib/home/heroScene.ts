// Hero scene.
// 1. Identity scan: the original fingerprint picture (fingerprint.webp + navy ridge dots) with the scan line.
//    It tilts gently towards the mouse pointer.
// 2. Ownership map: the fingerprint bursts into particles that fly out and settle into a network of companies and people.
// 3. Risk review: one entity in the network is flagged.
// Then the particles fly back and the fingerprint picture is whole again. The cycle runs on its own.
// Particle positions come from /data/fingerprint-points.json (dot centres of the picture), so the burst starts
// exactly from the dots you see.

type P = { x: number; y: number; tx: number; ty: number; bx: number; by: number; r: number; c: number; node: number; z: number };

const NODES: [number, number][] = [
  [0, 0], [-150, -150], [-10, -225], [150, -165], [235, -20], [175, 150],
  [10, 225], [-170, 160], [-245, 10], [95, 55], [-85, 70],
];
const EDGES: [number, number][] = [
  [0, 1], [0, 3], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1],
  [0, 9], [9, 4], [9, 5], [0, 10], [10, 7], [10, 6], [1, 10], [2, 0],
];
const FLAG = 9;
// red-flag nodes in the risk-review stage: node, label, label side (1 = right, -1 = left), dy
const FLAGS: [number, string, number, number][] = [
  [9, "Sanctions · OFAC SDN match", 1, -22],
  [2, "PEP · Tier 2", 1, -20],
  [7, "Litigation · 3 cases", 1, 24],
  [4, "Adverse media · 2 articles", -1, -26],
];
const FLAGSET = new Set(FLAGS.map((f) => f[0]));
const S = 1320; // size of the fingerprint picture buffer (covers the 600 x 600 box)

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

// Navy ridge dots, same geometry as before. Points in 1320-space: x, y, radius, alpha.
function ridgeDots(): [number, number, number, number][] {
  const out: [number, number, number, number][] = [];
  const r2 = rng(7);
  const rot = -0.22, cs = Math.cos(rot), sn = Math.sin(rot);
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
      out.push([S / 2 + x * cs - y * sn, S / 2 + 20 + x * sn + y * cs, 2.8 + r2() * 1.6, al]);
    }
  }
  return out;
}

function buildPicture(img: HTMLImageElement | null, ridges: [number, number, number, number][]): HTMLCanvasElement {
  const b = document.createElement("canvas");
  b.width = S;
  b.height = S;
  const a = b.getContext("2d")!;
  if (img) {
    a.save();
    a.shadowColor = "rgba(47,123,255,.35)";
    a.shadowBlur = 50;
    a.drawImage(img, 0, 0, S, S);
    a.restore();
  }
  for (const [x, y, r, al] of ridges) {
    a.fillStyle = "rgba(27,58,107," + al.toFixed(2) + ")";
    a.beginPath();
    a.arc(x, y, r, 0, 6.2832);
    a.fill();
  }
  return b;
}

function buildParticles(raw: number[], ridges: [number, number, number, number][]): P[] {
  const rnd = rng(11);
  const pts: P[] = [];
  const add = (x: number, y: number, r: number, c: number) => {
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
    // burst direction: outwards from the centre, with some randomness
    const d = Math.hypot(x, y) || 1;
    const k = 40 + rnd() * 110;
    const bx = (x / d) * k + (rnd() - 0.5) * 60;
    const by = (y / d) * k + (rnd() - 0.5) * 60;
    pts.push({ x, y, tx, ty, bx, by, r, c, node, z: rnd() * 2 - 1 });
  };
  for (let i = 0; i < raw.length; i += 3) add((raw[i] - 450) * (600 / 900), (raw[i + 1] - 450) * (600 / 900), 1.5, Math.round((0.35 + raw[i + 2] * 0.07) * 10));
  const k = 600 / S;
  for (const [x, y, r, al] of ridges) add((x - S / 2) * k, (y - S / 2) * k, r * k, 100 + Math.round(al * 10));
  return pts;
}

export type Scene = { destroy(): void };

export function startScene(canvas: HTMLCanvasElement, reduce: boolean): Scene {
  const g = canvas.getContext("2d")!;
  const ridges = ridgeDots();
  let picture = buildPicture(null, ridges);
  const work = document.createElement("canvas");
  work.width = S;
  work.height = S;
  const wg = work.getContext("2d")!;
  let pts: P[] = [];
  let stage = 0, morph = 0, goal = 0, t = 0, stageT = performance.now();
  const m = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0, last = 0, alive = true;

  const size = () => {
    const w = canvas.clientWidth || 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * dpr);
  };

  // gentle tilt towards the pointer (2D approximation of a 3D turn)
  const tilt = () => {
    const ry = m.x * 0.38, rx = m.y * 0.28;
    return { a: Math.cos(ry), b: Math.sin(ry) * rx * 0.35, c: -Math.sin(rx) * ry * 0.35, d: Math.cos(rx), e: m.x * 16, f: m.y * 12 };
  };

  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  const draw = () => {
    const W = canvas.width, s = W / 600;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, W);
    g.setTransform(s, 0, 0, s, W / 2, W / 2);
    g.fillStyle = "rgba(27,58,107,.10)";
    for (let x = -285; x <= 285; x += 18) for (let y = -285; y <= 285; y += 18) g.fillRect(x, y, 0.9, 0.9);
    g.strokeStyle = "rgba(31,91,255,.35)";
    g.lineWidth = 1;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      g.beginPath();
      g.moveTo(sx * 282, sy * 252);
      g.lineTo(sx * 282, sy * 282);
      g.lineTo(sx * 252, sy * 282);
      g.stroke();
    }
    const T = tilt();
    const mm = morph;
    const scanY = Math.sin(t * 0.9) * 215; // in 600-box units

    if (mm < 0.02 || !pts.length) {
      // the original fingerprint picture, with the scan colouring the dots it crosses
      wg.globalCompositeOperation = "source-over";
      wg.clearRect(0, 0, S, S);
      wg.drawImage(picture, 0, 0);
      const y = S / 2 + scanY * (S / 600);
      wg.globalCompositeOperation = "source-atop";
      const band = wg.createLinearGradient(0, y - 140, 0, y);
      band.addColorStop(0, "rgba(14,165,200,0)");
      band.addColorStop(1, "rgba(14,165,200,0.95)");
      wg.fillStyle = band;
      wg.fillRect(0, y - 140, S, 140);
      wg.globalCompositeOperation = "source-over";
      g.save();
      g.transform(T.a, T.b, T.c, T.d, T.e, T.f);
      g.drawImage(work, -300, -300, 600, 600);
      g.restore();
    } else {
      // particles: burst out, then settle into the network (or fly back)
      const e = ease(mm);
      const burst = Math.sin(Math.PI * Math.min(1, mm));
      if (mm > 0.55) {
        g.globalAlpha = Math.min(1, (mm - 0.55) / 0.35) * 0.9;
        g.lineWidth = 1;
        for (const [a, b] of EDGES) {
          const hot = stage === 2 && (FLAGSET.has(a) || FLAGSET.has(b));
          g.strokeStyle = hot ? "rgba(229,72,77,.75)" : "rgba(31,91,255,.5)";
          g.beginPath();
          g.moveTo(NODES[a][0] + m.x * 10, NODES[a][1] + m.y * 8);
          g.lineTo(NODES[b][0] + m.x * 10, NODES[b][1] + m.y * 8);
          g.stroke();
        }
        g.globalAlpha = 1;
      }
      const groups = new Map<string, Path2D>();
      for (const p of pts) {
        const fx = T.a * p.x + T.c * p.y + T.e;
        const fy = T.b * p.x + T.d * p.y + T.f;
        const X = fx + (p.tx + m.x * 10 - fx) * e + p.bx * burst + p.z * m.x * 12 * burst;
        const Y = fy + (p.ty + m.y * 8 - fy) * e + p.by * burst;
        let key: string;
        if (stage === 2 && FLAGSET.has(p.node) && mm > 0.8) key = "rgba(229,72,77,.9)";
        else if (mm > 0.5) key = "rgba(31,91,255," + (((p.c >= 100 ? p.c - 100 : p.c) / 10) * 0.9).toFixed(1) + ")";
        else if (p.c >= 100) key = "rgba(27,58,107," + ((p.c - 100) / 10).toFixed(1) + ")";
        else key = "rgba(110,165,254," + (p.c / 10).toFixed(1) + ")";
        let path = groups.get(key);
        if (!path) groups.set(key, (path = new Path2D()));
        const r = p.r * (1 - 0.25 * e);
        path.moveTo(X + r, Y);
        path.arc(X, Y, r, 0, 6.2832);
      }
      for (const [key, path] of groups) {
        g.fillStyle = key;
        g.fill(path);
      }
      if (stage === 2 && mm > 0.8) {
        // On phones the drawing is smaller, so the labels are shorter and drawn larger to stay readable.
        const k = Math.max(1, Math.min(2, 600 / (canvas.clientWidth || 600)));
        g.font = `600 ${11 * k}px Inter, system-ui, sans-serif`;
        FLAGS.forEach(([node, full, side, dy], i) => {
          const label = k > 1.2 ? full.split(" · ")[0] : full;
          const a = Math.max(0, Math.min(1, ((performance.now() - stageT) / 1000 - 0.3 - i * 0.45) / 0.4));
          if (a <= 0) return;
          const [nx, ny] = NODES[node];
          const X = nx + m.x * 10, Y = ny + m.y * 8;
          const ph = (t * 0.9 + i * 0.25) % 1;
          g.globalAlpha = a;
          g.strokeStyle = `rgba(229,72,77,${(0.6 * (1 - ph)).toFixed(2)})`;
          g.lineWidth = 1.5;
          g.beginPath();
          g.arc(X, Y, 14 + ph * 22, 0, 6.2832);
          g.stroke();
          const w = g.measureText(label).width + 20 * k;
          const bx = Math.max(-296, Math.min(296 - w, side > 0 ? X + 18 : X - 18 - w));
          const by = Y + dy - 12 * k;
          g.fillStyle = "rgba(255,255,255,.96)";
          g.strokeStyle = "rgba(229,72,77,.5)";
          g.beginPath();
          g.roundRect(bx, by, w, 24 * k, 12 * k);
          g.fill();
          g.stroke();
          g.fillStyle = "#B42318";
          g.fillText(label, bx + 10 * k, by + 16 * k);
          g.globalAlpha = 1;
        });
      }
    }
    // scan line (identity scan only)
    if (mm < 0.3) {
      g.globalAlpha = 1 - mm / 0.3;
      const gl = g.createLinearGradient(0, scanY - 30, 0, scanY);
      gl.addColorStop(0, "rgba(14,165,200,0)");
      gl.addColorStop(1, "rgba(14,165,200,.18)");
      g.fillStyle = gl;
      g.fillRect(-187, scanY - 30, 374, 30);
      g.fillStyle = "#22B8D6";
      g.shadowColor = "#22B8D6";
      g.shadowBlur = 12;
      g.fillRect(-187, scanY, 374, 1.2);
      g.shadowBlur = 0;
      g.fillRect(-189, scanY - 4, 2, 9);
      g.fillRect(187, scanY - 4, 2, 9);
      g.globalAlpha = 1;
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
    t += dt;
    if (pts.length && now - stageT > (stage === 0 ? 8000 : 5500)) {
      stage = (stage + 1) % 3;
      goal = stage ? 1 : 0;
      stageT = now;
    }
    const speed = 0.028; // about 1.2 s for the burst / reassembly
    if (morph < goal) morph = Math.min(goal, morph + speed);
    else if (morph > goal) morph = Math.max(goal, morph - speed);
    draw();
  };

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    m.tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5)));
    m.ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.6)));
  };

  size();
  window.addEventListener("resize", size);
  const img = new Image();
  img.onload = () => {
    picture = buildPicture(img, ridges);
    if (reduce) draw();
  };
  img.src = "/brand/fingerprint.webp";
  if (reduce) {
    setTimeout(draw, 50);
    return { destroy: () => window.removeEventListener("resize", size) };
  }
  window.addEventListener("pointermove", onMove, { passive: true });
  fetch("/data/fingerprint-points.json")
    .then((r) => r.json())
    .then((raw: number[]) => {
      if (alive) pts = buildParticles(raw, ridges);
    })
    .catch(() => {});
  raf = requestAnimationFrame(frame);
  return {
    destroy: () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
    },
  };
}
