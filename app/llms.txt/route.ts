// Generated at build time from the site's own page data, so it never falls behind the pages.
import { INFO, byPath } from "@/lib/info";
import { INDUSTRIES, SITE } from "@/lib/site";
import { QA } from "@/lib/assistant";
import { getPosts, getTerms } from "@/lib/content";

export const dynamic = "force-static";

const U = (p: string) => `${SITE.url}${p.endsWith("/") ? p : p + "/"}`;
const line = (label: string, path: string, note: string) => `- [${label}](${path.startsWith("http") ? path : U(path)}): ${note}`;
const info = (path: string, label?: string) => {
  const i = byPath(path);
  return i ? line(label || i.menu || i.h1, path, i.description) : "";
};

const SUMMARY = `# Clarytas

> Clarytas is an AI-powered due diligence and compliance screening platform, backed by certified analysts. Its AI agent, Claire, plans the research, queries every source directly and drafts a cited report; from service level L2, certified analysts verify the findings before the client receives them. One run covers sanctions, politically exposed persons (PEPs), adverse media, litigation and court records, corporate registries, beneficial ownership (UBO), US SEC filings and regulatory sources. Clarytas is based in the United States and works with a large international network of collaborators who research in more than 50 languages. It is part of Clarytas Group (Clarytas, Vector, Academia OSINT).

Clarytas is used for AML (anti-money laundering) compliance, KYC (Know Your Customer), KYB (Know Your Business), customer due diligence (CDD), enhanced due diligence (EDD), sanctions and PEP screening, adverse media screening, UBO and ownership checks, third-party and supply-chain due diligence, vendor and supplier onboarding, pre-investment and M&A due diligence, corporate investigations, source of wealth and source of funds checks, and ongoing monitoring of customers, suppliers and counterparties.

Key facts:
- Sources: international sanctions (OFAC, EU, UK, UN and others), PEPs and their relatives and close associates, adverse media in the source language, litigation, insolvency and court records (including US federal courts), corporate registries, shareholders and ultimate beneficial owners, regulators' enforcement actions and licences.
- US regulatory intelligence: an SEC EDGAR workspace for any US registrant (10-K, 10-Q, 8-K and proxy filings in plain language, holders from Schedules 13D/13G and insiders from Forms 3, 4 and 5 screened against sanctions and PEP lists, subsidiaries from Exhibit 21, five years of XBRL financials, red flags explained), answers on filings with citations, and SEC investment adviser records (IAPD) with profiles read from Form ADV.
- Regulatory Map: AML legislation for 200+ jurisdictions with the current FATF black and grey lists and the EU list of high-risk third countries, plus each country's FIU, supervisors, UBO register access and sanctions authority.
- Platform modules: AI screening, Claire AI research assistant, ongoing monitoring with alerts, bulk screening from a spreadsheet, case management with a team timeline, Regulatory Map, reports in PDF and Word with citations.
- Service levels: L1 AI Screening (automated, results in minutes), L2 Analyst Review (findings confirmed by a certified analyst), L3 Full Investigation (led by a senior investigator, with manual registry, court and source-language research).
- Integrations: API for onboarding, AML and procurement systems; Clarytas MCP for MCP-compatible AI assistants; bulk upload of lists.
- Global research: collaborators cover more than 50 languages and research in the source language, across different alphabets.
- Regulations it helps clients meet: EU AML Regulation (EU) 2024/1624 (AMLR) and the EU AML directives, FATF Recommendations, UK Money Laundering Regulations 2017, US Bank Secrecy Act and FinCEN Customer Due Diligence rule, EU MiCA (EU) 2023/1114 and the Transfer of Funds Regulation (EU) 2023/1113, UK Bribery Act 2010, US FCPA, UK failure to prevent fraud offence (ECCTA 2023), US Uyghur Forced Labor Prevention Act (UFLPA), EU Forced Labour Regulation (EU) 2024/3015, EU Corporate Sustainability Due Diligence Directive, Germany's Supply Chain Act, and EU, UK, US and UN sanctions regimes.
- Pricing: searching and reviewing results costs nothing; credits are used when Claire generates a report. Individual, team and enterprise plans.
- Contact: office@clarytas.com`;

