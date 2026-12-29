import Faq from "@/components/Faq";
import Workflow from "@/components/Workflow";
import PartnerForm from "@/components/PartnerForm";
import { Programs, PROGRAMS } from "@/components/Grow";
import Relationships from "@/components/Relationships";
/* Generated from the approved mockup (Partners.html); edit freely. */

export default function PartnersContent() {
  return (
    <>
      <section style={{ position: "relative", paddingTop: "clamp(42px, 5.8vw, 72px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}>
        <div className="gridbg" style={{ position: "absolute", inset: "0", zIndex: "-1" }} aria-hidden="true"></div>
        <div
          className="orb"
          style={{
            width: "520px",
            height: "520px",
            left: "-140px",
            top: "-120px",
            background: "rgba(31,91,255,.32)",
            zIndex: "-1",
          }}
          aria-hidden="true"
        ></div>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <h1 className="t-page">
              Grow with Clarytas
            </h1>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#475569",
                maxWidth: "640px",
                fontWeight: 400,
              }}
            >
              Your clients already need due diligence. Refer them, resell our reports under your own brand or build screening
              into your product, with support from our team.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="#apply" className="btn-primary">
                Become a partner
              </a>
              <a href="#programs" className="btn-ghost">
                See the programs
              </a>
            </div>
          </div>
          <div className="panel" role="table" aria-label="How partners earn" style={{ flex: "1 1 340px" }}>
            <div className="panel-head">How you earn</div>
            {PROGRAMS.map((x) => (
              <div key={x.key} className="panel-row" role="row">
                <strong role="cell">{x.verb}</strong>
                <span role="cell">{x.paid}</span>
              </div>
            ))}
            <div className="panel-foot">Terms are set in your partner agreement.</div>
          </div>
        </div>
      </section>
      <section id="programs" style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              Four ways to partner
            </h2>
          </div>
          <Programs />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              What every partner gets
            </h2>
          </div>
          <ul
            style={{
              margin: "0",
              padding: "0",
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Revenue share or partner pricing, depending on the program</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Demo access, sales decks and sample reports</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Analyst support from certified Clarytas investigators</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Co-marketing with Clarytas, Vector and Academia OSINT</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>A named partner manager and joint account planning</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap" style={{ paddingTop: "clamp(51px, 7.0vw, 88px)", paddingBottom: "clamp(51px, 7.0vw, 88px)" }}>
          <Relationships />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              From first call to first client
            </h2>
          </div>
          <Workflow label="From first call to first client" steps={[{"icon": "user", "title": "Apply", "text": "Tell us about your firm, your clients and the program that fits."}, {"icon": "gear", "title": "Get set up", "text": "We agree terms, train your team and give you partner access to the platform."}, {"icon": "grow", "title": "Grow together", "text": "Joint pitches, co-branded material and a named partner manager."}]} />
        </div>
      </section>
      <section id="apply" className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap pa" style={{ paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}>
          <div>
            <h2 className="t-sec">
              Become a partner
            </h2>
            <p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#475569" }}>
              Tell us about your firm. We will reply by email with the program and the terms that fit.
            </p>
          </div>
          <PartnerForm />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              Partner questions
            </h2>
          </div>
          <div style={{ borderTop: "1px solid rgba(27,58,107,.12)" }}>
            <Faq path="/partners" />
          </div>
        </div>
      </section>
    </>
  );
}
