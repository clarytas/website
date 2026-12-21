"use client";
import { useHomeAnimations } from "@/lib/home/useHomeAnimations";
/* Generated from the approved mockup (Main.html); edit freely. */

export default function MainContent() {
  const v = useHomeAnimations();
  return (
    <>
      <section style={{ position: "relative", paddingTop: "110px", paddingBottom: "120px" }}>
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
            <span
              className="rise"
              style={{
                alignSelf: "flex-start",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "12px",
                letterSpacing: ".12em",
                color: "#475569",
                border: "1px solid rgba(27,58,107,.2)",
                borderRadius: "999px",
                padding: "8px 14px",
              }}
            >
              <span
                className="dot"
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#22B8D6",
                  boxShadow: "0 0 10px #22B8D6",
                }}
              ></span>
              AI DUE DILIGENCE · LIVE
            </span>
            <h1
              className="rise"
              style={
                {
                  margin: "0",
                  fontWeight: "300",
                  fontSize: "68px",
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
              sanctions and regulatory records directly, then certified analysts verify what matters.
            </p>
            <div
              className="rise"
              style={{ display: "flex", gap: "12px", flexWrap: "wrap", "--d": ".3s" } as React.CSSProperties}
            >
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
                href="/platform"
                style={{
                  border: "1px solid rgba(27,58,107,.25)",
                  color: "#0B1736",
                  fontSize: "15px",
                  fontWeight: "500",
                  padding: "14px 26px",
                  borderRadius: "999px",
                }}
              >
                See the platform
              </a>
            </div>
          </div>
          <div
            className="rise"
            style={{ flex: "1 1 440px", position: "relative", height: "560px", "--d": ".25s" } as React.CSSProperties}
          >
            <div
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
              <img
                src="/brand/fingerprint.webp"
                alt=""
                style={{
                  position: "absolute",
                  inset: "0",
                  width: "100%",
                  height: "100%",
                  filter: "drop-shadow(0 0 24px rgba(47,123,255,.35))",
                }}
              />
              <canvas
                ref={v.fpRef}
                width="1320"
                height="1320"
                style={{ position: "relative", width: "100%", height: "100%", display: "block" }}
              ></canvas>
            </div>
            <div
              style={{
                position: "absolute",
                left: "0",
                bottom: "0",
                zIndex: "2",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "11px",
                letterSpacing: ".12em",
                color: "#64748B",
              }}
            >
              <span>FIG. 01 · IDENTITY SCAN</span>
              <button
                onClick={v.toggleFp}
                aria-label={v.fpLabel}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid rgba(27,58,107,.3)",
                  background: "rgba(255,255,255,.85)",
                  color: "#334155",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                {v.fpIcon}
              </button>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "36px" }}>
          <div className="rise" style={{ maxWidth: "1000px", margin: "0 auto", "--d": ".35s" } as React.CSSProperties}>
            <div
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
                          <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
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
      <section className="sources" aria-label="Selected integrated sources">
        <div className="wrap sources-in">
          <span className="sources-l">Selected integrated sources</span>
          <ul>
            <li>OpenCorporates</li>
            <li>PACER</li>
            <li>SEC EDGAR</li>
            <li>CourtListener</li>
            <li>ASIC</li>
          </ul>
          <a href="/integrations/">Data coverage →</a>
        </div>
      </section>
      <section
        style={{ borderTop: "1px solid rgba(27,58,107,.08)", borderBottom: "1px solid rgba(27,58,107,.08)" }}
      >
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "32px",
            paddingTop: "56px",
            paddingBottom: "56px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#2457E8" }}>01</span>
            <span style={{ fontSize: "16px", fontWeight: "500", color: "#0B1736" }}>Direct database access</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              Litigation, sanctions, PEP and corporate registries, not just web mentions.
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#2457E8" }}>02</span>
            <span style={{ fontSize: "16px", fontWeight: "500", color: "#0B1736" }}>Human-verified</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              Compliance professionals review findings before they reach you.
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#2457E8" }}>03</span>
            <span style={{ fontSize: "16px", fontWeight: "500", color: "#0B1736" }}>Sourced findings</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              Numbered footnotes link every claim to its source.
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#2457E8" }}>04</span>
            <span style={{ fontSize: "16px", fontWeight: "500", color: "#0B1736" }}>Built for deal teams</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              For private equity, venture, compliance teams and boutique consultancies.
            </span>
          </div>
        </div>
      </section>
      <section id="platform" style={{ position: "relative", paddingTop: "120px", paddingBottom: "120px" }}>
        <div
          className="orb"
          style={{ width: "600px", height: "600px", left: "30%", top: "10%", background: "rgba(31,91,255,.16)" }}
          aria-hidden="true"
        ></div>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "46px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              One workspace, from first screen <span style={{ color: "#1F5BFF" }}>to final report.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "14px" }}>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7"></circle>
                <path d="M21 21l-4.5-4.5"></path>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>AI Screening</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Adverse media, sanctions, PEP, litigation and corporate records in one run.
              </span>
            </div>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M3 12h4l3-7 4 14 3-7h4"></path>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>Monitoring</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Ongoing re-screening of your counterparties, with alerts when something changes.
              </span>
            </div>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="4" rx="1"></rect>
                <rect x="3" y="10" width="18" height="4" rx="1"></rect>
                <rect x="3" y="16" width="18" height="4" rx="1"></rect>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>Bulk Screening</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Upload a list and screen your whole portfolio or supplier base at once.
              </span>
            </div>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M4 6h16v12H4z"></path>
                <path d="M4 10h16M9 14h6"></path>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>Case Management</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Assign, review and document decisions with a full audit trail.
              </span>
            </div>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>Regulatory Map &amp; Watch</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Regulatory registers across the US, UK, EU, Switzerland, Australia and Canada, tracked as rules change.
              </span>
            </div>
            <div
              className="card"
              style={{
                background: "rgba(255,255,255,.85)",
                border: "1px solid rgba(27,58,107,.12)",
                borderRadius: "16px",
                padding: "26px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22B8D6"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"></path>
              </svg>
              <span style={{ fontSize: "18px", fontWeight: "500", color: "#0B1736" }}>Claire AI</span>
              <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
                Your research assistant: ask about a subject and get sourced answers.
              </span>
            </div>
          </div>
        </div>
      </section>
      <section id="report" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="wrap"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "64px",
            alignItems: "center",
            paddingTop: "110px",
            paddingBottom: "110px",
          }}
        >
          <div
            style={{
              flex: "1 1 560px",
              background: "#EEF3FB",
              borderRadius: "16px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 0 0 1px rgba(27,58,107,.22), 0 30px 90px rgba(31,91,255,.28), 0 20px 60px rgba(15,30,70,.12)",
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              color: "#0B1736",
              aspectRatio: "16 / 10.5",
            }}
            role="img"
            aria-label="Animated tour of the Clarytas platform: Search, Monitoring and Regulatory Map"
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
                style={{
                  width: "138px",
                  flexShrink: "0",
                  borderRight: "1px solid rgba(27,58,107,.16)",
                  background: "#EEF3FB",
                  padding: "8px 6px",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "6px",
                    right: "6px",
                    top: "8px",
                    height: "28px",
                    borderRadius: "7px",
                    background: "rgba(36,87,232,.28)",
                    boxShadow: "inset 0 0 0 1.5px #2457E8",
                    animation: "sHl 18s cubic-bezier(.6,0,.2,1) infinite",
                  }}
                ></div>
                <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                      <path d="M8 20h8M12 16v4"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Dashboard</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7"></circle>
                      <path d="M21 21l-4.5-4.5"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Search</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 3v4M12 17v4M3 12h4M17 12h4"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>OSINT Search</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 15V3M7 8l5-5 5 5M4 15v5h16v-5"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Bulk Screening</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M3 6h6l2 2h10v11H3z"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Case Management</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"></path>
                      <path d="M10 21h4"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Monitoring</span>
                    <span
                      style={{
                        marginLeft: "auto",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        background: "#E5484D",
                        color: "#FFFFFF",
                        fontSize: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      3
                    </span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M6 3h9l4 4v14H6z"></path>
                      <path d="M9 12h7M9 16h7"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Reports</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Regulatory Map</span>
                  </div>
                  <div
                    style={{
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "0 10px",
                      borderRadius: "7px",
                      color: "#334155",
                      fontSize: "10.5px",
                      position: "relative",
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"></path>
                    </svg>
                    <span style={{ whiteSpace: "nowrap" }}>Claire AI</span>
                  </div>
                </div>
              </div>
              <div style={{ flex: "1", minWidth: "0", position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: "0",
                    background: "#FFFFFF",
                    backgroundImage: "radial-gradient(circle, rgba(27,58,107,.07) 1px, transparent 1.4px)",
                    backgroundSize: "9px 9px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "22px",
                    padding: "20px",
                    animation: "sA 18s linear infinite",
                  }}
                >
                  <div
                    style={{
                      fontSize: "22px",
                      lineHeight: "1.2",
                      fontWeight: "700",
                      letterSpacing: "-0.02em",
                      textAlign: "center",
                      color: "#0B1736",
                    }}
                  >
                    <span style={{ color: "#64748B", fontWeight: "600" }}>Identify</span> Financial Crime
                    <br />
                    <span style={{ color: "#64748B", fontWeight: "600" }}>Risks for</span> Individuals{" "}
                    <span style={{ color: "#64748B", fontWeight: "600" }}>and</span> Organizations
                  </div>
                  <div style={{ width: "86%", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ display: "flex" }}>
                        <span
                          style={{
                            background: "#2457E8",
                            color: "#FFFFFF",
                            fontSize: "10.5px",
                            padding: "7px 16px",
                            borderRadius: "4px 0 0 4px",
                          }}
                        >
                          Company
                        </span>
                        <span
                          style={{
                            background: "rgba(36,87,232,.22)",
                            color: "#1F5BFF",
                            fontSize: "10.5px",
                            padding: "7px 16px",
                            borderRadius: "0 4px 4px 0",
                          }}
                        >
                          Person
                        </span>
                      </span>
                      <span style={{ fontSize: "10.5px", color: "#2457E8" }}>Advanced filter</span>
                    </div>
                    <div
                      style={{
                        background: "#EEF3FB",
                        border: "1px solid rgba(27,58,107,.28)",
                        borderRadius: "4px",
                        padding: "9px 12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            color: "#0B1736",
                            display: "inline-block",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            width: "19ch",
                            animation: "sType 18s steps(19) infinite",
                          }}
                        >
                          Rosneft Oil Company
                        </span>
                        <span
                          style={{
                            width: "1px",
                            height: "13px",
                            background: "#111827",
                            animation: "blink 1s steps(1) infinite",
                          }}
                        ></span>
                      </span>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="M21 21l-4.5-4.5"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: "0",
                    background: "#FFFFFF",
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    animation: "sB 18s linear infinite",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <span style={{ fontSize: "18px", fontWeight: "700", letterSpacing: "-0.02em" }}>Monitoring</span>
                      <span style={{ fontSize: "10px", color: "#64748B" }}>
                        Subjects re-screened automatically against official lists
                      </span>
                    </div>
                    <span
                      style={{
                        display: "flex",
                        border: "1px solid rgba(27,58,107,.16)",
                        borderRadius: "6px",
                        overflow: "hidden",
                        fontSize: "9px",
                      }}
                    >
                      <span style={{ background: "#2457E8", color: "#FFFFFF", padding: "6px 10px" }}>
                        Monitored subjects 5
                      </span>
                      <span style={{ background: "#EEF3FB", color: "#334155", padding: "6px 10px" }}>Alerts 3</span>
                    </span>
                  </div>
                  <div
                    style={{
                      background: "#EEF3FB",
                      border: "1px solid rgba(27,58,107,.16)",
                      borderRadius: "8px",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <span
                      className="pend"
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        top: "0",
                        bottom: "0",
                        width: "30%",
                        background: "linear-gradient(90deg, rgba(36,87,232,0), rgba(36,87,232,.08), rgba(36,87,232,0))",
                        animation: "mScan 18s linear infinite",
                      }}
                    ></span>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "8px 12px",
                      }}
                    >
                      <span style={{ fontSize: "8px", letterSpacing: ".08em", color: "#475569", fontWeight: "600" }}>
                        SUBJECT
                      </span>
                      <span style={{ fontSize: "8px", letterSpacing: ".08em", color: "#475569", fontWeight: "600" }}>
                        CATEGORIES
                      </span>
                      <span style={{ fontSize: "8px", letterSpacing: ".08em", color: "#475569", fontWeight: "600" }}>
                        LATEST ALERT
                      </span>
                      <span style={{ fontSize: "8px", letterSpacing: ".08em", color: "#475569", fontWeight: "600" }}>
                        STATUS
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "7px 12px",
                        alignItems: "center",
                        fontSize: "9.5px",
                        borderTop: "1px solid #DCE5F3",
                        animation: "mr0 18s ease-out infinite",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                        <b>Rosneft Oil Company</b>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>Company</span>
                      </span>
                      <span style={{ color: "#334155" }}>Sanctions, Adverse media</span>
                      <span>
                        <span
                          style={{
                            background: "rgba(229,72,77,.16)",
                            color: "#DC2626",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                            whiteSpace: "nowrap",
                            animation: "ma0 18s ease-out infinite",
                          }}
                        >
                          ● OFAC SDN · 22 Oct 2025
                        </span>
                      </span>
                      <span>
                        <span
                          style={{
                            background: "rgba(34,197,94,.14)",
                            color: "#15803D",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                          }}
                        >
                          Active
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "7px 12px",
                        alignItems: "center",
                        fontSize: "9.5px",
                        borderTop: "1px solid #DCE5F3",
                        animation: "mr1 18s ease-out infinite",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                        <b>Lukoil</b>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>Company</span>
                      </span>
                      <span style={{ color: "#334155" }}>Sanctions</span>
                      <span>
                        <span
                          style={{
                            background: "rgba(229,72,77,.16)",
                            color: "#DC2626",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                            whiteSpace: "nowrap",
                            animation: "ma1 18s ease-out infinite",
                          }}
                        >
                          ● OFAC SDN · 22 Oct 2025
                        </span>
                      </span>
                      <span>
                        <span
                          style={{
                            background: "rgba(34,197,94,.14)",
                            color: "#15803D",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                          }}
                        >
                          Active
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "7px 12px",
                        alignItems: "center",
                        fontSize: "9.5px",
                        borderTop: "1px solid #DCE5F3",
                        animation: "mr2 18s ease-out infinite",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                        <b>Grinex</b>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>Company</span>
                      </span>
                      <span style={{ color: "#334155" }}>Sanctions, Crypto</span>
                      <span>
                        <span
                          style={{
                            background: "rgba(229,72,77,.16)",
                            color: "#DC2626",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                            whiteSpace: "nowrap",
                            animation: "ma2 18s ease-out infinite",
                          }}
                        >
                          ● OFAC SDN · 14 Aug 2025
                        </span>
                      </span>
                      <span>
                        <span
                          style={{
                            background: "rgba(34,197,94,.14)",
                            color: "#15803D",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                          }}
                        >
                          Active
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "7px 12px",
                        alignItems: "center",
                        fontSize: "9.5px",
                        borderTop: "1px solid #DCE5F3",
                        animation: "mr3 18s ease-out infinite",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                        <b>Igor Sechin</b>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>Person</span>
                      </span>
                      <span style={{ color: "#334155" }}>Sanctions, PEP</span>
                      <span>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>No new alerts</span>
                      </span>
                      <span>
                        <span
                          style={{
                            background: "rgba(34,197,94,.14)",
                            color: "#15803D",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                          }}
                        >
                          Active
                        </span>
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.35fr 1.3fr 1.45fr .62fr",
                        gap: "8px",
                        padding: "7px 12px",
                        alignItems: "center",
                        fontSize: "9.5px",
                        borderTop: "1px solid #DCE5F3",
                        animation: "mr4 18s ease-out infinite",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                        <b>Sovcomflot</b>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>Company</span>
                      </span>
                      <span style={{ color: "#334155" }}>Sanctions, Vessels</span>
                      <span>
                        <span style={{ color: "#64748B", fontSize: "8.5px" }}>No new alerts</span>
                      </span>
                      <span>
                        <span
                          style={{
                            background: "rgba(34,197,94,.14)",
                            color: "#15803D",
                            borderRadius: "999px",
                            padding: "2px 7px",
                            fontSize: "8.5px",
                          }}
                        >
                          Active
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: "0",
                    background: "#FFFFFF",
                    padding: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    animation: "sC 18s linear infinite",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <span style={{ fontSize: "8px", letterSpacing: ".18em", color: "#3B5BA9" }}>
                      COMPLIANCE INTELLIGENCE
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: "700", letterSpacing: "-0.02em" }}>
                      Regulatory Map
                    </span>
                  </div>
                  <div style={{ flex: "1", display: "flex", gap: "10px", minHeight: "0" }}>
                    <div
                      style={{
                        flex: "1.35",
                        background: "#0E1A3A",
                        borderRadius: "10px",
                        position: "relative",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <canvas
                        ref={v.rgSmallRef}
                        width="400"
                        height="400"
                        style={{ width: "200px", height: "200px", display: "block" }}
                        aria-hidden="true"
                      ></canvas>
                      <div
                        style={{
                          position: "absolute",
                          left: "14px",
                          bottom: "14px",
                          width: "150px",
                          background: "rgba(12,18,40,.95)",
                          border: "1px solid rgba(255,255,255,.12)",
                          borderRadius: "8px",
                          padding: "8px 10px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                          animation: "sTip 18s ease-out infinite",
                        }}
                      >
                        <span style={{ fontSize: "7.5px", letterSpacing: ".12em", color: "#1F5BFF" }}>
                          EU MEMBER STATE · ES
                        </span>
                        <span style={{ fontSize: "11px", color: "#0B1736", fontWeight: "600" }}>Spain</span>
                        <span style={{ fontSize: "8.5px", color: "#334155" }}>● FIU: SEPBLAC</span>
                        <span style={{ fontSize: "8.5px", color: "#334155" }}>
                          <span style={{ color: "#22C55E" }}>●</span> Not on FATF or EU high-risk lists
                        </span>
                      </div>
                    </div>
                    <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                      <div
                        style={{
                          background: "#1E3266",
                          color: "#FFFFFF",
                          borderRadius: "8px",
                          padding: "9px 10px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px",
                        }}
                      >
                        <span style={{ fontSize: "7px", letterSpacing: ".18em", color: "#475569" }}>OVERVIEW</span>
                        <span style={{ fontSize: "12px", fontWeight: "700" }}>Where things stand</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "6px" }}>
                        <div
                          style={{
                            border: "1px solid rgba(27,58,107,.16)",
                            borderLeft: "3px solid #B42318",
                            borderRadius: "6px",
                            padding: "7px 9px",
                            display: "flex",
                            flexDirection: "column",
                            background: "#EEF3FB",
                          }}
                        >
                          <span style={{ fontSize: "16px", fontWeight: "700" }}>2</span>
                          <span style={{ fontSize: "8.5px", color: "#334155" }}>Countermeasures</span>
                        </div>
                        <div
                          style={{
                            border: "1px solid rgba(27,58,107,.16)",
                            borderLeft: "3px solid #DC2626",
                            borderRadius: "6px",
                            padding: "7px 9px",
                            display: "flex",
                            flexDirection: "column",
                            background: "#EEF3FB",
                          }}
                        >
                          <span style={{ fontSize: "16px", fontWeight: "700" }}>1</span>
                          <span style={{ fontSize: "8.5px", color: "#334155" }}>FATF black list (EDD)</span>
                        </div>
                        <div
                          style={{
                            border: "1px solid rgba(27,58,107,.16)",
                            borderLeft: "3px solid #F0A030",
                            borderRadius: "6px",
                            padding: "7px 9px",
                            display: "flex",
                            flexDirection: "column",
                            background: "#EEF3FB",
                          }}
                        >
                          <span style={{ fontSize: "16px", fontWeight: "700" }}>18</span>
                          <span style={{ fontSize: "8.5px", color: "#334155" }}>FATF grey list</span>
                        </div>
                        <div
                          style={{
                            border: "1px solid rgba(27,58,107,.16)",
                            borderLeft: "3px solid #7C3AED",
                            borderRadius: "6px",
                            padding: "7px 9px",
                            display: "flex",
                            flexDirection: "column",
                            background: "#EEF3FB",
                          }}
                        >
                          <span style={{ fontSize: "16px", fontWeight: "700" }}>26</span>
                          <span style={{ fontSize: "8.5px", color: "#334155" }}>EU high-risk list</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "40px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              From first search to ongoing monitoring.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", color: "#475569" }}>
              <span style={{ display: "flex", gap: "12px" }}>
                <span style={{ color: "#2457E8" }}>—</span>Search any company or person in one field
              </span>
              <span style={{ display: "flex", gap: "12px" }}>
                <span style={{ color: "#2457E8" }}>—</span>Monitor subjects for sanctions, adverse media and litigation,
                with alerts
              </span>
              <span style={{ display: "flex", gap: "12px" }}>
                <span style={{ color: "#2457E8" }}>—</span>Regulatory Map: AML laws, FATF and EU high-risk lists in one
                view
              </span>
              <span style={{ display: "flex", gap: "12px" }}>
                <span style={{ color: "#2457E8" }}>—</span>Claire AI answers with the sources behind every finding
              </span>
            </div>
          </div>
        </div>
      </section>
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
            paddingTop: "110px",
            paddingBottom: "110px",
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
                  fontSize: "44px",
                  lineHeight: "1.08",
                  fontWeight: "300",
                  letterSpacing: "-0.03em",
                  color: "#0B1736",
                }}
              >
                Every rule change, the moment it lands.
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#475569", fontWeight: "300" }}>
                FATF and EU list updates, new AML legislation and transposition deadlines across 209 national profiles,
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
                style={{ width: "520px", height: "520px", maxWidth: "100%", display: "block" }}
                role="img"
                aria-label="Globe showing the jurisdiction affected by the selected regulatory change"
              ></canvas>
              <div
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
          style={{ display: "flex", flexDirection: "column", gap: "48px", paddingTop: "110px", paddingBottom: "110px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "46px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
              }}
            >
              Match the depth to the risk.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "14px" }}>
            <div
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
            </div>
            <div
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
            </div>
            <div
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
            </div>
          </div>
        </div>
      </section>
      <section id="integrations" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="wrap"
          style={{ display: "flex", flexDirection: "column", gap: "48px", paddingTop: "110px", paddingBottom: "110px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2
              style={{
                margin: "0",
                fontSize: "46px",
                lineHeight: "1.1",
                fontWeight: "300",
                letterSpacing: "-0.03em",
                color: "#0B1736",
              }}
            >
              Works where your team already works.
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0", justifyContent: "center" }}>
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
          style={{ display: "flex", flexDirection: "column", gap: "28px", paddingTop: "96px", paddingBottom: "96px" }}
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
                  fontSize: "40px",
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
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "12px" }}>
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
        <div className="wrap split2" style={{ paddingTop: "96px", paddingBottom: "96px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
            <span className="eyebrow">Central &amp; Eastern Europe</span>
            <h2 style={{ margin: "0", fontSize: "44px", lineHeight: "1.08", fontWeight: "400", letterSpacing: "-0.035em", color: "#0B1736" }}>
              Global research.
              <br />
              <span style={{ color: "#2457E8" }}>Regional expertise.</span>
            </h2>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#475569", maxWidth: "520px" }}>
              Based in Bucharest, our team brings local-language and source knowledge to cross-border due diligence,
              with particular experience in Central and Eastern Europe.
            </p>
            <a href="/contact/" className="btn-primary">Discuss regional research ↗</a>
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
      <section id="resources" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "14px",
            paddingTop: "80px",
            paddingBottom: "80px",
          }}
        >
          <div
            className="card"
            style={{
              border: "1px solid rgba(27,58,107,.12)",
              borderRadius: "16px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "12px",
                letterSpacing: ".14em",
                color: "#64748B",
              }}
            >
              FREE TOOLKIT
            </span>
            <span style={{ fontSize: "24px", fontWeight: "400", color: "#0B1736" }}>The AI Due Diligence Toolkit</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              Five annotated EDD prompts, an AI tool comparison, a 20-point verification checklist and a gap analysis
              framework.
            </span>
            <a href="#" style={{ fontWeight: "500", marginTop: "6px" }}>
              Download the toolkit →
            </a>
          </div>
          <div
            className="card"
            style={{
              border: "1px solid rgba(27,58,107,.12)",
              borderRadius: "16px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "12px",
                letterSpacing: ".14em",
                color: "#64748B",
              }}
            >
              ACADEMY
            </span>
            <span style={{ fontSize: "24px", fontWeight: "400", color: "#0B1736" }}>Train your investigators</span>
            <span style={{ fontSize: "14px", lineHeight: "1.6", color: "#64748B" }}>
              Investigator training built on the same process behind our reports.
            </span>
            <a href="https://academiaosint.ro" style={{ fontWeight: "500", marginTop: "6px" }}>
              Visit Academia OSINT →
            </a>
          </div>
        </div>
      </section>
      <section
        style={{
          position: "relative",
          borderTop: "1px solid rgba(27,58,107,.08)",
          paddingTop: "130px",
          paddingBottom: "130px",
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
              fontSize: "56px",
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
              href="/contact"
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
              Contact us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
