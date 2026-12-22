// Fictional sample report shown at /platform/reports/sample/. Every name, number and source below is invented.
// The PDF in public/downloads is printed from this page: run `node scripts/pdf.mjs` after editing (see README).

const SOURCES = [
  { t: "Company registry extract, Example Holdings Ltd., company no. EX-10482, retrieved 2 December 2026.", tier: "Tier 1, official record" },
  { t: "Annual accounts of Example Holdings Ltd. for 2024 and 2025, filed with the company registry.", tier: "Tier 1, official record" },
  { t: "Beneficial ownership register, search by company number, 2 December 2026. No entry returned.", tier: "Tier 1, official record" },
  { t: "Sanctions lists of OFAC, the EU, the UK and the UN, and a commercial PEP dataset, screened 2 December 2026.", tier: "Tier 1, official lists; commercial dataset" },
  { t: "The Harbour Gazette, “Port authority officials questioned over supply contracts”, 14 March 2023, in the local language.", tier: "Tier 2, regional newspaper" },
  { t: "The Harbour Gazette, “No charges so far in port inquiry”, 9 November 2023, in the local language.", tier: "Tier 2, regional newspaper" },
  { t: "National court portal, search by company and director names, 3 December 2026.", tier: "Tier 1, official record" },
  { t: "Example Holdings Ltd. company website, team page, archived 3 December 2026.", tier: "Company statement, not independent" },
];

const Ref = ({ n }: { n: number }) => (
  <sup>
    <a href={`#source-${n}`} aria-label={`Source ${n}`}>[{n}]</a>
  </sup>
);

