"use client";
import { useState } from "react";

// Interactive ownership map with fictional entities. Select a node to see the evidence behind it.
const NODES = [
  { id: "subject", name: "Lumen Quay SRL", role: "Supplier under review", x: 50, y: 20, tone: "subject", text: "Two registered shareholders in the trade registry extract. Active, filings up to date.", source: "Trade registry extract (fictional)" },
  { id: "minority", name: "Rill Fund", role: "Minority shareholder · 40%", x: 16, y: 50, tone: "ok", text: "Investment fund holding 40% of the supplier. No adverse findings.", source: "Shareholder register (fictional)" },
  { id: "holding", name: "Arcwell Holdings Ltd", role: "Holding company · 60%", x: 50, y: 56, tone: "info", text: "Holds the controlling 60% stake. Registered abroad; its own shareholders are disclosed in a separate register.", source: "Foreign company register (fictional)" },
  { id: "claim", name: "Civil claim", role: "Delivery dispute · withdrawn", x: 84, y: 50, tone: "ok", text: "A delivery dispute filed against the supplier was withdrawn. No judgment recorded.", source: "Court portal (fictional)" },
  { id: "owner", name: "Mira Vale", role: "Indirect owner · potential name match", x: 74, y: 86, tone: "risk", text: "Controls Arcwell. The name matches a person in a sanctions-related press report, but date of birth is not confirmed. Flagged for analyst review, not attributed.", source: "UBO register and media report (fictional)" },
];
const LINKS: [string, string, string][] = [
  ["minority", "subject", "40%"],
  ["holding", "subject", "60%"],
  ["claim", "subject", ""],
  ["owner", "holding", "controls"],
];

export default function OwnershipMap() {
  const [sel, setSel] = useState("owner");
  const cur = NODES.find((n) => n.id === sel)!;
  const at = (id: string) => NODES.find((n) => n.id === id)!;
  return (
    <div className="om">
      <div className="om-map" role="group" aria-label="Ownership map, fictional example">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {LINKS.map(([a, b]) => {
            const A = at(a), B = at(b);
            const hot = a === "owner" || (a === "holding" && sel === "owner");
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className={hot ? "om-l hot" : "om-l"} />;
          })}
        </svg>
        {LINKS.filter((l) => l[2]).map(([a, b, label]) => {
          const A = at(a), B = at(b);
          return (
            <span key={"l" + a} className="om-tag" style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }}>{label}</span>
          );
        })}
        {NODES.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`om-node t-${n.tone}`}
            aria-pressed={sel === n.id}
            onClick={() => setSel(n.id)}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <b>{n.name}</b>
            <span>{n.role}</span>
          </button>
        ))}
      </div>
      <div className="om-card" aria-live="polite">
        <span className="eyebrow">Selected entity</span>
        <h3>{cur.name}</h3>
        <p className="om-role">{cur.role}</p>
        <p>{cur.text}</p>
        <p className="om-src">Source: {cur.source}</p>
        <p className="om-note">Fictional example. Select another entity on the map to inspect its evidence.</p>
      </div>
    </div>
  );
}
