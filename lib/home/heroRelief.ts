// Hero scene: a mountain landscape made only of blue points, always slowly changing shape (WebGL).
// Adapted from Adrian's "Relief viu" for a white page: transparent background, points in the brand blues.
// Points under the mouse pointer light up and lift slightly, with a faint trail; a click sends out a ripple.
// The supply chain drawn above it is in heroRoutes.ts.

import { createRoutes, STILL_AT } from "./heroRoutes";

const VERT = `
precision highp float;
attribute vec4 a;               // u, v, two random values
uniform float uT,uS,uAsp,uDpr,uH,uF,uPitch,uYaw,uCam,uShift,uFade;
uniform vec3 uP[12];            // pointer trail: x, y, strength
uniform vec3 uR;                // click ripple: x, y, age
varying float vL; varying vec3 vC;

// The small offsets below keep rounding from changing the terrain between graphics cards.
vec4 perm(vec4 x){x=(x*34.+1.)*x;return x-289.*floor((x+.5)/289.);}
float sn(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);
  vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz),l=1.-g,i1=min(g,l.zxy),i2=max(g,l.zxy);
  vec3 x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-.5;
  i=mod(i,289.);
  vec4 p=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  vec3 ns=vec3(2./7.,.5/7.-1.,1./7.);
  vec4 j=p-49.*floor(p*ns.z*ns.z+.001),x_=floor(j*ns.z+.001),y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.y,y=y_*ns.x+ns.y,h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(.001));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);
  vec4 n=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=n.x;p1*=n.y;p2*=n.z;p3*=n.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m*=m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float ridge(vec2 p,float t){
  float s=0.,k=.55,w=1.;
  for(int i=0;i<4;i++){
    float r=1.-abs(sn(vec3(p,t)));r*=r;
    s+=r*k*w;w=clamp(r*1.4,0.,1.);k*=.5;p=p*2.03+7.1;t*=1.2;
  }
  return s;
}
void main(){
  // Terrain (repeated in heroRoutes.ts: change both)
  float z=1.3+23.*pow(a.y,1.4);
  vec2 q=vec2(a.x*(1.5+z*(uAsp+uShift)/uF*1.12),z);
  float r=ridge(q*.105+vec2(3.2+uT*.012,1.7),uT*.035);
  float swell=sn(vec3(q*.07+9.,uT*.05));
  vec2 d=(q-vec2(-1.5+sin(uT*.08)*1.3,11.))*vec2(.19,.27);
  vec2 e=(q-vec2(10.5+sin(uT*.06+2.)*1.5,17.))*vec2(.11,.19);
  vec2 f=(q-vec2(-13.,16.))*vec2(.15,.2);
  float h=exp(-dot(d,d))*(1.7+2.7*r+.33*sin(uT*.11))+exp(-dot(e,e))*(1.15+2.45*r)+exp(-dot(f,f))*(.9+2.3*r)
         +(r*1.75+swell*.85)*smoothstep(1.,8.,z)-.65;

  // Camera
  vec3 p=vec3(q.x,h-uCam,z-10.);
  float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPitch),sp=sin(uPitch);
  p.xz=vec2(cy*p.x-sy*p.z,sy*p.x+cy*p.z);p.z+=10.;
  p.yz=vec2(cp*p.y+sp*p.z,cp*p.z-sp*p.y);
  vec2 g=p.xy*uF/max(p.z,.01)+vec2(uShift,0.);  // position on screen

  // Pointer: points under it light up and come loose
  float off=1.;
  for(int i=0;i<12;i++){vec2 k=g-uP[i].xy;off*=1.-uP[i].z*exp(-dot(k,k)*85.);}
  float on=1.-off;
  vec2 c=g-uP[0].xy;
  float ang=on*uP[0].z*(.08+.2*a.z);
  c=vec2(cos(ang)*c.x-sin(ang)*c.y,sin(ang)*c.x+cos(ang)*c.y);
  g=uP[0].xy+c*(1.+.06*on*uP[0].z);
  g.y+=on*(.006+.04*a.w*a.w*a.w);
  g+=on*.004*vec2(sin(uS*1.7+a.z*44.),cos(uS*1.3+a.w*37.));

  // Click: ripple
  vec2 w=g-uR.xy;
  float wl=length(w),wd=wl-uR.z*1.1,ring=exp(-wd*wd*90.)*exp(-uR.z*1.3);
  g+=w/max(wl,.05)*ring*.015;g.y+=ring*.01;

  float hot=clamp(on+ring*.35,0.,1.);
  gl_Position=p.z<.4?vec4(9.,9.,9.,1.):vec4(g.x/uAsp,g.y,0.,1.);
  gl_PointSize=uDpr*clamp(uH*.0125/p.z,1.35,3.4)*(.75+.5*a.w)*(1.+.3*hot);
  // On white, "lit" means a denser blue, so the ridges are the strongest and the distance fades to pale.
  float base=(.36+.15*clamp(h,0.,5.)+.55*r*r)*mix(1.,.6,smoothstep(12.,24.,z))*smoothstep(1.3,3.5,z)*(.55+.7*a.z);
  vL=min(base*(1.+.8*hot)+hot*.1,1.);
  // Paler behind the text on wide screens, and fading out at the bottom.
  vL*=mix(uFade,1.,clamp((gl_Position.x*.5+.2)/.28,0.,1.))*clamp((gl_Position.y+1.)/.36,0.,1.);
  vec3 blue=mix(vec3(.24,.49,1.),vec3(.1,.33,.97),clamp(r*r*1.3,0.,1.));
  vC=mix(blue,mix(vec3(.05,.65,.8),vec3(.04,.2,.72),smoothstep(.6,1.,a.w)),hot*.75);
}`;

