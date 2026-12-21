"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { INDUSTRIES, NAV, SITE } from "@/lib/site";

const isActive = (path: string, href: string) => path === href || path.startsWith(href + "/");

export default function Header() {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  const mobile = useRef<HTMLDetailsElement>(null);

  // Close the mobile menu after navigating.
  useEffect(() => {
    if (mobile.current) mobile.current.open = false;
  }, [path]);

  return (
    <header
      style={{
        position: "relative",
        zIndex: 10,
        borderBottom: "1px solid rgba(27,58,107,.10)",
        background: "rgba(247,249,252,.6)",
      }}
    >
      <div
        className="wrap hdr"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          flexWrap: "nowrap",
          paddingTop: "16px",
          paddingBottom: "16px",
        }}
      >
        <Link href="/" aria-label="Clarytas home" style={{ display: "flex", flexShrink: 0 }}>
          <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" width={198} height={44} style={{ height: "32px", width: "auto", display: "block" }} />
        </Link>
        <nav
          className="nav"
          aria-label="Main"
          style={{ display: "flex", alignItems: "center", gap: "26px", fontSize: "14.5px", flexWrap: "nowrap", whiteSpace: "nowrap" }}
        >
          {NAV.map((item) => {
            const active = isActive(path, item.href);
            const linkStyle = { color: active ? "#0B1736" : "#475569", padding: "10px 0" };
            if (!item.dropdown)
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} style={linkStyle}>
                  {item.label}
                </Link>
              );
            return (
              <div className="dd" key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  style={{ ...linkStyle, display: "flex", alignItems: "center", gap: "6px" }}
                >
                  {item.label}
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </Link>
                <div
                  className="menu"
                  style={{
                    position: "absolute",
                    left: "-24px",
                    top: "100%",
                    width: "560px",
                    padding: "10px",
                    background: "rgba(255,255,255,.97)",
                    border: "1px solid rgba(27,58,107,.16)",
                    borderRadius: "16px",
                    boxShadow: "0 30px 80px rgba(15,30,70,.12)",
                    flexWrap: "wrap",
                    gap: "2px",
                    zIndex: 20,
                  }}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "2px", width: "100%" }}>
                    {INDUSTRIES.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "10px 12px", borderRadius: "10px", color: "#0B1736", whiteSpace: "normal" }}
                      >
                        <span style={{ fontSize: "14px", fontWeight: 500 }}>{ind.name}</span>
                        <span style={{ fontSize: "12.5px", color: "#64748B" }}>{ind.short}</span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/industries"
                    style={{ width: "100%", padding: "10px 12px", fontSize: "13px", color: "#2457E8", borderTop: "1px solid rgba(27,58,107,.1)", marginTop: "4px" }}
                  >
                    All industries →
                  </Link>
                </div>
              </div>
            );
          })}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0, whiteSpace: "nowrap" }}>
          <a href={SITE.appUrl} className="signin" style={{ fontSize: "14px", color: "#0B1736", padding: "12px 14px" }}>
            Sign in
          </a>
          <Link
            href="/contact"
            style={{ background: "#0B1736", color: "#FFFFFF", fontSize: "14px", fontWeight: 600, padding: "11px 18px", borderRadius: "999px" }}
          >
            Request a demo
          </Link>
          <details className="mnav" ref={mobile}>
            <summary
              aria-label="Open menu"
              style={{
                width: "44px",
                height: "44px",
                marginLeft: "6px",
                borderRadius: "50%",
                border: "1px solid rgba(27,58,107,.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B1736",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div
              className="mp"
              style={{
                position: "absolute",
                right: 0,
                top: "54px",
                width: "260px",
                padding: "8px",
                display: "flex",
                flexDirection: "column",
                background: "rgba(255,255,255,.98)",
                border: "1px solid rgba(27,58,107,.16)",
                borderRadius: "16px",
                boxShadow: "0 30px 80px rgba(15,30,70,.12)",
                zIndex: 30,
              }}
            >
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contact">Contact</Link>
              <a href={SITE.appUrl}>Sign in</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
