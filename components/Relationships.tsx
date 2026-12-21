// Who we work with. Shown on /partners/ and summarised on the homepage.
export const RELATIONSHIPS = [
  { name: "BDO GCI", kind: "Claire client", text: "BDO GCI uses Claire for due diligence research." },
  { name: "Maltego", kind: "Training partner", text: "Clarytas is a Maltego partner and arranges training on the Maltego platform." },
  { name: "OSINT Moldova", kind: "OSINT community", text: "Clarytas presented at OSINT Moldova's Operation M-03 Arhiva in Chișinău, on the limits of AI and the role of archival research." },
  { name: "OpenCorporates", kind: "Data source", text: "Claire uses OpenCorporates for company records." },
];

export default function Relationships() {
  return (
    <section id="relationships" className="rel">
      <span className="eyebrow">Our relationships</span>
      <h2 className="ip-h2">Who we work with</h2>
      <div className="rel-grid">
        {RELATIONSHIPS.map((r) => (
          <div key={r.name} className="rel-card">
            <span className="rel-kind">{r.kind}</span>
            <b>{r.name}</b>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
