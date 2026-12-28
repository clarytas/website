import { LOGOS } from "@/lib/logos";

// One row must be wider than the widest screen, otherwise the band shows a gap before it starts again.
const REPEAT = 6;

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="lm-row" aria-hidden={hidden ? "true" : undefined}>
      {Array.from({ length: REPEAT }, () => LOGOS).flat().map((l, i) => (
        <li key={i} aria-hidden={i >= LOGOS.length ? "true" : undefined}>
          {l.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={l.logo} alt={hidden || i >= LOGOS.length ? "" : l.name} style={{ height: `${l.h ?? 30}px` }} />
          ) : (
            <span className="lm-word">{l.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function LogoMarquee() {
  return (
    <section className="lm" aria-label="Who we work with">
      <p className="lm-l">Who we work with</p>
      <div className="lm-view">
        <div className="lm-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
