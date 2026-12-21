// Logos for the homepage marquee. Put the file in public/logos/ and set `logo`.
// While `logo` is null, the name is shown as a clean wordmark.
export type LogoItem = { name: string; logo: string | null; h?: number };
export const LOGOS: LogoItem[] = [
  { name: "BDO", logo: null },
  { name: "PwC", logo: null },
  { name: "Globalworth", logo: null },
  { name: "Integrity", logo: null },
  { name: "Carsten Consulting", logo: null },
  { name: "Vector AI", logo: null },
  { name: "Academia OSINT", logo: null },
];
