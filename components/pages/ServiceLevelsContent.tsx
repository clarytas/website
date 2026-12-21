import Faq from "@/components/Faq";
import LevelFinder from "@/components/LevelFinder";
/* Generated from the approved mockup (ServiceLevels.html); edit freely. */

export default function ServiceLevelsContent() {
  return (
    <>
      <section style={{ position: "relative", paddingTop: "72px", paddingBottom: "96px" }}>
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
                fontSize: "54px",
                lineHeight: "1.06",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              Match the depth to the risk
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
              Choose AI-only screening for routine checks, add an analyst for confirmed findings, or commission a full
              investigation when the stakes are high.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a
                href="/contact"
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
                href="/contact"
                style={{
                  border: "1px solid rgba(27,58,107,.25)",
                  color: "#0B1736",
                  fontSize: "15px",
                  fontWeight: "500",
                  padding: "14px 26px",
                  borderRadius: "999px",
                }}
              >
                Talk to an analyst
              </a>
            </div>
          </div>
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "96px", paddingBottom: "96px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "40px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              Three levels, one platform
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", color: "#2457E8", fontSize: "13px" }}>L1</span>
              <h3 style={{ margin: "0", fontSize: "26px", fontWeight: "400", color: "#0B1736" }}>AI Screening</h3>
              <p style={{ margin: "0", color: "#475569", lineHeight: "1.6" }}>
                Fully automated. For routine, lower-risk, high-volume checks.
              </p>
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
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Sanctions, PEP, adverse media, litigation and registry checks</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Sourced findings in minutes</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Ideal for onboarding and bulk rescreening</span>
                </li>
              </ul>
            </div>
            <div
              className="card"
              style={{
                border: "1px solid rgba(14,165,200,.45)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                background: "rgba(14,165,200,.04)",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", color: "#2457E8", fontSize: "13px" }}>L2</span>
              <h3 style={{ margin: "0", fontSize: "26px", fontWeight: "400", color: "#0B1736" }}>Analyst Review</h3>
              <p style={{ margin: "0", color: "#475569", lineHeight: "1.6" }}>
                AI research checked line by line by a certified analyst.
              </p>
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
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Everything in L1</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Matches confirmed or discarded by an analyst</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Borderline items resolved by a human</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Written conclusion, ready for audit</span>
                </li>
              </ul>
            </div>
            <div
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", color: "#2457E8", fontSize: "13px" }}>L3</span>
              <h3 style={{ margin: "0", fontSize: "26px", fontWeight: "400", color: "#0B1736" }}>Full Investigation</h3>
              <p style={{ margin: "0", color: "#475569", lineHeight: "1.6" }}>
                Led by a senior investigator for complex or high-stakes cases.
              </p>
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
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Everything in L2</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Manual registry, court and archive research</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Source-language media research</span>
                </li>
                <li style={{ display: "flex", gap: "12px", fontSize: "16px", lineHeight: "1.55", color: "#334155" }}>
                  <span style={{ color: "#2457E8" }} aria-hidden="true">
                    —
                  </span>
                  <span>Ownership and asset tracing across jurisdictions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap" style={{ paddingTop: "88px", paddingBottom: "88px" }}>
          <LevelFinder />
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgba(27,58,107,.08)", position: "relative" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "96px", paddingBottom: "96px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "40px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
                maxWidth: "820px",
              }}
            >
              Choosing a level
            </h2>
          </div>
          <div style={{ borderTop: "1px solid rgba(27,58,107,.12)" }}>
            <Faq path="/service-levels" />
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          borderTop: "1px solid rgba(27,58,107,.08)",
          paddingTop: "110px",
          paddingBottom: "110px",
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
              fontSize: "46px",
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
              href="/contact"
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
              href="/contact"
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
