import Link from "next/link";
import { SITE } from "@/lib/site";
import { MENU } from "@/lib/info";

// Footer columns follow the main menu (lib/info.ts), plus Clarytas Group.
export default function Footer() {
  const cols = MENU.filter((m) => m.groups);
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <img src="/brand/clarytas-logo-dark.png" alt="Clarytas" width={198} height={44} />
          <span>{SITE.tagline}</span>
          <a href="mailto:office@clarytas.com">office@clarytas.com</a>
        </div>
        {cols.map((m) => (
          <div key={m.label} className="ft-col">
            <b>{m.label}</b>
            {m.groups!.map((g) => (
              <Link key={g.href} href={g.href + "/"}>{g.label}</Link>
            ))}
          </div>
        ))}
        <div className="ft-col">
          <b>Clarytas Group</b>
          <Link href="/">Clarytas</Link>
          <a href={SITE.vector}>Vector</a>
          <a href={SITE.academy}>Academia OSINT</a>
          <Link href="/industries/">Industries</Link>
        </div>
      </div>
      <div className="wrap ft-bar">
        <span>© {new Date().getFullYear()} {SITE.legalName} · {SITE.city}, {SITE.country}</span>
        <span><Link href="/privacy/">Privacy</Link></span>
      </div>
    </footer>
  );
}