const FRAG = `
precision mediump float;
varying float vL; varying vec3 vC;
void main(){
  float k=smoothstep(.5,.28,length(gl_PointCoord-.5))*vL;
  gl_FragColor=vec4(vC*k,k);
}`;

const FOCAL = 1.55, CAM = 3.1, PITCH = 0.09, TRAIL = 12;

export type Scene = { destroy(): void };

// Jittered grid of points, in random order: drawing only the first part of the list thins the whole landscape evenly.
function buildPoints(nx: number, nz: number): Float32Array {
  const n = nx * nz;
  const order = Uint32Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const d = new Float32Array(n * 4);
  order.forEach((cell, k) => {
    d[k * 4] = (((cell % nx) + 0.5 + (Math.random() - 0.5) * 0.8) / nx) * 2 - 1;
    d[k * 4 + 1] = (Math.floor(cell / nx) + 0.5 + (Math.random() - 0.5) * 0.8) / nz;
    d[k * 4 + 2] = Math.random();
    d[k * 4 + 3] = Math.random();
  });
  return d;
}

function buildProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader || !program) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function startScene(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, reduce: boolean): Scene {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });

  const small = window.innerWidth < 760;
  const nx = small ? 260 : 620, nz = small ? 300 : 380;
  const points = buildPoints(nx, nz);
  const routes = createRoutes(overlay);

  let W = 1, H = 1, dpr = 1;
  let fade = 1; // strength of the points behind the text
  let shift = 0; // moves the main peak right, clear of the text
  let quality = 1; // lowered on slow graphics: fewer pixels and fewer points, same smoothness
  let T = 20, S = 0, yaw = 0, mx = 0, last = 0, slow = 0, raf = 0, visible = true;
  let head = 0, gap = 0;
  const trail = new Float32Array(TRAIL * 3);
  const to = { x: 0, y: 0, k: 0 };
  const ripple = [0, 0, 9];
  let loc: Record<string, WebGLUniformLocation | null> = {};
  let ready = false;

  let still: HTMLCanvasElement | null = null; // picture of the terrain, used when WebGL does not work

  const setup = () => {
    if (!gl) return;
    const program = buildProgram(gl);
    ready = !!program;
    if (!program) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    loc = {};
    for (const n of ["uT", "uS", "uAsp", "uDpr", "uH", "uYaw", "uP[0]", "uR", "uF", "uPitch", "uCam", "uShift", "uFade"]) loc[n] = gl.getUniformLocation(program, n);
    gl.uniform1f(loc.uF, FOCAL);
    gl.uniform1f(loc.uPitch, PITCH);
    gl.uniform1f(loc.uCam, CAM);
  };

  const view = () => ({ W, H, dpr: Math.min(window.devicePixelRatio || 1, 2), T, yaw, shift, focal: FOCAL, cam: CAM, pitch: PITCH, fade });

  const drawTerrain = () => {
    if (!gl || !ready) return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(loc.uT, T);
    gl.uniform1f(loc.uS, S);
    gl.uniform1f(loc.uAsp, W / H);
    gl.uniform1f(loc.uDpr, dpr);
    gl.uniform1f(loc.uH, H);
    gl.uniform1f(loc.uShift, shift);
    gl.uniform1f(loc.uFade, fade);
    gl.uniform1f(loc.uYaw, yaw);
    gl.uniform3fv(loc["uP[0]"], trail);
    gl.uniform3f(loc.uR, ripple[0], ripple[1], ripple[2]);
    gl.drawArrays(gl.POINTS, 0, Math.round(nx * nz * quality));
  };

  const draw = () => {
    drawTerrain();
    routes.draw(view(), reduce ? STILL_AT : S, still);
  };

  // Some graphics drivers accept everything and still draw nothing, so look at the middle of the first picture.
  const drewSomething = () => {
    if (!gl || !ready) return false;
    drawTerrain();
    const rows = Math.max(1, Math.round(canvas.height * 0.1));
    const pixels = new Uint8Array(canvas.width * rows * 4);
    gl.readPixels(0, Math.round(canvas.height * 0.4), canvas.width, rows, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    return pixels.some((p) => p > 0);
  };

  let checked = false;
  let placedFor = 0; // screen shape the places were laid out for
  const size = () => {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    shift = (W / H) * 0.36;
    fade = window.innerWidth > 1060 ? 0.3 : 1;
    dpr = Math.min(window.devicePixelRatio || 1, 2) * quality;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl?.viewport(0, 0, canvas.width, canvas.height);
    if (!checked) {
      checked = true;
      ready = drewSomething();
    }
    if (Math.abs(W / H - placedFor) > 0.05) {
      placedFor = W / H;
      routes.place(view());
    }
    still = ready ? null : routes.paintTerrain(view());
    canvas.dataset.mode = ready ? "webgl" : "still";
    draw();
  };

  const step = (dt: number) => {
    if (!still) T += dt;
    S += dt;
    ripple[2] += dt;
    routes.settle(T, dt);
    // The first position follows the pointer; the rest stay behind and fade.
    const e = 1 - Math.exp(-dt * 14);
    trail[0] += (to.x - trail[0]) * e;
    trail[1] += (to.y - trail[1]) * e;
    trail[2] += (to.k - trail[2]) * (1 - Math.exp(-dt * 5));
    for (let i = 1; i < TRAIL; i++) trail[i * 3 + 2] *= Math.exp(-dt * 2.4);
    gap += dt;
    const p = (head || TRAIL - 1) * 3;
    if (gap > 0.05 && trail[2] > 0.1 && Math.hypot(trail[0] - trail[p], trail[1] - trail[p + 1]) > 0.05) {
      gap = 0;
      head = (head % (TRAIL - 1)) + 1;
      trail.set([trail[0], trail[1], trail[2] * 0.35], head * 3);
    }
    if (!still) yaw += (mx * 0.09 + Math.sin(T * 0.09) * 0.05 - yaw) * (1 - Math.exp(-dt * 2));
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const raw = (now - last) / 1000;
    last = now;
    // 30 frames a second is normal in battery saving mode, so only slower than that counts.
    slow = raw > 0.045 && raw < 0.5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 50 && quality > 0.5) {
      quality *= 0.75;
      slow = 0;
      size();
    }
    step(Math.max(0, Math.min(raw, 0.05)));
    draw();
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const play = () => {
    if (reduce || raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  // The canvas sits behind the hero text and lets clicks through, so the pointer is read from the window.
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return {
      x: (((e.clientX - r.left) / r.width) * 2 - 1) * (W / H),
      y: 1 - ((e.clientY - r.top) / r.height) * 2,
      inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom,
    };
  };
  const onMove = (e: PointerEvent) => {
    const p = at(e);
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    to.k = p.inside ? 1 : 0;
    if (!p.inside) return;
    to.x = p.x;
    to.y = p.y;
    if (trail[2] < 0.02) {
      trail[0] = p.x;
      trail[1] = p.y;
    }
  };
  const onDown = (e: PointerEvent) => {
    const p = at(e);
    if (p.inside) ripple.splice(0, 3, p.x, p.y, 0);
  };
  const release = () => {
    to.k = 0;
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerType === "touch") release();
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    ready = false;
    size();
  };
  const onRestored = () => {
    setup();
    checked = false;
    size();
  };

  const events = new AbortController();
  const opts = { signal: events.signal, passive: true };
  if (!reduce) {
    window.addEventListener("pointermove", onMove, opts);
    window.addEventListener("pointerdown", onDown, opts);
    window.addEventListener("pointerup", onUp, opts);
    window.addEventListener("pointercancel", release, opts);
    window.addEventListener("blur", release, opts);
    document.documentElement.addEventListener("pointerleave", release, opts);
  }
  canvas.addEventListener("webglcontextlost", onLost, { signal: events.signal });
  canvas.addEventListener("webglcontextrestored", onRestored, { signal: events.signal });

  setup();
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting; // several changes can arrive together: the last one counts
    if (visible) play();
    else stop();
  });
  seen.observe(canvas);

  return {
    destroy() {
      stop();
      events.abort();
      resize.disconnect();
      seen.disconnect();
    },
  };
}