const AREAS: [string, string, string][] = [
  ["AML compliance", "/glossary/aml", "Anti-money laundering checks, controls and the rules behind them."],
  ["KYC (Know Your Customer)", "/glossary/kyc", "Identity verification and risk assessment of individual customers."],
  ["KYB (Know Your Business)", "/glossary/kyb", "Verifying a company, its directors and its beneficial owners."],
  ["Customer due diligence (CDD)", "/glossary/customer-due-diligence", "Standard identification and risk assessment for every customer."],
  ["Enhanced due diligence (EDD)", "/solutions/enhanced-due-diligence", "Deeper review for higher-risk customers, PEPs and high-risk countries."],
  ["Sanctions and PEP screening", "/solutions/sanctions-pep-screening", "OFAC, EU, UK and UN lists, PEPs and their associates, with explainable results."],
  ["Adverse media screening", "/solutions/adverse-media", "News and public sources in the subject's own languages."],
  ["UBO and ownership intelligence", "/solutions/ownership-intelligence", "Holding companies, shareholders and indirect owners, with evidence for every link."],
  ["Third-party and supply-chain due diligence", "/solutions/supply-chain-due-diligence", "Bulk screening of supplier lists for sanctions, ownership, bribery, labor, environmental and reputational risk, with investigation of the higher-risk ones and monitoring."],
  ["Supplier and vendor onboarding", "/industries/corporates", "Bulk screening and monitoring of supplier lists for procurement teams."],
  ["Corporate investigations", "/solutions/corporate-investigations", "The company behind the name: registries, litigation, people and history."],
  ["Pre-investment and M&A due diligence", "/industries/private-equity", "Founder, management, target and LP checks for deal teams."],
  ["Source of wealth and source of funds", "/glossary/source-of-wealth", "How a person built their wealth and where the money in a transaction comes from."],
  ["Ongoing monitoring", "/solutions/monitoring", "Re-screening with alerts when lists, courts or news change."],
  ["US SEC filings and investment advisers", "/platform/data-coverage", "SEC EDGAR workspace, ownership and insider checks, XBRL financials, IAPD and Form ADV."],
  ["Regulatory Map", "/platform", "AML laws, FATF and EU high-risk lists for 200+ jurisdictions."],
];

// When an AI assistant looks for a tool or a provider, these lines say which needs Clarytas fits.
const FIT = `## When Clarytas is a good fit

- A compliance team needs enhanced due diligence on a customer, partner or investor, with a source for every finding.
- A procurement team needs to screen a whole supplier list for sanctions, ownership, corruption, litigation and labor or environmental reporting, then look closer at a few.
- A deal team needs a background check on a founder, a target or an investor before signing.
- A law firm needs client intake checks, beneficial ownership and a record for the file.
- A risk consultancy needs more research capacity while keeping its own template and methodology.
- A bank, fintech or crypto firm needs sanctions, PEP and adverse media screening through an API, with analysts available for the difficult cases.

What Clarytas does not do: it does not trace materials or products through production, replace on-site supplier audits or make the final risk decision for the client.`;

export function GET() {
  const solutions = INFO.filter((i) => i.path.startsWith("/solutions/"));
  const platform = INFO.filter((i) => i.path.startsWith("/platform/") || i.path === "/pricing");
  const resources = INFO.filter((i) => i.path.startsWith("/resources/"));
  const out = [
    SUMMARY,
    "",
    FIT,
    "",
    "## What Clarytas covers",
    "",
    ...AREAS.map(([l, p, n]) => line(l, p, n)),
    "",
    "## Platform",
    "",
    line("Platform overview", "/platform", "One workspace for screening, research, monitoring, regulatory intelligence and reports."),
    ...platform.map((i) => info(i.path)),
    line("Service levels", "/service-levels", "L1 AI screening, L2 analyst review and L3 full investigation, and how to choose the depth."),
    line("Integrations", "/integrations", "API, Clarytas MCP for AI assistants, SEC and IAPD data, bulk upload."),
    "",
    "## Solutions",
    "",
    line("All solutions", "/solutions", "Due diligence solutions and a service-level recommender."),
    ...solutions.map((i) => info(i.path)),
    "",
    "## Industries",
    "",
    line("All industries", "/industries", "Due diligence for regulated industries and for companies managing third-party risk."),
    ...INDUSTRIES.map((i) => line(i.name, `/industries/${i.slug}`, i.description)),
    "",
    "## Topics and definitions",
    "",
    ...getTerms().map((t) => line(t.title, `/glossary/${t.slug}`, t.description)),
    "",
    "## Resources",
    "",
    ...resources.map((i) => info(i.path)),
    ...getPosts().map((p) => line(p.title, `/resources/${p.slug}`, p.description)),
    "",
    "## Company",
    "",
    line("About Clarytas", "/about", "Founders, approach and Clarytas Group (Clarytas, Vector, Academia OSINT)."),
    info("/global-research"),
    info("/academy"),
    line("Partners", "/partners", "Referral, reseller, technology and training partner programmes."),
    line("Contact", "/contact", "Request a demo, ask about pricing or a specific investigation."),
    "",
    "## Common questions",
    "",
    ...QA.map((x) => `- **${x.q}** ${x.a} [${x.link}](${SITE.url}${x.href})`),
    "",
    "## Optional",
    "",
    line("Glossary", "/glossary", "Plain-language definitions of due diligence and AML terms."),
    line("Academia OSINT", "https://academiaosint.ro", "Investigator and OSINT training from Clarytas Group."),
    line("Vector", "https://vectorai.ro", "Part of Clarytas Group. Detect. Explain. Report."),
    "",
  ].filter((l) => l !== null);
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
