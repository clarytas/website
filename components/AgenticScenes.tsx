"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import SourceLand from "@/components/SourceLand";

/* The two moving scenes of the "Agentic AI" section. Each one is a list of steps: a step shows more of the scene,
   and the styles (.sc-*) move it in. The company and the people are invented, the same as in the film of the homepage. */

/** Counts the steps while the scene is on the screen. The last step is the whole scene. */
function useSteps(times: number[]) {
  const stage = useRef<HTMLDivElement | null>(null);
  const last = times.length;
  const [step, setStep] = useState(last);
  const [isSeen, setIsSeen] = useState(false);
  const [isStopped, setIsStopped] = useState(true);

  useEffect(() => {
    if (!stage.current) return;
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isNew = true;
    const seen = new IntersectionObserver(
      ([entry]) => {
        setIsSeen(entry.isIntersecting);
        if (!entry.isIntersecting || !isNew || isCalm) return;
        isNew = false;
        setIsStopped(false);
        setStep(0);
      },
      { threshold: 0.35 }
    );
    seen.observe(stage.current);
    return () => seen.disconnect();
  }, []);

  const isMoving = isSeen && !isStopped;
  useEffect(() => {
    if (!isMoving) return;
    const next = setTimeout(() => setStep(step >= last ? 0 : step + 1), step >= last ? 6000 : times[step]);
    return () => clearTimeout(next);
  }, [isMoving, step, last, times]);

  return { stage, step, isMoving, toggle: () => setIsStopped(!isStopped), isStopped };
}

type Scene = ReturnType<typeof useSteps>;

function Stage({ scene, name, label, children }: { scene: Scene; name: string; label: string; children: ReactNode }) {
  const { stage, toggle, isStopped } = scene;
  return (
    <div className={`sc sc-${name}`} ref={stage}>
      <div className="sc-in" role="img" aria-label={label}>
        {children}
      </div>
      <button type="button" onClick={toggle} aria-label={isStopped ? "Play the animation" : "Pause the animation"}>
        <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={isStopped ? "M3.5 1.5v11l8.5-5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} />
        </svg>
      </button>
    </div>
  );
}

const on = (isOn: boolean, name: string) => `${name} sc-m${isOn ? " is-on" : ""}`;
const Tick = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.2 6.4 4.9 9l5-6" />
  </svg>
);

/* Claire at work, drawn as in the platform: her sign, a line to each source, a mark on each finished one. */
const SOURCES = [
  ["Sanctions and PEP", "3 results"],
  ["Company registers", "7 results"],
  ["Ownership", "3 results"],
  ["Courts", "4 results"],
  ["Regulators", "No results"],
  ["Adverse media", "2 results"],
  ["News", "5 results"],
];
const ROW = 29;
const TALL = SOURCES.length * ROW;
const COLUMNS = 48;
/** Each square lights a little before or after its column, so the edge of the bar looks scattered. */
const SQUARES = Array.from({ length: COLUMNS * 3 }, (_, i) => {
  const noise = ((i * 37) % 101) / 101;
  return { at: ((i % COLUMNS) + noise * 5) / (COLUMNS + 5), noise };
});
/** A question, the sources one by one, then the owners, the answer and the analyst. */
const FIRST = 3;
const ANSWER = FIRST + SOURCES.length + 1;
const CLAIRE = [500, 900, 800, ...SOURCES.map((_, i) => [900, 620, 700, 520, 480, 560, 520][i]), 1100, 1500, 1300, 1700, 600];

function Orb() {
  return (
    <div className="cw-orb">
      <svg viewBox="-1 -1 30 32" fill="none">
        <path
          d="M14.999 0C20.1305 0 24.6599 2.57735 27.3643 6.50781C26.5503 6.76007 25.7861 7.12655 25.0908 7.58789C22.9732 3.49598 18.7044 0.697266 13.7793 0.697266C6.74796 0.697526 1.04708 6.39803 1.04688 13.4297C1.04688 20.4615 6.74783 26.1618 13.7793 26.1621C17.8256 26.1621 21.4277 24.2719 23.7598 21.3291C24.759 22.3142 25.9906 23.065 27.3643 23.4912C24.66 27.422 20.1308 30 14.999 30C6.71527 29.9998 0 23.2842 0 15C0 6.71584 6.71527 0.000182985 14.999 0Z"
          fill="#1F5BFF"
        />
      </svg>
      <div className="cw-dots">
        <svg className="cw-spin" viewBox="0 0 104 104" fill="none">
          <circle cx="52" cy="52" r="49" stroke="#98A1BC" strokeWidth="4" strokeDasharray="1 7.55" />
        </svg>
      </div>
      <div className="cw-ring">
        <div className="cw-spin">
          <i />
        </div>
      </div>
    </div>
  );
}

