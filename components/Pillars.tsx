import Workflow from "@/components/Workflow";

// Homepage: how a check works, step by step. The AI behind it is presented in components/Agentic.tsx.

export default function Pillars() {
  return (
    <section className="pillars pl-steps" aria-labelledby="pl-h">
      <div className="wrap">
        <h2 id="pl-h" className="pl-h">How a Clarytas check works.</h2>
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
