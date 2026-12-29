"use client";
import { useHomeAnimations } from "@/lib/home/useHomeAnimations";
import LogoMarquee from "@/components/LogoMarquee";
import HeroFilm from "@/components/HeroFilm";
import Grow from "@/components/Grow";
import Agentic from "@/components/Agentic";
import Pillars from "@/components/Pillars";
import Modules, { HomeResources } from "@/components/Modules";
/* Generated from the approved mockup (Main.html); edit freely. */

export default function MainContent() {
  const v = useHomeAnimations();
  return (
    <>
      <section style={{ position: "relative", paddingTop: "clamp(64px, 8.8vw, 110px)", paddingBottom: "clamp(70px, 9.6vw, 120px)" }}>
        <div className="gridbg" style={{ position: "absolute", inset: "0" }} aria-hidden="true"></div>
        <div
          className="orb"
          style={{ width: "520px", height: "520px", left: "-120px", top: "-80px", background: "rgba(31,91,255,.38)" }}
          aria-hidden="true"
        ></div>
        <div
          className="orb"
          style={{
            width: "420px",
            height: "420px",
            right: "-60px",
            top: "160px",
            background: "rgba(14,165,200,.18)",
            animationDelay: "-8s",
          }}
          aria-hidden="true"
        ></div>
        <div className="wrap hero-row">
          <div className="hero-text" style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <h1
              className="rise"
              style={
                {
                  margin: "0",
                  fontWeight: "300",
                  fontSize: "clamp(38px, 9.7vw, 68px)",
                  lineHeight: "1.04",
                  letterSpacing: "-0.035em",
                  color: "#0B1736",
                  "--d": ".1s",
                } as React.CSSProperties
              }
            >
              Due diligence.
              <br />
              <span className="shine" style={{ fontWeight: "500" }}>
                Powered by AI.
              </span>
              <br />
              Backed by experts.
            </h1>
            <p
              className="rise"
              style={
                {
                  margin: "0",
                  fontSize: "18px",
                  lineHeight: "1.6",
                  color: "#475569",
                  maxWidth: "520px",
                  fontWeight: 400,
                  "--d": ".2s",
                } as React.CSSProperties
              }
            >
              Investigate people and companies before you do business with them. Our agentic AI queries litigation, corporate,
              sanctions and regulatory records directly. Add certified analyst review when a decision needs it.
            </p>
            <div
              className="rise"
              style={{ display: "flex", gap: "12px", flexWrap: "wrap", "--d": ".3s" } as React.CSSProperties}
            >
              <a href="/contact/" className="btn-primary">
                Request a demo
              </a>
              <a href="/platform/" className="btn-ghost">
                See the platform
              </a>
            </div>
          </div>
        </div>
        <div className="hero-land" aria-hidden="true">
          <canvas ref={v.heroRef}></canvas>
          <canvas ref={v.heroRoutesRef}></canvas>
        </div>
        <div className="wrap" style={{ marginTop: "36px" }}>
          <div className="rise" style={{ maxWidth: "1000px", margin: "0 auto", "--d": ".35s" } as React.CSSProperties}>
            <HeroFilm />
          </div>
        </div>
      </section>
      <LogoMarquee />
      <Modules />
      <Agentic />
      <Pillars />
      <section id="regwatch" style={{ position: "relative", borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="orb"
          style={{ width: "520px", height: "520px", left: "30%", top: "120px", background: "rgba(31,91,255,.22)" }}
          aria-hidden="true"
        ></div>
        <div
          className="wrap"
          style={{
            position: "relative",
            paddingTop: "clamp(64px, 8.8vw, 110px)",
            paddingBottom: "clamp(64px, 8.8vw, 110px)",
            display: "flex",
            flexDirection: "column",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "640px" }}>
              <h2 className="t-sec">
                Know when the rules change.
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#475569", fontWeight: 400 }}>
                FATF and EU list updates, new AML legislation and transposition deadlines across 200+ national profiles,
                mapped on one globe.
              </p>
            </div>
            <button
              onClick={v.rwToggle}
              aria-label={v.rwLabel}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                height: "44px",
                padding: "0 18px",
                borderRadius: "999px",
                border: "1px solid rgba(27,58,107,.3)",
                background: "rgba(247,249,252,.6)",
                color: "#0B1736",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "11px",
                letterSpacing: ".12em",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#22B8D6",
                  boxShadow: "0 0 8px #22B8D6",
                }}
              ></span>
              {v.rwBtn}
            </button>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "28px",
              alignItems: "stretch",
              background: "linear-gradient(180deg, #EEF3FB, #FFFFFF)",
              border: "1px solid rgba(27,58,107,.14)",
              borderRadius: "22px",
              padding: "28px",
              boxShadow: "0 40px 120px rgba(15,30,70,.12)",
            }}
          >
            <div
              className="rw-globe"
              style={{
                flex: "1 1 520px",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "520px",
              }}
            >
              <canvas
                ref={v.rgBigRef}
                width="1040"
                height="1040"
                style={{ width: "520px", maxWidth: "100%", height: "auto", aspectRatio: "1 / 1", display: "block" }}
                role="img"
                aria-label="Globe showing the jurisdiction affected by the selected regulatory change"
              ></canvas>
              <div
                className="rw-head"
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "11px",
                    letterSpacing: ".14em",
                    color: "#2457E8",
                  }}
                >
                  {v.rwTag}
                </span>
                <span style={{ fontSize: "22px", fontWeight: "500", color: "#0B1736", letterSpacing: "-0.01em" }}>
                  {v.rwPlace}
                </span>
              </div>
              <div
                className="rw-key"
                style={{
                  position: "absolute",
                  left: "0",
                  bottom: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px",
                  fontSize: "12px",
                  color: "#475569",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#C0392B" }}></span>
                  Countermeasures
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#DC2626" }}></span>FATF
                  black list
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#F0A030" }}></span>FATF
                  gray list
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "9px", height: "9px", borderRadius: "2px", background: "#7C3AED" }}></span>EU
                  high-risk list
                </span>
              </div>
            </div>
            <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "6px" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "11px",
                    letterSpacing: ".14em",
                    color: "#5A6A82",
                  }}
                >
                  LATEST CHANGES
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "11px",
                    color: "#2457E8",
                  }}
                >
                  <span
                    className="dot"
                    style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22B8D6" }}
                  ></span>
                  AS OF DEC 22, 2026
                </span>
              </div>
              <button onClick={v.rwGo0} style={v.rwS0}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#0B1736",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#22C55E",
                        boxShadow: "0 0 8px #22C55E",
                      }}
                    ></span>
                    FATF lists
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      color: "#5A6A82",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Oct 30, 2026
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>Removed from gray list</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Bulgaria
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Congo (DRC)
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Côte d'Ivoire
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Monaco
                  </span>
                </span>
              </button>
              <button onClick={v.rwGo1} style={v.rwS1}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#0B1736",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#7C3AED",
                        boxShadow: "0 0 8px #7C3AED",
                      }}
                    ></span>
                    EU high-risk third countries
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      color: "#5A6A82",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Jan 29, 2026
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>Added to the EU list</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Bolivia
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Russia
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    British Virgin Islands
                  </span>
                </span>
              </button>
              <button onClick={v.rwGo2} style={v.rwS2}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#0B1736",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#5E8BFF",
                        boxShadow: "0 0 8px #5E8BFF",
                      }}
                    ></span>
                    EU AMLR · Reg. (EU) 2024/1624
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      color: "#5A6A82",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Jul 10, 2027
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>
                  Single EU AML rulebook applies directly
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    27 member states
                  </span>
                </span>
              </button>
              <button onClick={v.rwGo3} style={v.rwS3}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#0B1736",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#22B8D6",
                        boxShadow: "0 0 8px #22B8D6",
                      }}
                    ></span>
                    Dir. (EU) 2024/1260
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      color: "#5A6A82",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Nov 23, 2026
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>
                  Asset recovery and confiscation: transposition deadline
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    EU member states
                  </span>
                </span>
              </button>
              <button onClick={v.rwGo4} style={v.rwS4}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#0B1736",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "#F0A030",
                        boxShadow: "0 0 8px #F0A030",
                      }}
                    ></span>
                    UK · ECCTA 2023
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "11px",
                      color: "#5A6A82",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Sep 1, 2025
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>
                  Failure to prevent fraud offense in force
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#334155",
                      border: "1px solid rgba(27,58,107,.18)",
                      borderRadius: "999px",
                      padding: "3px 9px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    United Kingdom
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="levels" className="navyband" style={{ background: "#0B1736" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "48px", paddingTop: "clamp(64px, 8.8vw, 110px)", paddingBottom: "clamp(64px, 8.8vw, 110px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 className="t-sec t-inv">
              Match the depth to the risk.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "14px" }}>
            <a
              href="/service-levels/"
              className="card"
              style={{
                border: "1px solid rgba(160,190,255,.12)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#5EE3F5" }}>L1</span>
              <span style={{ fontSize: "22px", fontWeight: "500", color: "#FFFFFF" }}>AI Screening</span>
              <div style={{ display: "flex", gap: "4px" }}>
                <div className="meter" style={{ flex: "1", height: "3px", borderRadius: "3px" }}></div>
                <div
                  style={{ flex: "1", height: "3px", borderRadius: "3px", background: "rgba(160,190,255,.15)" }}
                ></div>
                <div
                  style={{ flex: "1", height: "3px", borderRadius: "3px", background: "rgba(160,190,255,.15)" }}
                ></div>
              </div>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#8D9DBB" }}>
                Fully automated. For routine, lower-risk, high-volume checks.
              </span>
            </a>
            <a
              href="/service-levels/"
              className="card"
              style={{
                border: "1px solid rgba(94,227,245,.35)",
                background: "rgba(31,91,255,.08)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#5EE3F5" }}>L2</span>
              <span style={{ fontSize: "22px", fontWeight: "500", color: "#FFFFFF" }}>Analyst Review</span>
              <div style={{ display: "flex", gap: "4px" }}>
                <div className="meter" style={{ flex: "2", height: "3px", borderRadius: "3px" }}></div>
                <div
                  style={{ flex: "1", height: "3px", borderRadius: "3px", background: "rgba(160,190,255,.15)" }}
                ></div>
              </div>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#8D9DBB" }}>
                AI research checked line by line by a certified analyst. Borderline items resolved by a human.
              </span>
            </a>
            <a
              href="/service-levels/"
              className="card"
              style={{
                border: "1px solid rgba(160,190,255,.12)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#5EE3F5" }}>L3</span>
              <span style={{ fontSize: "22px", fontWeight: "500", color: "#FFFFFF" }}>Full Investigation</span>
              <div className="meter" style={{ height: "3px", borderRadius: "3px" }}></div>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#8D9DBB" }}>
                Led by a senior investigator, with manual registry, court and source-language research.
              </span>
            </a>
          </div>
        </div>
      </section>
      <section id="industries" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "28px", paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h2 className="t-sec">
                Built for regulated industries.
              </h2>
            </div>
            <a href="/industries" style={{ color: "#2457E8", fontSize: "15px" }}>
              All industries →
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "12px" }}>
            <a
              href="/industries/banks"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Banks &amp; financial institutions</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>KYC, KYB and EDD at scale →</span>
            </a>
            <a
              href="/industries/private-equity"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Private equity &amp; venture capital</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Deal, founder and LP checks →</span>
            </a>
            <a
              href="/industries/law-firms"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Law firms &amp; professional services</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Client intake and counterparties →</span>
            </a>
            <a
              href="/industries/corporates"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Corporates &amp; procurement</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Third-party and supplier risk →</span>
            </a>
            <a
              href="/industries/risk-consultancies"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Risk &amp; advisory consultancies</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Investigations at scale →</span>
            </a>
            <a
              href="/industries/fintech"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Fintech &amp; payments</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Merchant KYB and onboarding →</span>
            </a>
            <a
              href="/industries/crypto"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Crypto &amp; digital assets</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>VASP and counterparty checks →</span>
            </a>
            <a
              href="/industries/family-offices"
              className="card"
              style={{
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                background: "#FFFFFF",
              }}
            >
              <span style={{ color: "#0B1736", fontSize: "16.5px" }}>Family offices &amp; wealth management</span>
              <span style={{ color: "#5A6A82", fontSize: "14px" }}>Discreet background research →</span>
            </a>
          </div>
        </div>
      </section>
      <section id="global" className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap split2" style={{ paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
            
            <h2 className="t-sec">
              US-registered.
              <br />
              <span style={{ color: "#2457E8" }}>Researching worldwide.</span>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#475569", maxWidth: "520px" }}>
              Our AI searches international sources, and a large network of collaborators brings local knowledge in more
              than 50 languages.
            </p>
            <a href="/global-research/" className="btn-primary">See how we research worldwide</a>
          </div>
          <div className="panel" role="table" aria-label="Research network">
            <div className="panel-head">Research network</div>
            {[
              ["Registered in", "United States"],
              ["Languages", "More than 50"],
              ["Reach", "International"],
              ["Local research", "Collaborators who know the sources"],
            ].map(([a, b]) => (
              <div key={a} className="panel-row" role="row">
                <strong role="cell">{a}</strong>
                <span role="cell">{b}</span>
              </div>
            ))}
            <div className="panel-foot">Source availability varies by country and record type.</div>
          </div>
        </div>
      </section>
      <Grow />
      <HomeResources />
      <section
        style={{
          position: "relative",
          borderTop: "1px solid rgba(27,58,107,.08)",
          paddingTop: "clamp(75px, 10.4vw, 130px)",
          paddingBottom: "clamp(75px, 10.4vw, 130px)",
        }}
      >
        <div className="gridbg" style={{ position: "absolute", inset: "0" }} aria-hidden="true"></div>
        <div
          className="orb"
          style={{
            width: "560px",
            height: "360px",
            left: "calc(50% - 280px)",
            top: "20%",
            background: "rgba(31,91,255,.35)",
          }}
          aria-hidden="true"
        ></div>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}
        >
          <h2 className="t-cta">
            See Clarytas on{" "}
            <span className="shine" style={{ fontWeight: "500" }}>
              your own subject.
            </span>
          </h2>
          <span style={{ fontSize: "17px", color: "#475569", fontWeight: 400 }}>
            A live walkthrough with our team.
          </span>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
            <a href="/contact/" className="btn-primary">
              Request a demo
            </a>
            <a href="mailto:office@clarytas.com" className="btn-ghost">
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
