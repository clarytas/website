"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { INDUSTRIES, SITE } from "@/lib/site";
import { MENU } from "@/lib/info";

// Main menu: Platform, Solutions, Industries, Resources, Company. Edit the entries in lib/info.ts (MENU).
const norm = (p: string) => p.replace(/\/$/, "") || "/";

const dropFocus = (nav: HTMLElement) => {
  const el = document.activeElement;
  if (el instanceof HTMLElement && nav.contains(el)) el.blur();
};

export default function Header() {
  const path = norm(usePathname() || "/");
  const mobile = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (mobile.current) mobile.current.open = false;
  }, [path]);
  // Phone menu: a tap outside it closes it.
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (mobile.current?.open && !mobile.current.contains(e.target as Node)) mobile.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const groups = MENU.map((m) =>
    m.label === "Industries"
      ? { ...m, groups: [...INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, label: i.name, note: i.short })), { href: "/industries", label: "All industries", note: "Overview" }] }
      : m,
  );
  const activeGroup = (m: (typeof groups)[number]) => (m.groups || []).some((g) => g.href !== "/" && (path === g.href || path.startsWith(g.href + "/"))) || path === m.href;

  return (
    <header className="hd">
      <div className="wrap hd-in">
        <Link href="/" aria-label="Clarytas home" className="hd-logo">
          <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" width={198} height={44} />
        </Link>
        {/* The mouse never leaves focus behind in the menu, otherwise a clicked menu would stay open. */}
        <nav
          className="hd-nav"
          aria-label="Main"
          onMouseDown={(e) => {
            e.preventDefault();
            dropFocus(e.currentTarget);
          }}
          onMouseLeave={(e) => dropFocus(e.currentTarget)}
        >
          {groups.map((m) => (
            <div className="dd" key={m.label}>
              <Link href={m.href} className="hd-top" aria-current={activeGroup(m) ? "page" : undefined}>
                {m.label}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </Link>
              <div className={"menu hd-menu" + ((m.groups || []).length > 7 ? " wide" : "")}>
                {(m.groups || []).map((g) => (
                  <Link key={g.href} href={g.href + (g.href.endsWith("/") ? "" : "/")} className="hd-item" aria-current={path === g.href ? "page" : undefined}>
                    <b>{g.label}</b>
                    {g.note && <span>{g.note}</span>}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="hd-actions">
          <a href={SITE.appUrl} className="signin hd-sign">Sign in</a>
          <Link href="/contact/" className="hd-cta">Request a demo</Link>
          <details className="mnav" ref={mobile}>
            <summary aria-label="Open menu" className="hd-burger">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div
              className="mp hd-mp"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a") && mobile.current) mobile.current.open = false;
              }}
            >
              {groups.map((m) => (
                <details key={m.label} className="hd-mg" name="hd-mg">
                  <summary>
                    {m.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  {(m.groups || []).map((g) => (
                    <Link key={g.href} href={g.href + "/"}>{g.label}</Link>
                  ))}
                </details>
              ))}
              <Link href="/contact/">Contact</Link>
              <a href={SITE.appUrl}>Sign in</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
