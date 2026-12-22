// Founders and principles on the About page. Photos live in public/team/.
const FOUNDERS = [
  {
    name: "Bryan Rosenthal",
    role: "CEO & Co-founder",
    photo: "/team/bryan-rosenthal.jpg",
    bio: "Bryan has worked in due diligence and investigations for about nine years. Before co-founding Clarytas, he helped build the compliance operations of an international compliance firm.",
  },
  {
    name: "Adrian Dorogan, CAMS",
    role: "Managing Director & Co-founder",
    photo: "/team/adrian-dorogan.jpg",
    bio: "Adrian is a Certified Anti-Money Laundering Specialist (CAMS). He built compliance operations at an international firm together with Bryan, and now leads investigations and training at Clarytas.",
  },
];
const BELIEFS = ["Evidence over scores", "Analysts stay in control", "Coverage is stated honestly", "Escalate when automation reaches its limits"];

export default function Founders() {
  return (
    <div className="fd">
      <div className="fd-grid">
        {FOUNDERS.map((f) => (
          <figure key={f.name} className="fd-card">
            <img src={f.photo} alt={f.name} width={800} height={800} loading="lazy" />
            <figcaption>
              <b>{f.name}</b>
              <span className="fd-role">{f.role}</span>
              <p>{f.bio}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="fd-beliefs">
        <div>
          <span className="eyebrow">Our approach</span>
          <p>We believe AI should extend what investigators can do, not hide the evidence behind their decisions. We build around real research workflows and the judgment needed to interpret findings.</p>
        </div>
        <ul>{BELIEFS.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
    </div>
  );
}
