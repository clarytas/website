// Founders on the About page. Photos live in public/team/.
const FOUNDERS = [
  { name: "Bryan Rosenthal", role: "CEO & Co-founder", photo: "/team/bryan-rosenthal.jpg" },
  { name: "Adrian Dorogan", role: "Managing Director & Co-founder", photo: "/team/adrian-dorogan.jpg" },
];

export default function Founders() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 320px))", gap: "24px" }}>
      {FOUNDERS.map((f) => (
        <figure key={f.name} style={{ margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
          <img
            src={f.photo}
            alt={f.name}
            width={800}
            height={800}
            loading="lazy"
            style={{ width: "100%", height: "auto", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: "18px", border: "1px solid rgba(160,190,255,.14)", display: "block" }}
          />
          <figcaption style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span style={{ color: "#FFFFFF", fontSize: "17px" }}>{f.name}</span>
            <span style={{ color: "#8FA0C2", fontSize: "14px" }}>{f.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
