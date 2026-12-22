import ContactForm from "@/components/ContactForm";
/* Generated from the approved mockup (Contact.html); edit freely. */

export default function ContactContent() {
  return (
    <>
      <section style={{ position: "relative", paddingTop: "clamp(42px, 5.8vw, 72px)", paddingBottom: "clamp(64px, 8.8vw, 110px)" }}>
        <div className="gridbg" style={{ position: "absolute", inset: "0", zIndex: "-1" }} aria-hidden="true"></div>
        <div
          className="orb"
          style={{
            width: "560px",
            height: "560px",
            right: "-120px",
            top: "-80px",
            background: "rgba(31,91,255,.3)",
            zIndex: "-1",
          }}
          aria-hidden="true"
        ></div>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "24px" }}>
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
              Talk to Clarytas
            </h1>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#475569", fontWeight: "300" }}>
              Request a demo, ask about pricing or tell us about a case. Leave your details and we will get back to you.
            </p>
            <ul
              style={{
                margin: "8px 0 0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <li style={{ display: "flex", gap: "14px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    color: "#2457E8",
                    fontSize: "13px",
                    paddingTop: "3px",
                  }}
                >
                  1
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <b style={{ fontWeight: "500", color: "#0B1736" }}>We read every message</b>
                  <span style={{ color: "#475569" }}>A specialist, not a bot, reads your request.</span>
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    color: "#2457E8",
                    fontSize: "13px",
                    paddingTop: "3px",
                  }}
                >
                  2
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <b style={{ fontWeight: "500", color: "#0B1736" }}>We reply by email</b>
                  <span style={{ color: "#475569" }}>With answers, a proposal or times for a demo.</span>
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    color: "#2457E8",
                    fontSize: "13px",
                    paddingTop: "3px",
                  }}
                >
                  3
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <b style={{ fontWeight: "500", color: "#0B1736" }}>We run a demo on your cases</b>
                  <span style={{ color: "#475569" }}>On real subjects from your industry, if you wish.</span>
                </span>
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "15px", color: "#64748B" }}>
              Prefer email? Write to office@clarytas.com.
            </p>
          </div>
          <div className="rise" style={{ flex: "1 1 460px", "--d": ".15s" } as React.CSSProperties}>
            <div
              style={{
                background: "linear-gradient(180deg, #EEF3FB, #FFFFFF)",
                border: "1px solid rgba(27,58,107,.16)",
                borderRadius: "22px",
                padding: "32px",
                boxShadow: "0 40px 120px rgba(15,30,70,.12)",
              }}
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
