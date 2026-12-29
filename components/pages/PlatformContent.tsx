import Workflow from "@/components/Workflow";
import Pillars from "@/components/Pillars";
import PlatformTour from "@/components/PlatformTour";
/* Generated from the approved mockup (Platform.html); edit freely. */

export default function PlatformContent() {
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
              One workspace, from first search to final report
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
              Clarytas brings screening, investigation, monitoring and regulatory intelligence into one platform, with AI doing the searching and certified analysts available to verify the findings.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="/contact/" className="btn-primary">
                Request a demo
              </a>
              <a href="/#report" className="btn-ghost">
                See it in action
              </a>
            </div>
          </div>
          <div
            className="rise"
            style={{ flex: "1 1 380px", "--d": ".2s", position: "relative" } as React.CSSProperties}
          >
            <div
              style={{
                background: "linear-gradient(180deg, #EEF3FB, #FFFFFF)",
                border: "1px solid rgba(27,58,107,.16)",
                borderRadius: "22px",
                padding: "26px",
                boxShadow: "0 40px 120px rgba(15,30,70,.12), 0 0 0 1px rgba(14,165,200,.05)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div className="scan" aria-hidden="true"></div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingBottom: "14px" }}>
                <img src="/brand/clarytas-mark.png" alt="" style={{ width: "30px", height: "30px" }} />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <b style={{ fontWeight: "600", fontSize: "16px", color: "#0B1736" }}>Clarytas platform</b>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Six modules, one subject file</span>
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>Sanctions</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>OFAC · EU · UK · UN</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "0.0s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>PEP</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Officials and relatives</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "0.3s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>Adverse media</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Global news sources</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "0.6s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>Litigation</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Court records</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "0.9s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>Registry &amp; UBO</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Ownership chain</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "1.2s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "11px 0",
                  borderTop: "1px solid rgba(27,58,107,.1)",
                }}
              >
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "rgba(14,165,200,.12)",
                    color: "#2457E8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3" }}>
                  <span style={{ fontSize: "15px", color: "#0B1736" }}>Regulatory</span>
                  <span style={{ fontSize: "13px", color: "#5A6A82" }}>Enforcement and licenses</span>
                </span>
                <span
                  className="dot"
                  style={{
                    marginLeft: "auto",
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22B8D6",
                    animationDelay: "1.5s",
                  }}
                  aria-hidden="true"
                ></span>
              </div>
              <div
                style={{
                  marginTop: "14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "13px",
                  color: "#475569",
                }}
              >
                <span>Certified analyst review</span>
                <span style={{ color: "#2457E8" }}>Available</span>
              </div>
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
            <h2 className="t-sec">
              Five steps, one subject file
            </h2>
          </div>
          <Workflow label="Five steps, one subject file" steps={[{"icon": "search", "title": "Search", "text": "Enter a company or person"}, {"icon": "link", "title": "Cross-check", "text": "AI queries several sources"}, {"icon": "check", "title": "Verify", "text": "A certified analyst can confirm findings"}, {"icon": "doc", "title": "Report", "text": "Sourced report, ready to file"}, {"icon": "bell", "title": "Monitor", "text": "Alerts when anything changes"}]} />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              Everything your team needs
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "16px" }}>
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
                AI Screening
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Adverse media, sanctions, PEP, litigation and corporate records in one run. Material findings are numbered and linked to their sources.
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
                Monitoring
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Ongoing re-screening of counterparties, with alerts when lists, courts or news change.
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
                Bulk Screening
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Upload a list of companies and screen a whole portfolio or supplier base in one batch, ranked by risk.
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
                Case Management
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Assign checks, review and record decisions, with notes and tasks.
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
                Regulatory Map &amp; Watch
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                AML laws, FATF and EU high-risk lists for 200+ jurisdictions, with changes tracked as they land.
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
                Claire AI
              </h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#475569" }}>
                Your research assistant: ask about a subject in plain English and get answers with sources.
              </p>
            </div>
          </div>
        </div>
      </section>
      <PlatformTour />
      <Pillars />
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec">
              What a check covers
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
              <span>International sanctions lists: OFAC, EU, UK, UN and others</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Politically exposed persons and their relatives and associates</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Global adverse media, researched in the source language</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Court, litigation and insolvency records</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Corporate registries, shareholders and beneficial owners</span>
            </li>
            <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
              <span className="mk" aria-hidden="true" />
              <span>Regulators’ enforcement actions and licenses</span>
            </li>
          </ul>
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
          <h2 className="t-sec">
            Ready to see it on your own subjects?
          </h2>
          <p
            style={{
              margin: "0",
              fontSize: "18px",
              color: "#475569",
              maxWidth: "600px",
              lineHeight: "1.6",
              fontWeight: 400,
            }}
          >
            Tell us what you screen today. We will set up a demo on real cases from your industry.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="/contact/" className="btn-primary">
              Request a demo
            </a>
            <a href="/contact/" className="btn-ghost">
              Talk to our team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
