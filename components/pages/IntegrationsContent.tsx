import Faq from "@/components/Faq";
import { DEVELOPERS_LIVE } from "@/lib/developers";
/* Generated from the approved mockup (Integrations.html); edit freely. */

export default function IntegrationsContent() {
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
              Works where your team already works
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
              Run Clarytas from your AI assistant, connect it to your own systems and screen whole lists at once.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a
                href="/contact/"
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
                href={DEVELOPERS_LIVE ? "/developers/" : "/partners/"}
                style={{
                  border: "1px solid rgba(27,58,107,.25)",
                  color: "#0B1736",
                  fontSize: "15px",
                  fontWeight: "500",
                  padding: "14px 26px",
                  borderRadius: "999px",
                }}
              >
                {DEVELOPERS_LIVE ? "Read the documentation" : "Become a technology partner"}
              </a>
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
              Ways to connect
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
                Clarytas MCP
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Connect Clarytas to any MCP-compatible AI assistant, so your team can run screenings and read results
                from the tools they already use. Available on paid plans, once Clarytas enables API access for your account.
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
                Your own software
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Connect your own software through MCP, so checks run where your team already works.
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
                Bulk upload
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Upload a spreadsheet of companies and screen them in one batch.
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
                Help with the setup
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Tell us which onboarding or case tools you use, and we will help you connect them.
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
              Integration questions
            </h2>
          </div>
          <div style={{ borderTop: "1px solid rgba(27,58,107,.12)" }}>
            <Faq path="/integrations" />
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
            Ready to see it on your own subjects?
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
            Tell us what you screen today. We will set up a demo on real cases from your industry.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="/contact/"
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
              href="/contact/"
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
