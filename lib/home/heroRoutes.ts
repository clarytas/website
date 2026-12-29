// Fine routes drawn over the hero landscape: places linked into a global supply chain, with the risks found along it in red.
// The terrain is computed on the graphics card (heroRelief.ts), so its height is repeated here for the few linked places.
// Keep noise(), ridge() and height() in step with the shader, otherwise the places drift off the ground.

type V3 = [number, number, number];

const mod289 = (x: number) => x - 289 * Math.floor(x / 289);
const perm = (x: number) => mod289((x * 34 + 1) * x);

// 3D simplex noise, same result as sn() in the shader.
function noise(x: number, y: number, z: number): number {
  const s = (x + y + z) / 3;
  const i = Math.floor(x + s), j = Math.floor(y + s), k = Math.floor(z + s);
  const u = (i + j + k) / 6;
  const x0 = x - i + u, y0 = y - j + u, z0 = z - k + u;
  // step(x0.yzx, x0.xyz)
  const gx = x0 >= y0 ? 1 : 0, gy = y0 >= z0 ? 1 : 0, gz = z0 >= x0 ? 1 : 0;
  const a: V3 = [Math.min(gx, 1 - gz), Math.min(gy, 1 - gx), Math.min(gz, 1 - gy)];
  const b: V3 = [Math.max(gx, 1 - gz), Math.max(gy, 1 - gx), Math.max(gz, 1 - gy)];
  let total = 0;
  const corners: V3[] = [[0, 0, 0], a, b, [1, 1, 1]];
  for (let c = 0; c < 4; c++) {
    const [ox, oy, oz] = corners[c];
    const dx = x0 - ox + c / 6, dy = y0 - oy + c / 6, dz = z0 - oz + c / 6;
    const p = perm(perm(perm(mod289(k) + oz) + mod289(j) + oy) + mod289(i) + ox);
    const q = p - 49 * Math.floor(p / 49);
    const col = Math.floor(q / 7), row = Math.floor(q - 7 * col);
    let px = (col * 2) / 7 + 0.5 / 7 - 1, py = (row * 2) / 7 + 0.5 / 7 - 1;
    const pz = 1 - Math.abs(px) - Math.abs(py);
    if (pz <= 0.001) {
      const sx = Math.floor(px) * 2 + 1, sy = Math.floor(py) * 2 + 1;
      px -= sx;
      py -= sy;
    }
    const n = 1.79284291400159 - 0.85373472095314 * (px * px + py * py + pz * pz);
    const m = Math.max(0.6 - dx * dx - dy * dy - dz * dz, 0);
    total += m ** 4 * n * (px * dx + py * dy + pz * dz);
  }
  return 42 * total;
}

function ridge(x: number, y: number, t: number): number {
  let s = 0, k = 0.55, w = 1;
  for (let i = 0; i < 4; i++) {
    const r = (1 - Math.abs(noise(x, y, t))) ** 2;
    s += r * k * w;
    w = Math.min(1, r * 1.4);
    k *= 0.5;
    x = x * 2.03 + 7.1;
    y = y * 2.03 + 7.1;
    t *= 1.2;
  }
  return s;
}

function height(x: number, z: number, t: number): number {
  const r = ridge(x * 0.105 + 3.2 + t * 0.012, z * 0.105 + 1.7, t * 0.035);
  const swell = noise(x * 0.07 + 9, z * 0.07 + 9, t * 0.05);
  const hill = (cx: number, cz: number, kx: number, kz: number) => Math.exp(-(((x - cx) * kx) ** 2) - ((z - cz) * kz) ** 2);
  const e = Math.max(0, Math.min(1, (z - 1) / 7));
  return (
    hill(-1.5 + Math.sin(t * 0.08) * 1.3, 11, 0.19, 0.27) * (1.7 + 2.7 * r + 0.33 * Math.sin(t * 0.11)) +
    hill(10.5 + Math.sin(t * 0.06 + 2) * 1.5, 17, 0.11, 0.19) * (1.15 + 2.45 * r) +
    hill(-13, 16, 0.15, 0.2) * (0.9 + 2.3 * r) +
    (r * 1.75 + swell * 0.85) * e * e * (3 - 2 * e) -
    0.65
  );
}

