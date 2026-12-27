// Fine routes drawn over the hero landscape: places linked into a global supply chain, then three risks surface on it.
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

// Places on the terrain (x, distance). Each one stays on the nearest ridge as the landscape changes.
const PLACES: [number, number][] = [[-1.9, 11], [1.6, 15], [6.6, 15], [2.4, 8.5], [6.1, 9.5], [-1.2, 7.5], [0.3, 8]];
const ROUTES: [number, number][] = [[0, 1], [1, 2], [0, 6], [5, 6], [1, 3], [6, 3], [2, 4], [3, 4]];
const RISKS: [number, string][] = [
  [0, "Sanctions · OFAC SDN match"],
  [3, "Litigation · 3 cases"],
  [4, "Adverse media · 2 articles"],
];
const REACH = 0.8; // how far a place may move from its home to stay on a ridge
const CYCLE = 19; // seconds: routes are drawn, risks surface, everything rests, then fades
const ROUTE_EVERY = 0.75, ROUTE_TIME = 1.6, RISKS_AT = 4.5, RISK_EVERY = 0.9, FADE_AT = 17.4;
export const STILL_AT = 12; // moment shown when the visitor prefers reduced motion

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;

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
  const at = PLACES.map(([x, z]) => ({ x, z }));

  // Walk each place slowly uphill.
  const settle = (T: number, dt: number) => {
    at.forEach((p, i) => {
      const e = 0.12;
      const h = height(p.x, p.z, T);
      const sx = (height(p.x + e, p.z, T) - h) / e, sz = (height(p.x, p.z + e, T) - h) / e;
      const len = Math.max(1, Math.hypot(sx, sz));
      p.x += (sx / len) * dt * 0.5;
      p.z += (sz / len) * dt * 0.5;
      const [hx, hz] = PLACES[i];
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
    const phone = v.W < 560;
    const s = clock % CYCLE;
    const all = 1 - clamp((s - FADE_AT) / 1.4);
    const ground = at.map((p) => height(p.x, p.z, v.T) + 0.05);
    const spot = at.map((p, i) => project(p.x, ground[i], p.z));
    const risks = RISKS.filter(([place]) => spot[place][0] < v.W - 12); // on narrow screens some places are out of view
    const lit = PLACES.map(() => 0); // when each place is reached by a route
    ROUTES.forEach(([a, b], i) => {
      const start = i * ROUTE_EVERY;
      lit[a] = Math.max(lit[a], clamp((s - start) / 0.5));
      lit[b] = Math.max(lit[b], clamp((s - start - ROUTE_TIME * 0.8) / 0.5));
    });

    // Routes: low arcs above the terrain, each with a small light travelling along it.
    g.lineCap = "round";
    ROUTES.forEach(([a, b], i) => {
      const k = ease((s - i * ROUTE_EVERY) / ROUTE_TIME);
      if (k <= 0) return;
      const A = at[a], B = at[b];
      const lift = 0.35 + Math.hypot(A.x - B.x, A.z - B.z) * 0.16;
      const point = (t: number) => project(A.x + (B.x - A.x) * t, ground[a] + (ground[b] - ground[a]) * t + 4 * lift * t * (1 - t), A.z + (B.z - A.z) * t);
      g.globalAlpha = all * 0.75;
      g.strokeStyle = "#1F5BFF";
      g.lineWidth = 1.1;
      g.beginPath();
      for (let n = 0; n <= 32; n++) g.lineTo(...point((n / 32) * k));
      g.stroke();
      if (k < 1) return;
      const travel = ((s - i * ROUTE_EVERY - ROUTE_TIME) / 3.2) % 1;
      g.strokeStyle = "#0EA5C8";
      g.lineWidth = 2;
      for (let n = 0; n < 8; n++) {
        const t = travel - n * 0.014;
        if (t < 0.014) break;
        g.globalAlpha = all * (1 - n / 8) * Math.sin(Math.PI * travel);
        g.beginPath();
        g.moveTo(...point(t));
        g.lineTo(...point(t - 0.014));
        g.stroke();
      }
    });

    // Places
    const risk = new Map(risks.map(([place], i) => [place, clamp((s - RISKS_AT - i * RISK_EVERY) / 0.6)]));
    spot.forEach(([x, y], i) => {
      const red = risk.get(i) ?? 0;
      if (lit[i] <= 0) return;
      g.globalAlpha = all * lit[i];
      g.fillStyle = "#FFFFFF";
      g.strokeStyle = red > 0.5 ? "#E5484D" : "#1F5BFF";
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(x, y, 3.6, 0, 6.2832);
      g.fill();
      g.stroke();
      if (red > 0) {
        const ring = ((s - RISKS_AT) / 2.6) % 1;
        g.globalAlpha = all * red * 0.5 * (1 - ring);
        g.lineWidth = 1;
        g.beginPath();
        g.arc(x, y, 5 + ring * 15, 0, 6.2832);
        g.stroke();
      }
    });

    // Risk labels, shorter on phones
    g.font = "500 11.5px Inter, system-ui, sans-serif";
    g.textBaseline = "middle";
    risks.forEach(([place, full]) => {
      const a = risk.get(place) ?? 0;
      if (a <= 0) return;
      const text = phone ? full.split(" · ")[0] : full;
      const [x, y] = spot[place];
      const width = g.measureText(text).width + 20;
      const left = Math.max(8, Math.min(v.W - width - 8, x - width / 2));
      const top = y - 36 + (1 - ease(a)) * 6;
      g.globalAlpha = all * a;
      g.fillStyle = "rgba(255,255,255,.94)";
      g.strokeStyle = "rgba(229,72,77,.45)";
      g.lineWidth = 1;
      g.beginPath();
      g.roundRect(left, top, width, 23, 11.5);
      g.fill();
      g.stroke();
      g.fillStyle = "#B42318";
      g.fillText(text, left + 10, top + 12);
    });
    g.globalAlpha = 1;
  };

  return { settle, draw, paintTerrain };
}
