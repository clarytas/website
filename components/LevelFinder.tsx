"use client";
import { useState } from "react";
import Link from "next/link";

// "Find your level": three questions, one recommended service level.
const Q = [
  { q: "Who are you checking?", a: ["Routine suppliers or customers", "A founder, executive or investor", "A complex corporate group"] },
  { q: "What have you found so far?", a: ["No known concerns", "A possible name match", "Conflicting evidence"] },
  { q: "What do you need?", a: ["Initial screening", "Verified findings for a file", "A detailed investigation"] },
];
const LEVELS = [
  { code: "L1", name: "AI Screening", text: "Routine checks and high-volume screening. An automated, cited report without analyst review.", inc: ["Screening and cited report"] },
  { code: "L2", name: "Analyst Review", text: "For investment decisions and audit files. An analyst verifies material findings against the underlying records.", inc: ["Screening and cited report", "Analyst verification"] },
  { code: "L3", name: "Full Investigation", text: "For complex ownership, disputed facts or high exposure. A senior investigator directs the research.", inc: ["Screening and cited report", "Analyst verification", "Manual registry and archive research"] },
];

export default function LevelFinder() {
  const [ans, setAns] = useState([0, 0, 0]);
  const [shown, setShown] = useState(false);
  const lvl = Math.max(...ans);
  const L = LEVELS[lvl];
  return (
    <div className="lf">
      <form
        className="lf-form"
        onSubmit={(e) => {
          e.preventDefault();
          setShown(true);
        }}
      >
        <span className="eyebrow">Find your level</span>
        <h2>Which service fits my case?</h2>
        {Q.map((x, i) => (
          <label key={x.q} className="lf-q">
            <span>{x.q}</span>
            <select
              className="fi"
              value={ans[i]}
              onChange={(e) => {
                const n = [...ans];
                n[i] = Number(e.target.value);
                setAns(n);
                setShown(false);
              }}
            >
              {x.a.map((o, j) => <option key={o} value={j}>{o}</option>)}
            </select>
          </label>
        ))}
        <button type="submit" className="btn-primary" style={{ border: 0, cursor: "pointer", alignSelf: "flex-start" }}>Show recommendation</button>
      </form>
      <div className={"lf-out" + (shown ? " on" : "")} aria-live="polite">
        {shown ? (
          <>
            <span className="eyebrow">Recommended · {L.code}</span>
            <h3>{L.name}</h3>
            <p>{L.text}</p>
            <ul>
              {LEVELS[2].inc.map((t, j) => (
                <li key={t} className={j < L.inc.length ? "y" : "n"}>{t}</li>
              ))}
            </ul>
            <Link href="/contact/?topic=pricing" className="btn-primary">Discuss {L.code}</Link>
          </>
        ) : (
          <p className="lf-wait">Answer the three questions to see which level we would suggest. You can always start lower and escalate later without starting over.</p>
        )}
      </div>
    </div>
  );
}