// The story: one chain along the skyline, from a supplier to the owner behind it, in blue.
// Then what can hide in the network behind it surfaces in red, one name after another.
// place = index in homes(); at = second when the name appears; stem = height of the thin line that carries it, in pixels.
// Names with "until" fade out again, so only two or three findings can be read at a time; their places stay red.
type Name = { label: string; place: number; at: number; stem: number; red?: boolean; until?: number };
const NAMES: Name[] = [
  { label: "Your supplier", place: 0, at: 0.7, stem: 30 },
  { label: "Their supplier", place: 1, at: 2.7, stem: 46 },
  { label: "Hidden owner", place: 2, at: 4.9, stem: 88, red: true },
  { label: "PEP", place: 3, at: 8, stem: 44, red: true, until: 13 },
  { label: "State-owned enterprise", place: 10, at: 10.6, stem: 40, red: true, until: 15.6 },
  { label: "Conflict minerals", place: 8, at: 13.2, stem: 64, red: true, until: 18.2 },
  { label: "Shell company", place: 6, at: 15.8, stem: 44, red: true, until: 20.8 },
  { label: "Sanctioned party", place: 5, at: 18.4, stem: 52, red: true, until: 23.4 },
];
const CHAIN_START = 1.1, CHAIN_EVERY = 2.1, CHAIN_TIME = 1.9;
// The wider network behind it, much fainter: links between places (0 to 2 are the chain).
const LINKS: [number, number][] = [[0, 4], [4, 3], [1, 3], [3, 5], [5, 2], [6, 4], [6, 10], [10, 8], [8, 3], [1, 7], [7, 5], [8, 9], [9, 5]];
const LINK_START = 1.6, LINK_EVERY = 0.4, LINK_TIME = 1.8;
const ALERT_AT = 6.2, ALERT_EVERY = 4.2, ALERT_TIME = 2.6; // a red light runs back from the owner to the supplier
const REACH = 0.8; // how far a place may move from its home to stay on a ridge
const CYCLE = 25.5, FADE_AT = 24; // seconds
export const STILL_AT = 12; // moment shown when the visitor prefers reduced motion

// Homes of the places on the terrain (x, distance). The chain spreads out on wide screens.
function homes(aspect: number): [number, number][] {
  const end = Math.max(3.8, Math.min(10.5, 3.8 + (aspect - 0.89) * 4));
  return [[-1.9, 11], [end * 0.33 - 0.1, 15], [end, 15], [2.4, 8.5], [0.3, 8], [end * 0.72, 9.5], [-2, 7.5], [4.4, 12], [1.7, 6.6], [4.7, 6.8], [-1, 6.5]];
}

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;
const ease2 = (x: number) => clamp(x) * clamp(x) * (3 - 2 * clamp(x));
const BLUE = "#1F5BFF", NAVY = "#1B3A6B", RED = "#E5484D";

export type View = { W: number; H: number; dpr: number; T: number; yaw: number; shift: number; focal: number; cam: number; pitch: number; fade: number };

// Same camera as the shader: terrain position to pixels.
function projector(v: View) {
  const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
  return (x: number, y: number, z: number): [number, number] => {
    const X = cy * x - sy * (z - 10), Z = sy * x + cy * (z - 10) + 10, Y = y - v.cam;
    const depth = cp * Z - sp * Y;
    return [v.W / 2 + ((X * v.focal) / depth + v.shift) * (v.H / 2), v.H / 2 - (((cp * Y + sp * Z) * v.focal) / depth) * (v.H / 2)];
  };
}

