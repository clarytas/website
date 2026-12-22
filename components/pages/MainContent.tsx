"use client";
import { useHomeAnimations } from "@/lib/home/useHomeAnimations";
import Workflow from "@/components/Workflow";
import LogoMarquee from "@/components/LogoMarquee";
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
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
          <div style={{ flex: "1 1 500px", display: "flex", flexDirection: "column", gap: "28px" }}>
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
                  fontWeight: "300",
                  "--d": ".2s",
                } as React.CSSProperties
              }
            >
              Investigate people and companies before you do business with them. Our AI queries litigation, corporate,
              sanctions and regulatory records directly. Certified analysts verify the findings from service level L2 up.
            </p>
            <div
              className="rise"
              style={{ display: "flex", gap: "12px", flexWrap: "wrap", "--d": ".3s" } as React.CSSProperties}
            >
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
                href="/platform/reports/sample/"
                style={{
                  border: "1px solid rgba(27,58,107,.25)",
                  color: "#0B1736",
                  fontSize: "15px",
                  fontWeight: "500",
                  padding: "14px 26px",
                  borderRadius: "999px",
                }}
              >
                See a sample report
              </a>
            </div>
          </div>
          <div
            className="rise fp-wrap"
            style={{ flex: "1 1 440px", position: "relative", height: "560px", "--d": ".25s" } as React.CSSProperties}
          >
            <div
              className="fp-box"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: "600px",
                height: "600px",
                margin: "-290px 0 0 -300px",
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <canvas
                ref={v.fpRef}
                width="1320"
                height="1320"
                style={{ position: "relative", width: "100%", height: "100%", display: "block" }}
              ></canvas>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "36px" }}>
          <div className="rise" style={{ maxWidth: "1000px", margin: "0 auto", "--d": ".35s" } as React.CSSProperties}>
            <div
              className="kx-app"
              style={{
                position: "relative",
                margin: "0",
                background: "#EEF3FB",
                borderRadius: "16px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow:
                  "0 0 0 1px rgba(27,58,107,.22), 0 30px 90px rgba(31,91,255,.28), 0 20px 60px rgba(15,30,70,.12)",
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                color: "#0B1736",
                height: "476px",
              }}
            >
              <div
                style={{
                  height: "38px",
                  flexShrink: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(27,58,107,.16)",
                  background: "#EEF3FB",
                  padding: "0 12px",
                }}
              >
                <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" style={{ height: "15px", width: "auto" }} />
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"></path>
                  </svg>
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      border: "2px solid rgba(27,58,107,.16)",
                      fontSize: "8px",
                      color: "#334155",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    991
                  </span>
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      background: "#2457E8",
                      color: "#FFFFFF",
                      fontSize: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    A
                  </span>
                </span>
              </div>
              <div style={{ flex: "1", display: "flex", minHeight: "0" }}>
                <div
                  className="kx-side"
                  style={{
                    width: "46px",
                    flexShrink: "0",
                    borderRight: "1px solid rgba(27,58,107,.16)",
                    padding: "8px 0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span
                    title="Dashboard"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                      <path d="M8 20h8M12 16v4"></path>
                    </svg>
                  </span>
                  <span
                    title="Search"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7"></circle>
                      <path d="M21 21l-4.5-4.5"></path>
                    </svg>
                  </span>
                  <span
                    title="OSINT Search"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4"></path>
                    </svg>
                  </span>
                  <span
                    title="Bulk Screening"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 15V3M7 8l5-5 5 5M4 15v5h16v-5"></path>
                    </svg>
                  </span>
                  <span
                    title="Case Management"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M3 6h6l2 2h10v11H3z"></path>
                    </svg>
                  </span>
                  <span
                    title="Monitoring"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"></path>
                      <path d="M10 21h4"></path>
                    </svg>
                    <span
                      style={{
                        position: "absolute",
                        top: "3px",
                        right: "3px",
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#E5484D",
                      }}
                    ></span>
                  </span>
                  <span
                    title="Reports"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M6 3h9l4 4v14H6z"></path>
                      <path d="M9 12h7M9 16h7"></path>
                    </svg>
                  </span>
                  <span
                    title="Regulatory Map"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      color: "#475569",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path>
                    </svg>
                  </span>
                  <span
                    title="Claire AI"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      background: "#2457E8",
                      color: "#FFFFFF",
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"></path>
                    </svg>
                  </span>
                </div>
                <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      height: "40px",
                      flexShrink: "0",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 14px",
                      borderBottom: "1px solid rgba(27,58,107,.12)",
                    }}
                  >
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        flexShrink: "0",
                        borderRadius: "50%",
                        background: "rgba(36,87,232,.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <img src="/brand/clarytas-mark.png" alt="" style={{ width: "14px", height: "14px" }} />
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: "600" }}>Claire</span>
                    <span style={{ color: "#F5B301", fontSize: "11px" }}>✦</span>
                    <span
                      style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "#64748B" }}
                    >
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22C55E" }}></span>
                      Online
                    </span>
                    <span
                      style={{
                        marginLeft: "auto",
                        fontSize: "10px",
                        color: "#334155",
                        border: "1px solid rgba(27,58,107,.16)",
                        borderRadius: "999px",
                        padding: "4px 10px",
                      }}
                    >
                      + New chat
                    </span>
                  </div>
                  <div
                    style={{
                      flex: "1",
                      minHeight: "0",
                      padding: "12px 14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "9px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-end",
                        maxWidth: "86%",
                        background: "#DCE5F3",
                        borderRadius: "14px",
                        padding: "8px 12px",
                        fontSize: "10.5px",
                        lineHeight: "1.45",
                        animation: "kQ 17s ease-out infinite",
                      }}
                    >
                      Screen Rosneft and its CEO against sanctions, PEP, adverse media, litigation and regulatory
                      sources.
                    </div>
                    <div style={{ display: "flex", gap: "8px", minHeight: "0" }}>
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          flexShrink: "0",
                          borderRadius: "50%",
                          background: "rgba(36,87,232,.22)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <img src="/brand/clarytas-mark.png" alt="" style={{ width: "12px", height: "12px" }} />
                      </span>
                      <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "9.5px",
                            color: "#334155",
                            animation: "kRun 17s ease-out infinite",
                          }}
                        >
                          <span
                            style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: "6px" }}
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                animation: "kWork 17s linear infinite",
                              }}
                            >
                              <span
                                className="pend"
                                style={{
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                }}
                              ></span>
                              <b>Working autonomously</b> · 6 checks in parallel
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "0",
                                top: "0",
                                whiteSpace: "nowrap",
                                animation: "kDone 17s ease-out infinite",
                                background: "#EEF3FB",
                              }}
                            >
                              <b style={{ color: "#15803D" }}>✓ Cross-check complete</b> · 6 of 6 sources
                            </span>
                          </span>
                        </div>
                        <div
                          className="kx-card"
                          style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            border: "1px solid rgba(27,58,107,.12)",
                            borderRadius: "10px",
                            padding: "6px 10px 6px 4px",
                            animation: "kRun 17s ease-out infinite",
                          }}
                        >
                          <div
                            style={{ position: "relative", width: "170px", height: "170px", flexShrink: "0" }}
                            aria-hidden="true"
                          >
                            <svg width="170" height="170" style={{ position: "absolute", inset: "0" }}>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="85.0"
                                y2="27.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke0 17s linear infinite" }}
                              ></line>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="135.2"
                                y2="56.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke1 17s linear infinite" }}
                              ></line>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="135.2"
                                y2="114.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke2 17s linear infinite" }}
                              ></line>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="85.0"
                                y2="143.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke3 17s linear infinite" }}
                              ></line>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="34.8"
                                y2="114.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke4 17s linear infinite" }}
                              ></line>
                              <line
                                x1="85.0"
                                y1="85.0"
                                x2="34.8"
                                y2="56.0"
                                strokeWidth="1.2"
                                style={{ animation: "ke5 17s linear infinite" }}
                              ></line>
                              <circle
                                cx="85.0"
                                cy="85.0"
                                r="58"
                                fill="none"
                                stroke="rgba(27,58,107,.12)"
                                strokeDasharray="2 4"
                              ></circle>
                            </svg>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp0 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L 3.0 -55.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.00s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp1 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L 53.2 -26.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.11s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp2 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L 53.2 32.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.22s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp3 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L 3.0 61.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.33s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp4 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L -47.2 32.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.44s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "82.0px",
                                top: "82.0px",
                                width: "6px",
                                height: "6px",
                                animation: "kp5 17s linear infinite",
                              }}
                            >
                              <span
                                style={{
                                  display: "block",
                                  width: "6px",
                                  height: "6px",
                                  borderRadius: "50%",
                                  background: "#22B8D6",
                                  boxShadow: "0 0 6px #22B8D6",
                                  offsetPath: "path('M 3 3 L -47.2 -26.0')",
                                  animation: "kmove .7s linear infinite",
                                  animationDelay: "-0.55s",
                                }}
                              ></span>
                            </span>
                            <span
                              className="pend"
                              style={{
                                position: "absolute",
                                left: "59.0px",
                                top: "59.0px",
                                width: "52px",
                                height: "52px",
                                borderRadius: "50%",
                                border: "1.5px solid #93B4FF",
                                animation: "kring 1.6s ease-out infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "61.0px",
                                top: "61.0px",
                                width: "48px",
                                height: "48px",
                                borderRadius: "50%",
                                background: "#EEF3FB",
                                boxShadow: "0 0 0 1.5px #2457E8, 0 4px 14px rgba(36,87,232,.25)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                lineHeight: "1.1",
                              }}
                            >
                              <span style={{ fontSize: "7px", color: "#64748B" }}>SUBJECT</span>
                              <span style={{ fontSize: "8.5px", fontWeight: "700", color: "#0B1736" }}>Rosneft</span>
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "79.0px",
                                top: "21.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn0 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "55.0px",
                                width: "60px",
                                textAlign: "center",
                                top: "8.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              Sanctions
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "129.2px",
                                top: "50.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn1 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "105.2px",
                                width: "60px",
                                textAlign: "center",
                                top: "65.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              PEP
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "129.2px",
                                top: "108.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn2 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "105.2px",
                                width: "60px",
                                textAlign: "center",
                                top: "123.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              Adverse
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "79.0px",
                                top: "137.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn3 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "55.0px",
                                width: "60px",
                                textAlign: "center",
                                top: "152.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              Litigation
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "28.8px",
                                top: "108.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn4 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "4.8px",
                                width: "60px",
                                textAlign: "center",
                                top: "123.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              Regulatory
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                left: "28.8px",
                                top: "50.0px",
                                width: "12px",
                                height: "12px",
                                borderRadius: "50%",
                                border: "2px solid #EEF3FB",
                                boxShadow: "0 0 0 1px rgba(27,58,107,.16)",
                                animation: "kn5 17s linear infinite",
                              }}
                            ></span>
                            <span
                              style={{
                                position: "absolute",
                                left: "4.8px",
                                width: "60px",
                                textAlign: "center",
                                top: "37.0px",
                                fontSize: "7.5px",
                                color: "#64748B",
                                whiteSpace: "nowrap",
                                lineHeight: "10px",
                              }}
                            >
                              Registry
                            </span>
                          </div>
                          <div className="kx-res" style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr0 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  Sanctions
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>OFAC · EU · UK · UN</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks0 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#DC2626",
                                    background: "rgba(229,72,77,.16)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd0 17s ease-out infinite",
                                  }}
                                >
                                  Match · OFAC SDN, UK
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr1 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  PEP &amp; state links
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>Officers, owners</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks1 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#DC2626",
                                    background: "rgba(229,72,77,.16)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd1 17s ease-out infinite",
                                  }}
                                >
                                  Match · CEO Igor Sechin
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr2 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  Adverse media
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>Global news sources</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks2 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#B45309",
                                    background: "rgba(245,158,11,.16)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd2 17s ease-out infinite",
                                  }}
                                >
                                  Flagged · sanctions coverage
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr3 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  Litigation
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>Court records</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks3 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#15803D",
                                    background: "rgba(34,197,94,.14)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd3 17s ease-out infinite",
                                  }}
                                >
                                  Reviewed
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr4 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  Regulatory
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>Enforcement actions</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks4 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#15803D",
                                    background: "rgba(34,197,94,.14)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd4 17s ease-out infinite",
                                  }}
                                >
                                  Reviewed
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                height: "24px",
                                borderBottom: "1px solid #DCE5F3",
                                animation: "kr5 17s ease-out infinite",
                              }}
                            >
                              <span
                                style={{
                                  flex: "1",
                                  minWidth: "0",
                                  display: "flex",
                                  flexDirection: "column",
                                  lineHeight: "1.15",
                                }}
                              >
                                <span style={{ fontSize: "9.5px", fontWeight: "600", color: "#0B1736" }}>
                                  Registry &amp; UBO
                                </span>
                                <span style={{ fontSize: "8px", color: "#64748B" }}>Ownership chain</span>
                              </span>
                              <span
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  minWidth: "118px",
                                }}
                              >
                                <span
                                  className="pend"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "50%",
                                    marginTop: "-6px",
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "50%",
                                    border: "2px solid rgba(27,58,107,.25)",
                                    borderTopColor: "#2457E8",
                                    animation: "ks5 17s linear infinite, spin .8s linear infinite",
                                  }}
                                ></span>
                                <span
                                  style={{
                                    fontSize: "8.5px",
                                    fontWeight: "600",
                                    color: "#B45309",
                                    background: "rgba(245,158,11,.16)",
                                    borderRadius: "999px",
                                    padding: "3px 7px",
                                    whiteSpace: "nowrap",
                                    animation: "kd5 17s ease-out infinite",
                                  }}
                                >
                                  State-controlled
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: "9.5px",
                            lineHeight: "1.45",
                            color: "#334155",
                            borderLeft: "3px solid #E5484D",
                            background: "rgba(229,72,77,.08)",
                            borderRadius: "0 8px 8px 0",
                            padding: "6px 9px",
                            animation: "kSum 17s ease-out infinite",
                          }}
                        >
                          <b style={{ color: "#DC2626" }}>High risk.</b> Rosneft: OFAC SDN since 22 Oct 2025. CEO Igor
                          Sechin: sanctioned by the US, EU and UK. Every finding links to its source.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: "8px 14px 10px", borderTop: "1px solid rgba(27,58,107,.12)" }}>
                    <div
                      style={{
                        border: "1px solid rgba(27,58,107,.16)",
                        borderRadius: "12px",
                        padding: "8px 12px",
                        fontSize: "10.5px",
                        color: "#64748B",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>Message Claire…</span>
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: "#DCE5F3",
                          color: "#64748B",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                        }}
                      >
                        ↑
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <LogoMarquee />
      <section className="wf-sec" aria-label="How a Clarytas check works">
        <div className="wrap" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
          <Workflow label="How a Clarytas check works" steps={[{"icon": "search", "title": "Query the records", "text": "Litigation, sanctions, PEP and corporate registries, not just web mentions."}, {"icon": "link", "title": "Connect the findings", "text": "Claire links people, companies and events into one subject file."}, {"icon": "check", "title": "Verify with an analyst", "text": "From level L2, certified analysts check the findings before you receive them."}, {"icon": "doc", "title": "Deliver a sourced report", "text": "Numbered footnotes link every claim to its source."}]} />
        </div>
      </section>
      <Modules />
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
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 6.3vw, 44px)",
                  lineHeight: "1.08",
                  fontWeight: "300",
                  letterSpacing: "-0.03em",
                  color: "#0B1736",
                }}
              >
                Every rule change, the moment it lands.
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#475569", fontWeight: "300" }}>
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
                  grey list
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
                    color: "#64748B",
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
                  LIVE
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
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    30 Oct 2026
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>Removed from grey list</span>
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
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    29 Jan 2026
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
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    10 Jul 2027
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
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    23 Nov 2027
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
                    27 member states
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
                      color: "#64748B",
                      whiteSpace: "nowrap",
                    }}
                  >
                    1 Sep 2025
                  </span>
                </span>
                <span style={{ fontSize: "12.5px", color: "#475569", textAlign: "left" }}>
                  Failure to prevent fraud offence in force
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
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 6.6vw, 46px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
              }}
            >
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
      <section id="integrations" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "48px", paddingTop: "clamp(64px, 8.8vw, 110px)", paddingBottom: "clamp(64px, 8.8vw, 110px)" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "clamp(30px, 6.6vw, 46px)",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              Works where your team already works.
            </h2>
          </div>
          <div className="conn" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0", justifyContent: "center" }}>
            <div
              className="card"
              style={{
                flex: "1 1 220px",
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "17px", fontWeight: "500", color: "#0B1736" }}>Your AI assistant</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Run screenings from the tools your team uses.
              </span>
            </div>
            <svg width="90" height="20" viewBox="0 0 90 20" aria-hidden="true">
              <path className="flow" d="M0 10H90" stroke="#22B8D6" strokeWidth="1.5"></path>
            </svg>
            <div
              className="card"
              style={{
                flex: "1 1 220px",
                border: "1px solid rgba(14,165,200,.4)",
                background: "rgba(31,91,255,.1)",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: "0 0 50px rgba(31,91,255,.25)",
              }}
            >
              <span style={{ fontSize: "17px", fontWeight: "500", color: "#0B1736" }}>Clarytas MCP</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Connect Clarytas to any MCP-compatible AI assistant.
              </span>
            </div>
            <svg width="90" height="20" viewBox="0 0 90 20" aria-hidden="true">
              <path className="flow" d="M0 10H90" stroke="#22B8D6" strokeWidth="1.5"></path>
            </svg>
            <div
              className="card"
              style={{
                flex: "1 1 220px",
                border: "1px solid rgba(27,58,107,.14)",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "17px", fontWeight: "500", color: "#0B1736" }}>SEC &amp; IAPD</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Filings and adviser records pulled directly into your reports.
              </span>
            </div>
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
              <h2
                style={{
                  margin: "0",
                  fontSize: "clamp(30px, 5.7vw, 40px)",
                  lineHeight: "1.1",
                  fontWeight: "300",
                  letterSpacing: "-0.03em",
                  color: "#0B1736",
                }}
              >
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>KYC, KYB and EDD at scale →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Deal, founder and LP checks →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Client intake and counterparties →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Third-party and supplier risk →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Investigations at scale →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Merchant KYB and onboarding →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>VASP and counterparty checks →</span>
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
              <span style={{ color: "#64748B", fontSize: "14px" }}>Discreet background research →</span>
            </a>
          </div>
        </div>
      </section>
      <section id="cee" className="alt" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div className="wrap split2" style={{ paddingTop: "clamp(56px, 7.7vw, 96px)", paddingBottom: "clamp(56px, 7.7vw, 96px)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
            <span className="eyebrow">Central &amp; Eastern Europe</span>
            <h2 style={{ margin: "0", fontSize: "clamp(30px, 6.3vw, 44px)", lineHeight: "1.08", fontWeight: "400", letterSpacing: "-0.035em", color: "#0B1736" }}>
              Global research.
              <br />
              <span style={{ color: "#2457E8" }}>Regional expertise.</span>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#475569", maxWidth: "520px" }}>
              Based in Bucharest, our team brings local-language and source knowledge to cross-border due diligence,
              with particular experience in Central and Eastern Europe.
            </p>
            <a href="/regional-expertise/" className="btn-primary">See our regional expertise</a>
          </div>
          <div className="panel" role="table" aria-label="Regional focus">
            <div className="panel-head">Regional focus</div>
            {[
              ["Romania", "Home market"],
              ["Moldova", "Romanian and Russian sources"],
              ["Central Europe", "Cross-border structures"],
              ["The Balkans", "Data-scarce jurisdictions"],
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
          <h2
            style={{
              margin: "0",
              fontSize: "clamp(36px, 8.0vw, 56px)",
              lineHeight: "1.05",
              fontWeight: "300",
              letterSpacing: "-0.035em",
              color: "#0B1736",
            }}
          >
            See Clarytas on{" "}
            <span className="shine" style={{ fontWeight: "500" }}>
              your own subject.
            </span>
          </h2>
          <span style={{ fontSize: "17px", color: "#475569", fontWeight: "300" }}>
            A live walkthrough with our team.
          </span>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
            <a
              href="/contact/"
              style={{
                background: "#0B1736",
                color: "#FFFFFF",
                fontSize: "15px",
                fontWeight: "600",
                padding: "15px 28px",
                borderRadius: "999px",
                boxShadow: "0 0 40px rgba(143,182,255,.4)",
              }}
            >
              Request a demo
            </a>
            <a
              href="mailto:office@clarytas.com"
              style={{
                border: "1px solid rgba(27,58,107,.25)",
                color: "#0B1736",
                fontSize: "15px",
                fontWeight: "500",
                padding: "14px 28px",
                borderRadius: "999px",
              }}
            >
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
