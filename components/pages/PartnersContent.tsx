import Faq from "@/components/Faq";
import Workflow from "@/components/Workflow";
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
            <h1
              style={{
                margin: "0",
                fontWeight: "300",
                fontSize: "clamp(36px, 7.7vw, 54px)",
                lineHeight: "1.06",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              Grow with Clarytas
            </h1>
            <p
              style={{
                margin: "0",
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#475569",
                maxWidth: "640px",
                fontWeight: "300",
              }}
            >
              Partner with us to bring AI-powered due diligence to more clients. Refer, resell, integrate or teach: each
              programme comes with its own terms, support and a named partner manager.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a
                href="/contact/?topic=partnership"
                style={{
                  background: "linear-gradient(135deg,#1F5BFF,#2F7BFF)",
                  color: "#FFFFFF",
                  fontSize: "15px",
                  fontWeight: "600",
                  padding: "15px 26px",
                  borderRadius: "999px",
                  boxShadow: "0 8px 30px rgba(31,91,255,.45)",
                }}
              >
                Become a partner
              </a>
              <a
                href="#programmes"
                style={{
                  border: "1px solid rgba(27,58,107,.25)",
                  color: "#0B1736",
                  fontSize: "15px",
                  fontWeight: "500",
                  padding: "14px 26px",
                  borderRadius: "999px",
                }}
              >
                See the programmes
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="programmes" style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 5.7vw, 40px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              Four ways to partner
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "16px" }}>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.12)",
                background: "#FFFFFF",
                borderRadius: "18px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500", color: "#0B1736", lineHeight: "1.3" }}>
                Referral partners
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                For consultants, advisers and firms who meet clients with due diligence needs. Introduce a client, we
                run the sale and delivery, and you earn a share of the revenue.
              </p>
            </div>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.12)",
                background: "#FFFFFF",
                borderRadius: "18px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500", color: "#0B1736", lineHeight: "1.3" }}>
                Reseller and value-added partners
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                For risk consultancies and compliance service firms. Sell Clarytas under your own brand or bundle it
                with your services, with partner pricing and analyst support.
              </p>
            </div>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.12)",
                background: "#FFFFFF",
                borderRadius: "18px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500", color: "#0B1736", lineHeight: "1.3" }}>
                Technology partners
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                For software vendors and data providers. Connect your product to Clarytas through MCP and integrations,
                and offer screening inside your own workflow.
              </p>
            </div>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.12)",
                background: "#FFFFFF",
                borderRadius: "18px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "500", color: "#0B1736", lineHeight: "1.3" }}>
                Training partners
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                For universities, associations and training providers. Co-deliver investigator and compliance training
                with Academia OSINT, part of Clarytas Group.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 5.7vw, 40px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              Built to help you sell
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
              <span>Partner pricing and revenue share on every client</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Sales enablement: demo access, decks and sample reports</span>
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
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 5.7vw, 40px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              From first call to first client
            </h2>
          </div>
          <Workflow label="From first call to first client" steps={[{"icon": "user", "title": "Apply", "text": "Tell us about your firm, your clients and the programme that fits."}, {"icon": "gear", "title": "Get set up", "text": "We agree terms, train your team and give you partner access to the platform."}, {"icon": "grow", "title": "Grow together", "text": "Joint pitches, co-branded material and a named partner manager."}]} />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 5.7vw, 40px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              Partner questions
            </h2>
          </div>
          <div style={{ borderTop: "1px solid rgba(27,58,107,.12)" }}>
            <Faq path="/partners" />
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          borderTop: "1px solid rgba(27,58,107,.08)",
          paddingTop: "clamp(64px, 8.8vw, 110px)",
          paddingBottom: "clamp(64px, 8.8vw, 110px)",
        }}
      >
        <div
          className="orb"
          style={{
            width: "620px",
            height: "620px",
            left: "50%",
            top: "-120px",
            marginLeft: "-310px",
            background: "rgba(31,91,255,.25)",
            zIndex: "-1",
          }}
          aria-hidden="true"
        ></div>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "22px" }}
        >
          <h2
            style={{
              margin: "0",
              fontSize: "clamp(30px, 6.6vw, 46px)",
              lineHeight: "1.08",
              fontWeight: "300",
              letterSpacing: "-0.03em",
              color: "#0B1736",
              maxWidth: "760px",
            }}
          >
            Let’s build the partnership
          </h2>
          <p
            style={{
              margin: "0",
              fontSize: "18px",
              color: "#475569",
              maxWidth: "600px",
              lineHeight: "1.6",
              fontWeight: "300",
            }}
          >
            Tell us about your firm and your clients. Our partnerships team will get back to you with a proposal.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="/contact/?topic=partnership"
              style={{
                background: "linear-gradient(135deg,#1F5BFF,#2F7BFF)",
                color: "#FFFFFF",
                fontSize: "15px",
                fontWeight: "600",
                padding: "15px 26px",
                borderRadius: "999px",
                boxShadow: "0 8px 30px rgba(31,91,255,.45)",
              }}
            >
              Request a demo
            </a>
            <a
              href="/contact/?topic=partnership"
              style={{
                border: "1px solid rgba(27,58,107,.25)",
                color: "#0B1736",
                fontSize: "15px",
                fontWeight: "500",
                padding: "14px 26px",
                borderRadius: "999px",
              }}
            >
              Talk to our team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
