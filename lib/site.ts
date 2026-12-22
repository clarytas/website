// Site-wide settings and navigation. Edit here to change the menu, footer or company facts everywhere.

export const SITE = {
  name: "Clarytas",
  url: "https://clarytas.com",
  appUrl: "https://next.app.clarytas.com",
  tagline: "AI-powered due diligence and compliance screening, backed by certified analysts.",
  description:
    "Clarytas screens companies and people against sanctions, PEP, adverse media, litigation, corporate registry and UBO data in one run. Every finding links to its source, and certified analysts verify results from level L2.",
  city: "Bucharest",
  country: "Romania",
  legalName: "Clarytas LLC",
  linkedin: "https://www.linkedin.com/company/clarytas",
  academy: "https://academiaosint.ro",
  vector: "https://vectorai.ro",
};

export type Industry = {
  slug: string;
  name: string;
  short: string;
  title: string; // <title>, under 60 characters
  description: string; // meta description, under 155 characters
};

// Titles and descriptions come from the SEO plan ("Clarytas website: SEO and AI search plan").
export const INDUSTRIES: Industry[] = [
  {
    slug: "banks",
    name: "Banks & financial institutions",
    short: "KYC, KYB and EDD at scale",
    title: "Due Diligence & EDD for Banks | Clarytas",
    description:
      "AI-powered KYC, KYB and enhanced due diligence for banks. Sanctions, PEP, adverse media and UBO checks, with analyst review.",
  },
  {
    slug: "private-equity",
    name: "Private equity & venture capital",
    short: "Deal, founder and LP checks",
    title: "Due Diligence for Private Equity & VC | Clarytas",
    description:
      "Founder, management, target and LP background checks for PE and VC deal teams. Sourced findings in minutes, deep investigations when it matters.",
  },
  {
    slug: "law-firms",
    name: "Law firms & professional services",
    short: "Client intake and counterparties",
    title: "Client Due Diligence for Law Firms | Clarytas",
    description:
      "AML client intake, UBO checks, source of funds and litigation support for law firms. Audit-ready reports, with analyst review.",
  },
  {
    slug: "corporates",
    name: "Corporates & procurement",
    short: "Third-party and supplier risk",
    title: "Third-Party & Supplier Due Diligence | Clarytas",
    description:
      "Vet suppliers, distributors and agents for sanctions, ownership, bribery and reputational risk. Bulk screening and ongoing monitoring.",
  },
  {
    slug: "risk-consultancies",
    name: "Risk & advisory consultancies",
    short: "Investigations at scale",
    title: "Due Diligence Platform for Risk Consultancies | Clarytas",
    description:
      "An AI research engine and analyst bench for risk consultancies and investigators. More reports, same team, white-label options.",
  },
  {
    slug: "fintech",
    name: "Fintech & payments",
    short: "Merchant KYB and onboarding",
    title: "KYB & Merchant Due Diligence for Fintech | Clarytas",
    description:
      "KYB, UBO verification, sanctions and PEP screening for fintechs, PSPs and EMIs, with monitoring and MCP integration.",
  },
  {
    slug: "crypto",
    name: "Crypto & digital assets",
    short: "VASP and counterparty checks",
    title: "Due Diligence for Crypto & VASPs | Clarytas",
    description:
      "Counterparty VASP checks, sanctions monitoring and MiCA tracking for crypto exchanges and digital asset firms.",
  },
  {
    slug: "family-offices",
    name: "Family offices & wealth management",
    short: "Discreet background research",
    title: "Due Diligence for Family Offices | Clarytas",
    description:
      "Discreet source of wealth checks and background research on co-investors, sellers and staff for family offices and wealth managers.",
  },
];

export const NAV = [
  { href: "/platform", label: "Platform" },
  { href: "/industries", label: "Industries", dropdown: true },
  { href: "/service-levels", label: "Service Levels" },
  { href: "/integrations", label: "Integrations" },
  { href: "/partners", label: "Partners" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];