export function createRoutes(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  let home = homes(2);
  let at = home.map(([x, z]) => ({ x, z }));

  const place = (v: View) => {
    home = homes(v.W / v.H);
    at = home.map(([x, z]) => ({ x, z }));
    for (let i = 0; i < 60; i++) settle(v.T, 0.05); // start with every place already on its ridge
  };

  // Walk each place slowly uphill.
  const settle = (T: number, dt: number) => {
    at.forEach((p, i) => {
      const e = 0.12;
      const h = height(p.x, p.z, T);
      const sx = (height(p.x + e, p.z, T) - h) / e, sz = (height(p.x, p.z + e, T) - h) / e;
      const len = Math.max(1, Math.hypot(sx, sz));
      p.x += (sx / len) * dt * 0.5;
      p.z += (sz / len) * dt * 0.5;
      const [hx, hz] = home[i];
      const d = Math.hypot(p.x - hx, p.z - hz);
      if (d > REACH) {
        p.x = hx + ((p.x - hx) / d) * REACH;
        p.z = hz + ((p.z - hz) / d) * REACH;
      }
    });
  };

  // Terrain drawn without the graphics card: a still picture for browsers where WebGL is missing or fails.
  const paintTerrain = (v: View): HTMLCanvasElement => {
    const image = document.createElement("canvas");
    image.width = Math.round(v.W * v.dpr);
    image.height = Math.round(v.H * v.dpr);
    const c = image.getContext("2d");
    if (!c) return image;
    c.scale(v.dpr, v.dpr);
    const aspect = v.W / v.H;
    const project = projector(v);
    for (let i = 0; i < 45000; i++) {
      const z = 1.3 + 23 * Math.random() ** 1.4;
      const x = (Math.random() * 2 - 1) * (1.5 + ((z * (aspect + v.shift)) / v.focal) * 1.12);
      const h = height(x, z, v.T);
      const [px, py] = project(x, h, z);
      if (px < 0 || px > v.W || py < 0 || py > v.H) continue;
      const left = v.fade + (1 - v.fade) * clamp((px / v.W - 0.3) / 0.28);
      const far = 1 - 0.4 * clamp((z - 12) / 12);
      c.globalAlpha = Math.min(1, (0.4 + 0.2 * Math.max(0, h)) * far * (0.5 + Math.random() * 0.6)) * left * clamp((1 - py / v.H) / 0.18);
      c.fillStyle = h > 1.6 ? "#1A54F7" : "#3D7DFF";
      const r = Math.max(1.35, Math.min(3, (v.H * 0.0125) / z)) * 0.8;
      c.fillRect(px, py, r, r);
    }
    return image;
  };

  const draw = (v: View, clock: number, backdrop: HTMLCanvasElement | null) => {
    if (!g) return;
    const w = Math.round(v.W * v.dpr), h = Math.round(v.H * v.dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    g.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
    g.clearRect(0, 0, v.W, v.H);
    if (backdrop) g.drawImage(backdrop, 0, 0, v.W, v.H);

    const project = projector(v);
    const s = clock % CYCLE;
    const all = 1 - clamp((s - FADE_AT) / 1.2);
    const ground = at.map((p) => height(p.x, p.z, v.T) + 0.05);
    const spot = at.map((p, i) => project(p.x, ground[i], p.z));
    const arc = (a: number, b: number, bend: number) => {
      const A = at[a], B = at[b];
      const lift = 0.2 + Math.hypot(A.x - B.x, A.z - B.z) * bend;
      return (t: number) => project(A.x + (B.x - A.x) * t, ground[a] + (ground[b] - ground[a]) * t + 4 * lift * t * (1 - t), A.z + (B.z - A.z) * t);
    };
    const trace = (point: (t: number) => [number, number], from: number, to: number) => {
      g.beginPath();
      for (let n = 0; n <= 32; n++) g.lineTo(...point(from + (to - from) * (n / 32)));
      g.stroke();
    };
    const dot = (x: number, y: number, r: number) => {
      g.beginPath();
      g.arc(x, y, r, 0, 6.2832);
      g.fill();
    };
    g.lineCap = "round";

    // The wider network
    g.strokeStyle = g.fillStyle = BLUE;
    LINKS.forEach(([a, b], i) => {
      const k = ease((s - LINK_START - i * LINK_EVERY) / LINK_TIME);
      if (k <= 0) return;
      g.globalAlpha = all * 0.32;
      g.lineWidth = 0.9;
      trace(arc(a, b, 0.12), 0, k);
      g.globalAlpha = all * 0.6 * clamp(k * 4);
      if (a > 2) dot(...spot[a], 2);
      if (b > 2) dot(...spot[b], 2);
    });

    // The chain
    const chain = [arc(0, 1, 0.1), arc(1, 2, 0.1)];
    g.lineWidth = 1.5;
    chain.forEach((point, i) => {
      const k = ease((s - CHAIN_START - i * CHAIN_EVERY) / CHAIN_TIME);
      if (k <= 0) return;
      g.globalAlpha = all * 0.95;
      trace(point, 0, k);
    });

    // The red light on its way back: 0 at the owner, 2 at the supplier
    const run = s - ALERT_AT;
    const travel = run >= 0 ? ease2((run % ALERT_EVERY) / ALERT_TIME) * 2 : 2;
    if (travel < 2) {
      g.strokeStyle = RED;
      g.lineWidth = 2.2;
      for (let n = 0; n < 14; n++) {
        const t = travel - n * 0.03;
        if (t < 0.03) break;
        const leg = t <= 1 ? 1 : 0;
        const along = t <= 1 ? 1 - t : 2 - t;
        g.globalAlpha = all * (1 - n / 14);
        trace(chain[leg], along, Math.min(1, along + 0.03));
      }
    }

    // Names on thin stems, like the heights on a survey map
    g.font = "500 13px Inter, system-ui, sans-serif";
    g.textBaseline = "alphabetic";
    g.lineJoin = "round";
    for (const { label, place: index, at: start, stem, red, ...name } of NAMES) {
      const a = ease((s - start) / 0.8);
      const [x, y] = spot[index];
      if (a <= 0 || x > v.W - 4) continue; // on narrow screens some places are out of view
      // On phones "Hidden owner" makes room for the last finding, which lands next to it.
      const until = name.until ?? (red && v.W < 560 ? 17.4 : undefined);
      const shown = until ? 1 - clamp((s - until) / 0.7) : 1;
      const top = y - stem * a;
      g.globalAlpha = all * a * shown * 0.55;
      g.strokeStyle = red ? RED : NAVY;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x, y - 6);
      g.lineTo(x, top);
      g.stroke();
      g.globalAlpha = all * a;
      g.fillStyle = "#FFFFFF";
      dot(x, y, 6);
      g.fillStyle = red ? RED : BLUE;
      dot(x, y, 3.6);
      if (red && shown > 0) {
        const ring = ((s - start) / 2.8) % 1;
        g.globalAlpha = all * a * shown * 0.45 * (1 - ring);
        g.beginPath();
        g.arc(x, y, 6 + ring * 16, 0, 6.2832);
        g.stroke();
      }
      const width = g.measureText(label).width;
      const left = Math.max(12, Math.min(v.W - width - 12, x - width / 2));
      g.globalAlpha = all * shown * clamp((s - start - 0.35) / 0.6);
      g.strokeStyle = "rgba(247,249,252,.92)"; // pale outline, so the name stays readable over the points
      g.lineWidth = 6;
      g.strokeText(label, left, top - 7);
      g.fillStyle = red ? "#C5303A" : NAVY;
      g.fillText(label, left, top - 7);
    }
    g.globalAlpha = 1;
  };

  return { place, settle, draw, paintTerrain };
}
