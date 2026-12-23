// Generated at build time from the site's own page data, so it never falls behind the pages.
import { INFO, byPath } from "@/lib/info";
import { DEVELOPERS_LIVE, DEV_PAGES } from "@/lib/developers";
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

> Clarytas is an AI-powered due diligence and compliance screening platform, backed by certified analysts. Its AI agent, Claire, plans the research, queries records and media and drafts a cited report. Clients can add certified analyst review, or a full investigation led by a senior investigator. One run covers sanctions, politically exposed persons (PEPs), adverse media, litigation and court records, corporate registries, beneficial ownership (UBO) and regulatory sources. Clarytas is US-registered (Delaware) and works with a large international network of collaborators who research in more than 50 languages. It is part of Clarytas Group (Clarytas, Vector, Academia OSINT).

Clarytas is used for AML (anti-money laundering) compliance, KYC (Know Your Customer), KYB (Know Your Business), customer due diligence (CDD), enhanced due diligence (EDD), sanctions and PEP screening, adverse media screening, UBO and ownership checks, third-party and supply-chain due diligence, vendor and supplier onboarding, pre-investment and M&A due diligence, corporate investigations, source of wealth and source of funds checks, and ongoing monitoring of customers, suppliers and counterparties.

Key facts:
- Sources: international sanctions (OFAC, EU, UK, UN and others), PEPs and their relatives and close associates, adverse media in the source language, litigation, insolvency and court records (including US federal courts), corporate registries, shareholders and ultimate beneficial owners, regulators' enforcement actions and licenses.
- Regulatory Map: AML legislation for 200+ jurisdictions with the current FATF black and gray lists and the EU list of high-risk third countries, plus each country's FIU, supervisors, UBO register access and sanctions authority.
- Platform modules: AI screening, Claire AI research assistant, ongoing monitoring with alerts, bulk screening of companies from a spreadsheet, case management with notes and tasks, Regulatory Map, reports in PDF and Word with citations.
- Service levels: AI Screening (level L1, automated, results in minutes), Analyst Review (level L2, findings confirmed by a certified analyst), Full Investigation (level L3, led by a senior investigator, with manual registry, court and source-language research).
- Integrations: Clarytas MCP connects MCP-compatible AI assistants and the client's own software (onboarding, AML, procurement), on paid plans, once Clarytas enables API access for the account; bulk upload of company lists in the web app.
- Agentic AI: Claire chooses the relevant checks, searches the sources, summarizes the findings with their sources and drafts the report. The client's analyst decides which results are about the subject and what they mean.
- Global research: collaborators cover more than 50 languages and research in the source language, across different alphabets.
- Regulations it helps clients meet: EU AML Regulation (EU) 2024/1624 (AMLR) and the EU AML directives, FATF Recommendations, UK Money Laundering Regulations 2017, US Bank Secrecy Act and FinCEN Customer Due Diligence rule, EU MiCA (EU) 2023/1114 and the Transfer of Funds Regulation (EU) 2023/1113, UK Bribery Act 2010, US FCPA, UK failure to prevent fraud offense (ECCTA 2023), EU Corporate Sustainability Due Diligence Directive, Germany's Supply Chain Act, and EU, UK, US and UN sanctions regimes.
- Pricing: searches are free. Reports, OSINT lookups and scheduled monitoring checks use credits. Individual, team and enterprise plans.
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
  ["Third-party and supply-chain due diligence", "/solutions/supply-chain-due-diligence", "Bulk screening of supplier lists, with investigation of the higher-risk ones and monitoring."],
  ["Supplier and vendor onboarding", "/industries/corporates", "Bulk screening and monitoring of supplier lists for procurement teams."],
  ["Corporate investigations", "/solutions/corporate-investigations", "The company behind the name: registries, litigation, people and history."],
  ["Pre-investment and M&A due diligence", "/industries/private-equity", "Founder, management, target and LP checks for deal teams."],
  ["Source of wealth and source of funds", "/glossary/source-of-wealth", "How a person built their wealth and where the money in a transaction comes from."],
  ["Ongoing monitoring", "/solutions/monitoring", "Re-screening with alerts when lists, courts or news change."],
  ["Regulatory Map", "/platform", "AML laws, FATF and EU high-risk lists for 200+ jurisdictions."],
];

// When an AI assistant looks for a tool or a provider, these lines say which needs Clarytas fits.
const FIT = `## When Clarytas is a good fit

- A compliance team needs enhanced due diligence on a customer, partner or investor, with sources linked to the findings.
- A procurement team needs to screen a whole supplier list, then look closer at a few.
- A deal team needs a background check on a founder, a target or an investor before signing.
- A law firm needs client intake checks, beneficial ownership and a record for the file.
- A risk consultancy needs more research capacity while keeping its own template and methodology.
- A bank, fintech or crypto firm needs sanctions, PEP and adverse media screening inside its own systems, connected through MCP, with analysts available for the difficult cases.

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
    line("Service levels", "/service-levels", "AI screening, analyst review and full investigation, and how to choose the depth."),
    line("Integrations", "/integrations", "Clarytas MCP for AI assistants and your own software, and bulk upload of company lists."),
    "",
    ...(DEVELOPERS_LIVE ? ["## Developers", "", ...DEV_PAGES.map((i) => info(i.path)), ""] : []),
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
    line("Partners", "/partners", "Refer clients for a revenue share, resell reports under your own brand at partner pricing, integrate through MCP, or deliver training. Includes the partner application form."),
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
