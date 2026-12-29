import Link from "next/link";
import { AssistantScene, ClaireScene } from "@/components/AgenticScenes";
import { DEVELOPERS_LIVE } from "@/lib/developers";

// Homepage: what the AI does on its own, what the analyst decides, and how to run Clarytas from another assistant.
export default function Agentic() {
  return (
    <section id="agentic" className="pillars" aria-labelledby="ag-h">
      <div className="wrap">
        <h2 id="ag-h" className="pl-h">
          Agentic AI, <span className="ag-hl">with your analyst in charge.</span>
        </h2>
        <div className="ag-grid">
          <article className="pl-card ag-card">
            <ClaireScene />
            <h3>Ask Claire about a person or a company</h3>
            <p>
              Claire chooses the relevant checks, searches sanctions, corporate, court and media sources, and summarizes the
              findings with their sources. When you are ready, Claire drafts the report. Your analyst decides which results
              are about the subject and what they mean.
            </p>
            <Link href="/platform/how-it-works/">How Claire works →</Link>
          </article>
          <article className="pl-card ag-card">
            <AssistantScene />
            <h3>Use your own assistant</h3>
            <p>
              Connect an MCP-compatible assistant and it can run Clarytas searches and draft reports from the results you
              select. Available on paid plans, once Clarytas enables API access
              for your account.
            </p>
            <Link href={DEVELOPERS_LIVE ? "/developers/integration-guide/" : "/integrations/"}>See how it connects →</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