export default function SampleReport() {
  return (
    <article className="rp" aria-label="Sample report, fictional">
      <div className="rp-top">
        <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" />
        <span>Enhanced due diligence report · Fictional sample</span>
      </div>

      <h2>Example Holdings Ltd.</h2>
      <p className="rp-note">
        This report is fictional. The company, the people, the newspaper and the records do not exist. It shows the structure and wording of a Clarytas report.
      </p>
      <div className="ip-tablewrap">
        <table className="ip-table">
          <tbody>
            <tr><th scope="row">Purpose</th><td>Review before signing a three-year distribution agreement</td></tr>
            <tr><th scope="row">Service level</th><td>L2, automated research with analyst review</td></tr>
            <tr><th scope="row">Research date</th><td>2 to 4 December 2026</td></tr>
            <tr><th scope="row">Period covered</th><td>1 January 2016 to 4 December 2026</td></tr>
            <tr><th scope="row">Languages</th><td>English and the local language, including two spelling variants per name</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Summary</h2>
      <p>
        Example Holdings Ltd. is an active distributor of marine equipment, incorporated in 2016. We found no sanctions or PEP matches for the company or its two current directors. Two points need an answer before the agreement is signed: who ultimately owns the company, and what became of a 2023 inquiry in which a former director was questioned.
      </p>
      <div className="ip-tablewrap">
        <table className="ip-table">
          <thead><tr><th scope="col">Area</th><th scope="col">Result</th><th scope="col">Status</th></tr></thead>
          <tbody>
            <tr><th scope="row">Corporate records</th><td>Active, accounts filed on time</td><td><span className="rp-flag ok">No concern</span></td></tr>
            <tr><th scope="row">Beneficial ownership</th><td>No beneficial owner identified in the records</td><td><span className="rp-flag risk">Unresolved</span></td></tr>
            <tr><th scope="row">Sanctions and PEP</th><td>One name match, ruled out</td><td><span className="rp-flag ok">No match</span></td></tr>
            <tr><th scope="row">Adverse media</th><td>Former director questioned in 2023, no charge found</td><td><span className="rp-flag warn">Clarify</span></td></tr>
            <tr><th scope="row">Litigation</th><td>One commercial claim, settled in 2021</td><td><span className="rp-flag ok">Low</span></td></tr>
          </tbody>
        </table>
      </div>

      <h2>Findings</h2>
      <h3>Company profile</h3>
      <p>
        The registry lists the company as active, with company number EX-10482 and two directors: Elena Marsh, appointed in 2019, and Tomas Virek, appointed in 2022.<Ref n={1} /> Accounts for 2024 and 2025 were filed within the legal deadline. Revenue was 4.1 million euros in 2025, compared with 3.8 million in 2024.<Ref n={2} />
      </p>
      <h3>Ownership and control</h3>
      <p>
        The only registered shareholder is Northmere Nominees Ltd., which holds 100 percent of the shares.<Ref n={1} /> The company’s name suggests that it holds shares for others, but we found no record that says for whom. A search of the beneficial ownership register returned no entry.<Ref n={3} /> We could not establish who ultimately owns or controls Example Holdings Ltd.
      </p>
      <h3>Sanctions and politically exposed persons</h3>
      <p>
        The company, its shareholder and both current directors were screened. One entry on a sanctions list carries the name Tomas Virek.<Ref n={4} /> It was ruled out: the listed person was born in 1951, and the director was born in 1984 according to the registry.<Ref n={1} />
      </p>
      <h3>Adverse media</h3>
      <p>
        In March 2023 a regional newspaper reported that Petar Dolan, then a director of the company, was questioned as part of an inquiry into port supply contracts.<Ref n={5} /> A second article in November 2023 said that no one had been charged.<Ref n={6} /> We found no later reporting. Mr Dolan left the board in April 2023.<Ref n={1} />
      </p>
      <p>
        <strong>Status:</strong> allegation. Being questioned does not establish wrongdoing, and the outcome of the inquiry is unknown.
      </p>
      <h3>Litigation and insolvency</h3>
      <p>
        The court portal lists one claim by a supplier over an unpaid invoice, filed in 2020 and closed by settlement in 2021. No insolvency proceedings were found.<Ref n={7} />
      </p>

      <h2>Identity basis</h2>
      <p>Why each result was, or was not, attributed to the subject.</p>
      <div className="ip-tablewrap">
        <table className="ip-table">
          <thead><tr><th scope="col">Person</th><th scope="col">Identifiers compared</th><th scope="col">Conclusion</th></tr></thead>
          <tbody>
            <tr><th scope="row">Petar Dolan, press article</th><td>Name, role and company match the registry. Date of birth not published.</td><td>Attributed, high confidence</td></tr>
            <tr><th scope="row">Tomas Virek, sanctions entry</th><td>Name matches. Year of birth and nationality do not.</td><td>Ruled out</td></tr>
            <tr><th scope="row">Elena Marsh</th><td>Name and role match the registry and the company website.<Ref n={8} /></td><td>Confirmed, no adverse results</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Limitations</h2>
      <ul>
        <li>Beneficial ownership remains unverified. The register returned no entry, and the reason is not stated.</li>
        <li>The court portal covers cases from 2018 onwards. Earlier cases would need a request to the court.</li>
        <li>The status of the 2023 inquiry was not confirmed with the authority. Such requests need the client’s approval.</li>
        <li>Social media was searched only for public pages in the company’s name.</li>
      </ul>

      <h2>Suggested next steps</h2>
      <ul>
        <li>Ask the company for a signed ownership declaration and the nominee agreement with Northmere Nominees Ltd.</li>
        <li>Ask whether the company or Mr Dolan received any notice linked to the 2023 inquiry, and whether he still has a role or an interest.</li>
        <li>If the answers are incomplete, extend the work to an L3 investigation before signing.</li>
      </ul>

      <h2>Sources</h2>
      <ol className="rp-src">
        {SOURCES.map((s, i) => (
          <li key={s.t} id={`source-${i + 1}`}>
            {s.t} <em>{s.tier}.</em>
          </li>
        ))}
      </ol>
      <p className="rp-note">In a real report, every source opens the original document or page.</p>
    </article>
  );
}