function Working({ step }: { step: number }) {
  const checking = step - FIRST;
  const isReady = checking >= SOURCES.length;
  const progress = Math.min(1, (checking + 0.6) / SOURCES.length);
  const middle = TALL / 2;
  return (
    <div className={`${on(step >= 2 && step < ANSWER, "cw")}${step >= ANSWER ? " is-gone" : ""}`}>
      <div className="cw-tree">
        <Orb />
        <svg className="cw-lines" viewBox={`0 0 160 ${TALL}`} preserveAspectRatio="none" fill="none" style={{ height: TALL }}>
          {SOURCES.map(([source], i) => {
            const y = i * ROW + ROW / 2;
            return (
              <g key={source}>
                <path
                  className="cw-line"
                  pathLength="100"
                  style={{ transitionDelay: `${i * 0.05}s`, stroke: i < checking ? "#8FB0FF" : undefined }}
                  d={`M0 ${middle} C70 ${middle} 70 ${y} 160 ${y}`}
                />
                {(i === checking || isReady) && (
                  <path
                    className="cw-flow"
                    pathLength="100"
                    style={{ animationDelay: `-${(i * 0.22).toFixed(2)}s` }}
                    d={`M160 ${y} C70 ${y} 70 ${middle} 0 ${middle}`}
                  />
                )}
              </g>
            );
          })}
        </svg>
        <ul>
          {SOURCES.map(([source, found], i) => (
            <li key={source} className={i < checking ? "is-done" : i === checking ? "is-now" : undefined} style={{ height: ROW }}>
              <i />
              <b>{source}</b>
              <span>{i < checking ? found : i === checking ? "Checking" : ""}</span>
              <u>
                <Tick />
              </u>
            </li>
          ))}
        </ul>
      </div>
      <div className="sc-row cw-now">
        <b>{isReady ? "Putting it together" : `Checking: ${SOURCES[Math.max(0, checking)][0]}`}</b>
        <span>{Math.min(SOURCES.length, Math.max(0, checking))} checked</span>
      </div>
      <div className="cw-bar">
        {SQUARES.map(({ at, noise }, i) => (
          <i
            key={i}
            style={{
              background: at < progress ? (noise > 0.66 ? "#1F5BFF" : noise > 0.33 ? "#5B87FF" : "#9DB9FF") : undefined,
              animationDelay: `-${(noise * 2.4).toFixed(2)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function ClaireScene() {
  const scene = useSteps(CLAIRE);
  const { step } = scene;
  const past = step - ANSWER;
  return (
    <Stage
      scene={scene}
      name="claire"
      label="Example with an invented company. The question is who is behind Halvorne Shipping Ltd. Claire checks seven kinds of sources, finds that a person on sanctions lists owns 55% of it, and shows the sources. The analyst confirms that it is the right person."
    >
      <p className={on(step >= 1, "sc-ask")}>Who is really behind Halvorne Shipping Ltd?</p>
      <Working step={step} />
      <div className={on(past >= 0, "sc-answer")}>
        <div className={`sc-chain${past >= 0 ? " is-on" : ""}`}>
          <span className="is-listed">
            <b>Leon Dravane</b>On 3<em> sanctions</em> lists
          </span>
          <i>100%</i>
          <span>
            <b>Corvessa<em> Holdings</em></b>Holding company
          </span>
          <i>55%</i>
          <span className="is-subject">
            <b>Halvorne<em> Shipping</em></b>On no list
          </span>
        </div>
        <div className={on(past >= 1, "sc-found")}>
          <div className="sc-row">
            <b>The company is on no list. Its owner is.</b>
            <span className="sc-high">High risk</span>
          </div>
          <p>Leon Dravane owns 55% through Corvessa Holdings Ltd. Check the ownership rules before you sign.</p>
          <span className="sc-chips">
            {["Company register", "OFAC", "EU", "UK"].map((source) => (
              <i key={source}>{source}</i>
            ))}
          </span>
        </div>
        <div className={on(past >= 2, "sc-check")}>
          <span>
            Is this the right <em>Leon Dravane</em>
            <s>person</s>?
          </span>
          <span className={`sc-yes${past >= 4 ? " is-on" : ""}${past === 3 ? " is-near" : ""}`}>
            <span>Confirm</span>
            <span>
              <Tick /> Confirmed by your analyst
            </span>
          </span>
        </div>
      </div>
    </Stage>
  );
}

const ASSISTANT = [500, 1000, 1200, 500, 1200, 700, 2600, 900, 900];
const Tool = ({ isOn, isDone, name, found }: { isOn: boolean; isDone: boolean; name: string; found: string }) => (
  <div className={`${on(isOn, "sc-tool")}${isDone ? " is-done" : ""}`}>
    <img src="/brand/clarytas-mark.png" alt="" />
    <span>
      <b>Clarytas</b> {name}
    </span>
    <em>{found}</em>
    <u>{isDone && <Tick />}</u>
  </div>
);

export function AssistantScene() {
  const scene = useSteps(ASSISTANT);
  const { step } = scene;
  return (
    <Stage
      scene={scene}
      name="own"
      label="Example with an invented company. You ask your own assistant to check the owners of Halvorne Shipping Ltd. It runs two Clarytas searches, for owners and for sanctions, reports a possible match, and drafts a report when you agree."
    >
      <div className={`sc-talk${step >= 8 ? " is-up" : ""}`}>
        <p className={on(step >= 1, "sc-ask")}>Check the owners of Halvorne Shipping Ltd.</p>
        <div className={on(step >= 2, "sc-tools")}>
          <Tool isOn={step >= 2} isDone={step >= 3} name="Beneficial ownership" found="3 holders" />
          <Tool isOn={step >= 4} isDone={step >= 5} name="Sanctions and PEP" found="1 possible match" />
          <SourceLand parts={2} done={step >= 5 ? 2 : step >= 3 ? 1 : 0} isMoving={scene.isMoving} />
        </div>
        <p className={on(step >= 6, "sc-say")}>
          Leon Dravane holds 55% through Corvessa Holdings Ltd. He is a possible match on the OFAC, EU and UK lists. Shall I
          draft a report?
        </p>
        <p className={on(step >= 7, "sc-ask")}>Yes, draft it.</p>
      </div>
      <div className={`sc-pages${step >= 8 ? " is-on" : ""}`}>
        <img src="/film/report-summary-1.webp" alt="" width="640" height="828" loading="lazy" />
        <img src="/film/report-cover-1.webp" alt="" width="640" height="828" loading="lazy" />
      </div>
    </Stage>
  );
}
