// Content of /resources/toolkit/. The PDF in public/downloads is printed from this page: run `node scripts/pdf.mjs` after editing.
import Link from "next/link";

const PROMPTS = [
  {
    t: "Plan the research before searching",
    use: "Use it first, before any search, so you can later compare what was planned with what was done.",
    p: `You are assisting with enhanced due diligence.
Subject: [full name or company name]
Known identifiers: [date of birth, registry number, country, role]
Decision this supports: [for example, onboarding a distributor]

List the questions we need to answer before making this decision. For each question, name the type of source that could answer it, the languages to search in, and what we would not be able to confirm from public sources. Do not search yet and do not state any facts about the subject.`,
    why: "The last sentence matters. Without it, many tools begin to answer from memory, and those answers have no source.",
  },
  {
    t: "Generate name variants",
    use: "Use it when the subject’s name can be written in more than one script or spelling.",
    p: `List the spellings under which this name could appear in public records and media: [name].
Include transliterations from and into [Cyrillic / Romanian / other], versions with and without diacritics, reversed name order, and common shortened forms. Mark which variants are common and which are rare. Do not include information about any real person with this name.`,
    why: "Keep the list in your file. It proves which variants were searched, and it shows the next reviewer what was left out.",
  },
  {
    t: "Extract facts from a document you supply",
    use: "Use it with a registry extract, a filing or an article that you have opened yourself.",
    p: `Use only the document below. Extract every statement about [subject]. For each one give: the statement, the exact quotation that supports it, the page or paragraph, and whether it is a fact on record, an allegation, or the author’s opinion. If the document does not say something, write “not stated”.

[paste the document]`,
    why: "Asking for the exact quotation makes checking quick. If you cannot find the quotation in the document, discard the statement.",
  },
  {
    t: "Challenge an identity match",
    use: "Use it whenever a search result shares the subject’s name.",
    p: `Subject identifiers: [date of birth, nationality, role, employer, associated companies]
Search result: [paste the text]

Compare the two. Make a table with the columns identifier, subject, result, and match, conflict or unknown. Then give the strongest argument that they are two different people. Do not conclude that they are the same person on the basis of the name alone.`,
    why: "Models tend to agree with the question. Asking for the case against the match reduces the risk of attaching the wrong story to the subject.",
  },
  {
    t: "Review the draft for gaps",
    use: "Use it on a finished draft, before an analyst signs it.",
    p: `Review the draft report below as a sceptical compliance reviewer. List:
1. statements without a source
2. allegations written as facts
3. conclusions that go further than the evidence
4. languages, periods or source types that were not searched
5. questions the client is likely to ask that the report does not answer
Quote the sentence for each point. Do not rewrite the report.

[paste the draft]`,
    why: "This gives the reviewer a list to work through. It does not replace the reviewer, because the tool cannot know which records it never saw.",
  },
];

const TOOLS = [
  ["General AI chat assistants", "Planning, summarising documents you supply, translation, drafting", "May state facts without a source. Coverage of registries and courts is not documented.", "Can I open the source of every statement? What happens to the data I paste in?"],
  ["AI search and research tools", "Finding open web pages quickly, with links", "Limited to what is openly online. Many registries and court portals are not.", "Which languages and sites were searched? Does the linked page really say this?"],
  ["Screening databases", "Sanctions, PEP and watchlist checks at volume", "Return names, not explanations. False positives need review.", "How often are the lists updated? Which identifiers are compared?"],
  ["Due diligence platforms", "Combining registry, court, media and list data in one cited report", "Coverage varies by country. The report must say what was missing.", "Can I see coverage by country? Are limitations written in the report?"],
  ["Human-led investigation", "Offline records, conflicting facts, judgement", "Slower and more expensive. Depends on the investigator.", "What will be searched, and where are the limits of the scope?"],
];

const CHECK = [
  { t: "Identity", p: ["At least two independent identifiers match, not only the name", "Name variants and other scripts were searched", "Matches that were ruled out are recorded with the reason", "Findings with unconfirmed identity are marked as possible"] },
  { t: "Coverage", p: ["The sources searched are listed", "The languages and the period covered are stated", "Sources that failed or were unavailable are listed", "Local registries and courts were checked, not only international databases", "“No results” can be told apart from “not searched”"] },
  { t: "Evidence", p: ["Every material statement has a source you can open", "You opened the source, and it says what the report says", "Quotations and figures match the original", "Allegations, charges and convictions are kept apart", "Later developments were checked: appeals, corrections, withdrawals", "Findings that rest on one weak source are marked"] },
  { t: "Decision", p: ["Ownership is followed to a natural person, or the gap is stated", "Conclusions go no further than the evidence", "Open questions are listed, with who will answer them", "A named person reviewed the report and signed it off", "The next review date is set"] },
];

const GAPS = [
  ["What did we need to know?", "The question, in one sentence", "Who ultimately owns the distributor?"],
  ["What did we find?", "The fact and its source", "One registered shareholder, a nominee company. Registry extract."],
  ["What is missing?", "The record or fact, not a general remark", "The person behind the nominee. The ownership register returned no entry."],
  ["Why is it missing?", "Not searched, not available, not public, or conflicting", "Not available in public records."],
  ["Could it change the decision?", "Yes or no, and why", "Yes. A sanctioned owner would stop the agreement."],
  ["What closes the gap?", "Action, person and date", "Request the nominee agreement from the company before signing."],
];

export default function Toolkit() {
  return (
    <div className="tk">
      <img src="/brand/clarytas-logo-dark.png" alt="" className="printonly" />
      <section>
        <h2 className="ip-h2">Five prompts for enhanced due diligence</h2>
        <p className="ip-intro">Replace the text in square brackets. Before you paste client or personal data into any AI tool, check that your firm’s policy and the tool’s terms allow it.</p>
        <div className="tk-prompts">
          {PROMPTS.map((x) => (
            <div key={x.t} className="tk-prompt">
              <h3>{x.t}</h3>
              <p>{x.use}</p>
              <pre>{x.p}</pre>
              <p><strong>Why it works:</strong> {x.why}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="ip-h2">Which type of tool for which job</h2>
        <p className="ip-intro">Most teams need more than one. The last column is what to ask before you rely on the result.</p>
        <div className="ip-tablewrap">
          <table className="ip-table">
            <thead><tr><th scope="col">Type</th><th scope="col">Good at</th><th scope="col">Watch for</th><th scope="col">Ask</th></tr></thead>
            <tbody>{TOOLS.map(([a, ...r]) => <tr key={a}><th scope="row">{a}</th>{r.map((c, i) => <td key={c} data-l={["Good at", "Watch for", "Ask"][i]}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="ip-h2">The 20-point verification checklist</h2>
        <p className="ip-intro">Go through it before an AI-assisted report is relied on. A “no” is not a failure, but it belongs in the limitations section.</p>
        <div className="tk-check">
          {CHECK.map((g) => (
            <div key={g.t} className="tk-prompt">
              <h3>{g.t}</h3>
              <ul>{g.p.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="ip-h2">Gap analysis framework</h2>
        <p className="ip-intro">Fill in one table for each open question. The example uses the company from our fictional <Link href="/platform/reports/sample/">sample report</Link>.</p>
        <div className="ip-tablewrap">
          <table className="ip-table">
            <thead><tr><th scope="col">Question</th><th scope="col">What to write</th><th scope="col">Example</th></tr></thead>
            <tbody>{GAPS.map(([a, ...r]) => <tr key={a}><th scope="row">{a}</th>{r.map((c, i) => <td key={c} data-l={["What to write", "Example"][i]}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
