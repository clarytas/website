// Logos for the homepage marquee. Put the file in public/logos/ and set `logo`.
// While `logo` is null, the name is shown as a clean wordmark.
export type LogoItem = { name: string; logo: string | null; h?: number };
export const LOGOS: LogoItem[] = [
  { name: "BDO", logo: "/logos/bdo.svg", h: 30 },
  { name: "PwC", logo: "/logos/pwc.png", h: 40 },
  { name: "Globalworth", logo: "/logos/globalworth.png", h: 40 },
  { name: "Integrity Risk International", logo: "/logos/integrity-risk-international.png", h: 38 },
  { name: "Carstens Consulting Global", logo: "/logos/carstens-consulting.png", h: 48 },
  { name: "Vector AI", logo: "/logos/vector.png", h: 30 },
  { name: "Academia OSINT", logo: "/logos/academia-osint-logo.png", h: 38 },
];
