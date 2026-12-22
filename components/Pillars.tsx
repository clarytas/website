import Workflow from "@/components/Workflow";

// Homepage: how a check works, step by step, and the AI behind it.
const SOURCES = ["Sanctions", "PEP", "Courts", "Registries", "Media", "Owners", "Regulators"];

export default function Pillars() {
  return (
    <section className="pillars" aria-labelledby="pl-h">
      <div className="wrap">
        <h2 id="pl-h" className="pl-h">How a Clarytas check works.</h2>
        <div className="pl-card pl-ai pl-row">
          <div className="pl-viz" aria-hidden="true">
            <div className="pl-core">
              <img src="/brand/clarytas-mark.png" alt="" />
              <span>Claire</span>
            </div>
            {SOURCES.map((s, i) => (
              <span key={s} className="pl-src" style={{ ["--a" as string]: `${(360 / SOURCES.length) * i}deg`, ["--d" as string]: `${i * 0.35}s` }}>
                <i className="pl-ray" />
                <b>{s}</b>
              </span>
            ))}
          </div>
          <div className="pl-txt">
            <h3>Claire does the groundwork</h3>
            <p>Claire, the Clarytas AI, plans the research, reads records and media, and separates confirmed findings from name-only matches. People decide what matters.</p>
            <a href="/platform/how-it-works/">How Claire works →</a>
          </div>
        </div>
        <Workflow
          label="How a Clarytas check works"
          steps={[
            { icon: "search", title: "Query the records", text: "Sanctions, PEP, litigation, corporate records and media." },
            { icon: "link", title: "Connect the findings", text: "People, companies and events in one subject file." },
            { icon: "check", title: "Add an analyst", text: "A certified analyst checks the findings when a decision needs it." },
            { icon: "doc", title: "Get a sourced report", text: "Material findings are linked to their sources." },
          ]}
        />
      </div>
    </section>
  );
}
