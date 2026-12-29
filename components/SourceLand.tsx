"use client";
import { useEffect, useRef } from "react";

/* The land of fine points from the platform's loading bar: the part of a source rises and turns blue
   when the source has answered. */
const DENSITY = 14;
const RISES = 1000;
const SHADES = 12;
const OFF = [158, 184, 246];
const ON = [31, 91, 255];

const ease = (value: number) => {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
};
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const a = Math.floor(x);
  const b = Math.floor(y);
  const u = ease(x - a);
  const v = ease(y - b);
  return (hash(a, b) * (1 - u) + hash(a + 1, b) * u) * (1 - v) + (hash(a, b + 1) * (1 - u) + hash(a + 1, b + 1) * u) * v;
};
/** Three layers of ridges, from 0 to about 1. */
const ridge = (fromX: number, fromY: number) => {
  let [x, y, sum, size, weight] = [fromX, fromY, 0, 0.6, 1];
  for (let layer = 0; layer < 3; layer++) {
    const r = (1 - Math.abs(noise(x, y) * 2 - 1)) ** 2;
    sum += r * size * weight;
    weight = Math.min(1, r * 1.4);
    size *= 0.5;
    x = x * 2.03 + 7.1;
    y = y * 2.03 + 3.3;
  }
  return sum;
};
const steps = Array.from({ length: SHADES + 1 }, (_, i) => i / SHADES);
const colours = steps.map((lit) => {
  const rgb = OFF.map((value, i) => Math.round(value + (ON[i] - value) * lit));
  return steps.map((alpha) => `rgba(${rgb.join()},${alpha.toFixed(2)})`);
});

export default function SourceLand({ parts, done, isMoving }: { parts: number; done: number; isMoving: boolean }) {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const answered = useRef(done);
  /** How far each part has risen, and the time of the land: kept while it stands still. */
  const kept = useRef({ risen: [] as number[], clock: 0 });

  useEffect(() => {
    answered.current = done;
  }, [done]);

  useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext("2d");
    if (!element || !pen) return;
    let points: { u: number; z: number; light: number; size: number; height: number }[] = [];
    let [width, tall, turn, frame, last] = [0, 0, 0, 0, 0];

    const draw = (passed: number) => {
      const state = kept.current;
      state.clock += passed / 1000;
      state.risen = Array.from({ length: parts }, (_, i) =>
        i < answered.current ? (isMoving ? Math.min(1, (state.risen[i] ?? 0) + passed / RISES) : 1) : 0
      );
      const up = state.risen.map(ease);
      const clamp = (part: number) => Math.min(parts - 1, Math.max(0, part));
      pen.clearRect(0, 0, width, tall);
      turn = (turn + 1) % 3;
      points.forEach((point, index) => {
        const { u, z, light, size } = point;
        const place = u * parts - 0.5;
        const left = Math.floor(place);
        const share = ease((place - left - 0.2) / 0.6);
        const on = up[clamp(left)] * (1 - share) + up[clamp(left + 1)] * share;
        // Working out the height is the slow part: a third of the points in each frame.
        if (point.height < 0 || index % 3 === turn)
          point.height = ridge(((u * width) / 118) * (1 + z * 0.35) + state.clock * 0.05, z * 2.2 + state.clock * 0.07);
        const y = tall - 3 - z * tall * 0.34 - point.height * tall * 0.6 * (0.18 + 0.82 * on);
        const alpha = Math.min(1, (0.3 + 0.7 * light) * (0.45 + 0.55 * on) * (0.55 + 0.55 * point.height));
        const side = (0.85 + 0.75 * size) * (1.15 - 0.35 * z);
        pen.fillStyle = colours[Math.round(on * SHADES)][Math.round(alpha * SHADES)];
        pen.fillRect(u * width, y, side, side);
      });
    };
    const fit = () => {
      const sharp = Math.min(2, window.devicePixelRatio || 1);
      width = element.clientWidth;
      tall = element.clientHeight;
      element.width = Math.round(width * sharp);
      element.height = Math.round(tall * sharp);
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      points = Array.from({ length: Math.round(width * DENSITY) }, (_, i) => ({
        u: hash(i, 1),
        z: hash(i, 2) ** 0.8,
        light: hash(i, 3),
        size: hash(i, 4),
        height: -1,
      }));
      draw(0);
    };
    const run = (time: number) => {
      frame = requestAnimationFrame(run);
      const passed = last ? time - last : 33;
      if (passed < 30) return;
      last = time;
      draw(Math.min(passed, 100));
    };
    const size = new ResizeObserver(fit);
    size.observe(element);
    if (isMoving) frame = requestAnimationFrame(run);
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [parts, isMoving]);

  return <canvas ref={canvas} className="sl" aria-hidden="true" />;
}
