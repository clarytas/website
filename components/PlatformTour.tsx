"use client";
// Animated tour of the app: Search, Monitoring, Regulatory Map. Shown on /platform/.
import { useSmallGlobe } from "@/lib/home/useHomeAnimations";

export default function PlatformTour() {
  const globe = useSmallGlobe();
  return (
    <section id="tour" style={{ borderTop: "1px solid rgba(27,58,107,.08)" }}>
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "64px",
          alignItems: "center",
          paddingTop: "clamp(64px, 8.8vw, 110px)",
          paddingBottom: "clamp(64px, 8.8vw, 110px)",
        }}
      >
        <div
          className="hidem"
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
                        ● OFAC SDN · Oct 22, 2025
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
                        ● OFAC SDN · Oct 22, 2025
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
                        ● OFAC SDN · Aug 14, 2025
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
                      ref={globe}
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
                        <span style={{ fontSize: "8.5px", color: "#334155" }}>FATF gray list</span>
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
              fontSize: "clamp(30px, 5.7vw, 40px)",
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
              <span className="mk" aria-hidden="true" />Search any company or person in one field
            </span>
            <span style={{ display: "flex", gap: "12px" }}>
              <span className="mk" aria-hidden="true" />Monitor subjects for sanctions, adverse media and litigation,
              with alerts
            </span>
            <span style={{ display: "flex", gap: "12px" }}>
              <span className="mk" aria-hidden="true" />Regulatory Map: AML laws, FATF and EU high-risk lists in one
              view
            </span>
            <span style={{ display: "flex", gap: "12px" }}>
              <span className="mk" aria-hidden="true" />Claire AI answers with the sources behind its findings
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
