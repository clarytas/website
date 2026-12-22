// The partner programs in one place: homepage band, Partners page cards and the invitation on industry pages.
export const PROGRAMS = [
  {
    key: "refer",
    verb: "Refer",
    name: "Referral partners",
    short: "Introduce a client. We run the sale and the delivery.",
    paid: "Revenue share",
    fit: "Consultants, advisers and firms whose clients need due diligence.",
    you: "Introduce the client.",
    we: "Run the demo, the sale, the delivery and the support.",
    earn: "A share of the revenue from the clients you introduce.",
    p: "M4 12h13M12 6l6 6-6 6",
  },
  {
    key: "resell",
    verb: "Resell",
    name: "Reseller and value-added partners",
    short: "Offer due diligence reports under your own brand.",
    paid: "Partner pricing",
    fit: "Risk consultancies, law firms and compliance service firms.",
    you: "Sell Clarytas on its own or bundled with your services, under your brand.",
    we: "Provide the platform, the reports and analyst support.",
    earn: "You buy at partner pricing and bill your own client.",
    p: "M4 9l2-5h12l2 5M5 9v11h14V9M9 20v-6h6v6M4 9h16",
  },
  {
    key: "integrate",
    verb: "Integrate",
    name: "Technology partners",
    short: "Add screening to your own software through our API or MCP.",
    paid: "Commercial agreement",
    fit: "Software vendors and data providers.",
    you: "Connect your product and offer screening inside your own workflow.",
    we: "Provide the API, Clarytas MCP and technical support.",
    earn: "Terms agreed for each integration.",
    p: "M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3",
  },
  {
    key: "teach",
    verb: "Teach",
    name: "Training partners",
    short: "Deliver investigator and compliance training with us.",
    paid: "Per course",
    fit: "Universities, associations and training providers.",
    you: "Bring the audience and host the course.",
    we: "Deliver it with you, together with Academia OSINT, part of Clarytas Group.",
    earn: "Terms agreed for each course.",
    p: "M3 9l9-5 9 5-9 5zM7 11.5V17c3 2 7 2 10 0v-5.5M21 9v6",
  },
];

export const applyHref = (key?: string) => `/partners/${key ? `?type=${key}` : ""}#apply`;

const Icon = ({ p }: { p: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={p} />
  </svg>
);

// Homepage band.
export default function Grow() {
  return (
    <section id="grow" className="grow" aria-labelledby="grow-h">
      <div className="wrap">
        <div className="grow-box">
          <div className="grow-top">
            <div className="grow-copy">
              <span className="grow-eye">Partner program</span>
              <h2 id="grow-h">Grow with Clarytas.</h2>
              <p>Your clients already need due diligence. Bring it to them with us, and earn from it.</p>
              <a href="/partners/#apply" className="grow-btn">Become a partner</a>
            </div>
            <svg className="grow-loop" viewBox="0 0 460 250" role="img" aria-label="You introduce a client to Clarytas and earn a share of the revenue">
              <path className="gl-base" d="M112 87C160 6 300 6 348 87M348 163C300 244 160 244 112 163" />
              <path className="gl-run" d="M112 87C160 6 300 6 348 87" />
              <path className="gl-run gl-back" d="M348 163C300 244 160 244 112 163" />
              <circle cx="80" cy="125" r="50" /><circle cx="380" cy="125" r="50" />
              <text x="80" y="131" className="gl-node">You</text>
              <text x="380" y="131" className="gl-node">Clarytas</text>
              <text x="230" y="72" className="gl-lab">You introduce a client</text>
              <text x="230" y="188" className="gl-lab">You earn a share</text>
            </svg>
          </div>
          <div className="grow-grid">
            {PROGRAMS.slice(0, 3).map((x) => (
              <a key={x.key} href={`/partners/#${x.key}`} className="grow-card">
                <span className="grow-ic"><Icon p={x.p} /></span>
                <b>{x.verb}</b>
                <span>{x.short}</span>
                <em>{x.paid}</em>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Partners page: one card per program.
export function Programs() {
  return (
    <div className="pg-grid">
      {PROGRAMS.map((x) => (
        <article key={x.key} id={x.key} className="pg-card">
          <div className="pg-head">
            <span className="grow-ic"><Icon p={x.p} /></span>
            <h3>{x.name}</h3>
          </div>
          <dl>
            <dt>Best for</dt><dd>{x.fit}</dd>
            <dt>You</dt><dd>{x.you}</dd>
            <dt>We</dt><dd>{x.we}</dd>
          </dl>
          <p className="pg-earn"><b>How you earn</b>{x.earn}</p>
          <a href={applyHref(x.key)}>Apply for this program →</a>
        </article>
      ))}
    </div>
  );
}

// Invitation on the industry pages whose readers serve clients of their own.
export function PartnerInvite({ text, type }: { text: string; type: string }) {
  return (
    <section className="grow grow-slim" aria-labelledby="invite-h">
      <div className="wrap">
        <div className="grow-box">
          <div className="grow-copy">
            <h2 id="invite-h">Offer this to your own clients.</h2>
            <p>{text}</p>
          </div>
          <div className="grow-acts">
            <a href={applyHref(type)} className="grow-btn">Become a partner</a>
            <a href="/partners/" className="grow-link">See the programs →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
