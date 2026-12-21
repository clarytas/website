"use client";
import { useRef } from "react";

// Page wrapper: the soft light and grid highlight that follow the mouse.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = root.current;
    if (!r) return;
    const b = r.getBoundingClientRect();
    r.style.setProperty("--mx", e.clientX - b.left + "px");
    r.style.setProperty("--my", e.clientY - b.top + "px");
  };
  return (
    <div
      ref={root}
      onMouseMove={onMove}
      style={{ color: "#0B1736", background: "#F7F9FC", width: "100%", minHeight: "100vh", overflow: "hidden", position: "relative", isolation: "isolate" }}
    >
      <div className="glow" aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, pointerEvents: "none" }} />
      <div className="gridhi" aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, pointerEvents: "none" }} />
      {children}
    </div>
  );
}
