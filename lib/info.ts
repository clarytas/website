// Content for the information pages (Platform, Solutions, Resources and Company sub-pages).
// Each page is rendered by components/InfoPage.tsx. Edit the text here; the layout follows automatically.

export type Section =
  | { type: "cards"; title: string; intro?: string; items: { title: string; text: string; href?: string }[] }
  | { type: "lists"; title?: string; items: { title: string; points: string[] }[] }
  | { type: "text"; items: { title: string; text: string }[] }
  | { type: "steps"; title: string; intro?: string; steps: { icon: "search" | "link" | "check" | "doc" | "bell" | "user" | "gear" | "grow"; title: string; text: string }[] }
  | { type: "table"; title: string; head: string[]; rows: string[][] }
  | { type: "faq"; title: string; items: { q: string; a: string }[] }
  | { type: "cases"; title: string; note?: string; items: { tag: string; title: string; challenge: string; help: string; outcome: string }[] }
  | { type: "widget"; name: "ownership" | "levels" | "relationships" };

export type Panel = { title: string; rows: [string, string][]; note?: string; tone?: ("ok" | "warn" | "risk" | "info" | "")[] };

export type Info = {
  path: string;
  menu: string; // short name used in menus and related links
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  lead: string;
  cta: { label: string; href: string };
  panel?: Panel;
  sections: Section[];
  related: string[]; // paths of other pages
};

const contact = "/contact/";

export const INFO: Info[] = [
  // ---------------- Platform ----------------
  {
    path: "/platform/how-it-works",
    menu: "How it works",
    title: "How Clarytas Works: From a Name to a Reviewed Report",
    description: "Five steps from a subject name to a cited due diligence report. Claire does the searching and drafting; your analyst confirms identity and signs off.",
    eyebrow: "How it works",
    h1: "From a name to a reviewed report in five steps.",
    lead: "Claire handles the searching, reading and drafting. Your analyst handles identity, judgement and sign-off.",
    cta: { label: "See the workflow live", href: contact },
    sections: [
      {
        type: "steps",
        title: "Five steps",
        steps: [
          { icon: "user", title: "Define the subject", text: "Name, country and any identifiers you have." },
          { icon: "search", title: "Run research", text: "Integrated sources plus web and news in the relevant languages." },
          { icon: "link", title: "Review findings", text: "Results grouped by category, with source links and match details." },
          { icon: "doc", title: "Generate the report", text: "Each section drafted in your template, with citations." },
          { icon: "check", title: "Validate and deliver", text: "Sources searched and research limitations are recorded." },
        ],
      },
      {
        type: "table",
        title: "Who does what",
        head: ["Step", "Claire", "Your analyst"],
        rows: [
          ["Define the subject", "Takes the name, country and identifiers you provide.", "Confirms the right subject and the scope of research."],
          ["Run research", "Queries integrated sources and searches web and news in relevant languages.", "Adds name variants or context where needed."],
          ["Review findings", "Groups results by category with source links and match details.", "Decides which results are the subject and which matter."],
          ["Generate the report", "Drafts each section in your template, with citations.", "Edits wording and weighting."],
          ["Validate and deliver", "Records sources searched and research limitations.", "Signs off the final assessment."],
        ],
      },
      {
        type: "text",
        items: [
          { title: "Why the work is split this way", text: "Automation is fastest at breadth: querying sources, reading articles and assembling drafts. People are best at deciding whether a result is the right person and whether it matters. Claire is designed so each does what it does best." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "What you have at the end", points: ["A structured PDF or Word report", "Citations for every material finding", "A record of the sources and languages searched", "A clear statement of research limitations"] },
          { title: "What your analysts control", points: ["Whether a potential match is the subject", "Which findings go into the report", "How each finding is worded and weighed", "The final risk assessment"] },
        ],
      },
    ],
    related: ["/platform", "/platform/data-coverage", "/platform/reports", "/resources/methodology"],
  },
  {
    path: "/platform/data-coverage",
    menu: "Data & coverage",
    title: "Data & Coverage: Where Clarytas Findings Come From",
    description: "Corporate registries, sanctions and PEP data, US litigation and filings, UBO registers and multilingual open sources. Every report says what was searched.",
    eyebrow: "Data & coverage",
    h1: "Know where your intelligence comes from.",
    lead: "Due diligence is only as good as the sources behind it. Claire combines direct database queries with AI-assisted open-source research, and every report says which sources were used.",
    cta: { label: "Discuss your coverage requirements", href: contact },
    panel: {
      title: "Selected sources",
      rows: [
        ["Corporate records", "OpenCorporates"],
        ["Sanctions and PEP", "Integrated datasets"],
        ["US litigation", "PACER / CourtListener"],
        ["US filings", "SEC EDGAR / IAPD"],
        ["Romanian beneficial ownership", "Where access is permitted"],
      ],
      note: "Coverage varies by jurisdiction and record type.",
    },
    sections: [
      {
        type: "lists",
        items: [
          { title: "Source categories", points: ["Corporate registries and company data", "Sanctions and politically exposed persons", "Public litigation records", "Open web and news, in multiple languages", "Regulatory and securities filings", "Beneficial ownership records"] },
          { title: "Selected integrations", points: ["OpenCorporates for company records", "Integrated sanctions and PEP datasets", "US federal court records", "US securities and investment adviser filings", "Romanian beneficial ownership register, where access is permitted", "Multilingual open-source web and news research"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "US filings in one workspace", text: "For any SEC registrant, Claire opens an EDGAR workspace: filings on one timeline with press, litigation and sanctions results, holders from Schedules 13D/13G and insiders from Forms 3, 4 and 5 screened against sanctions and PEP lists, subsidiaries from Exhibit 21 and five years of XBRL financials." },
          { title: "Investment advisers", text: "The Regulatory tab adds SEC investment adviser records (IAPD). Each adviser profile is read from the latest Form ADV, with assets, clients, ownership and disclosures, and red flags raised for disciplinary answers." },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Romania coverage example", text: "For a Romanian company, Claire queries registry information and consults beneficial ownership records where access is permitted. Open-source research adds Romanian-language media. Where filings or historical records need retrieval, Clarytas can scope analyst-led research." },
          { title: "Coverage is not the same as access", text: "Source availability and record depth vary by jurisdiction. A missing result does not establish that no risk exists, which is why every Claire report records what was searched. Ask us about specific countries, languages and record types." },
        ],
      },
    ],
    related: ["/integrations", "/regional-expertise", "/solutions/sanctions-pep-screening", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/platform/reports",
    menu: "Reports & sample",
    title: "Due Diligence Reports & Sample Report | Clarytas",
    description: "Structured PDF and Word reports with citations on every material finding and a clear statement of what was and was not searched. See an illustrative excerpt.",
    eyebrow: "Reports",
    h1: "Reports your reviewers can actually check.",
    lead: "Claire drafts structured due diligence reports in PDF and Word, with citations on every material finding and a clear statement of what was and was not searched.",
    cta: { label: "Request a redacted report", href: contact },
    panel: {
      title: "Illustrative report excerpt · Example Holdings Ltd. (fictional)",
      rows: [
        ["Corporate registry", "Active; two directors named. No UBO identified in the extract."],
        ["Source", "Company registry extract, company no. EX-10482"],
        ["Adverse media", "2023 regional article: a former director questioned in a procurement inquiry"],
        ["Identity basis", "Name, role and company match the registry record"],
        ["Status", "Allegation. Not an established outcome."],
      ],
      tone: ["ok", "", "warn", "", "warn"],
      note: "Research limitation: beneficial ownership remains unverified.",
    },
    sections: [
      {
        type: "cards",
        title: "What a report contains",
        items: [
          { title: "Executive summary", text: "Key findings and risk context." },
          { title: "Subject profile", text: "Identifiers and scope of research." },
          { title: "Material findings", text: "One short paragraph each." },
          { title: "Sources", text: "Citations reviewers can open and check." },
          { title: "Limitations", text: "What was not searched or could not be confirmed." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "Report types", points: ["Enhanced due diligence report", "Counterparty and onboarding profile", "Adverse media memo", "Pre-transaction integrity report", "Re-screening update"] },
          { title: "How a Claire report reads", points: ["Key facts in clear blocks rather than long narrative", "A short paragraph for each adverse finding", "Employment and directorships in reverse chronological order", "Background facts footnoted to their source", "Screening statuses that mean what they say"] },
        ],
      },
      {
        type: "text",
        items: [{ title: "Your template, your house style", text: "Consultancies and in-house teams can use their own structure, headings and risk rating scale. We configure templates with you during onboarding." }],
      },
    ],
    related: ["/platform/how-it-works", "/resources/methodology", "/resources/clean-report", "/industries/risk-consultancies"],
  },
  {
    path: "/platform/security",
    menu: "Security",
    title: "Security & Procurement | Clarytas",
    description: "How Claire handles access and customer data, and how to request security documentation, data processing terms and hosting details for your vendor assessment.",
    eyebrow: "Trust & security",
    h1: "Security and procurement.",
    lead: "Review how Claire handles access and customer data, and request documentation for your vendor assessment.",
    cta: { label: "Request security documentation", href: contact },
    panel: {
      title: "Vendor assessment pack",
      rows: [
        ["Security documentation", "On request"],
        ["Data processing terms", "On request"],
        ["Penetration-test summary", "On request"],
        ["Hosting and retention", "On request"],
      ],
    },
    sections: [
      {
        type: "lists",
        items: [
          { title: "Access and encryption", points: ["Single sign-on support", "Encryption in transit and at rest", "Role-based access controls"] },
          { title: "What you can request", points: ["Current hosting region", "Data processing terms", "Retention and deletion options", "How Claire uses AI service providers", "Incident response and business continuity arrangements"] },
        ],
      },
    ],
    related: ["/platform", "/pricing", "/resources/faq"],
  },
  {
    path: "/pricing",
    menu: "Plans & pricing",
    title: "Plans & Pricing: Search Freely, Pay per Report | Clarytas",
    description: "Claire uses a credit model: searching and reviewing results costs nothing, credits are used when Claire generates a report. Individual, team and enterprise plans.",
    eyebrow: "Plans & pricing",
    h1: "Search freely. Pay when you generate a report.",
    lead: "Claire uses a credit model. Searching and reviewing results costs nothing; credits are used only when Claire generates a report. Analyst reviews and investigations are scoped separately.",
    cta: { label: "Request pricing", href: contact },
    panel: {
      title: "Credit model",
      rows: [
        ["Search a subject", "No credits"],
        ["Review results", "No credits"],
        ["Generate a report", "Credits used"],
      ],
      tone: ["ok", "ok", "info"],
    },
    sections: [
      {
        type: "cards",
        title: "Ways to buy",
        intro: "Every plan starts with a conversation about volumes, jurisdictions and templates.",
        items: [
          { title: "Individual", text: "Self-service research and reports for individual analysts. Standard report templates." },
          { title: "Team", text: "Shared workflows and credits for growing research teams, with onboarding and training." },
          { title: "Enterprise", text: "Custom report templates, security review, data processing terms and agreed volumes." },
          { title: "Analyst-led", text: "Analyst-reviewed reports and full investigations by our team, scoped per engagement.", href: "/service-levels" },
        ],
      },
      {
        type: "text",
        items: [{ title: "Start with a pilot", text: "Agree a defined evaluation or paid pilot with real subjects, a manual baseline and clear success criteria, so you can judge Claire on your own cases." }],
      },
    ],
    related: ["/service-levels", "/platform/security", "/resources/faq"],
  },

  // ---------------- Solutions ----------------
  {
    path: "/solutions/enhanced-due-diligence",
    menu: "Enhanced due diligence",
    title: "Enhanced Due Diligence (EDD) Software & Research | Clarytas",
    description: "Bring corporate records, adverse media, litigation and sanctions research together to understand the counterparties behind your decisions, with cited findings.",
    eyebrow: "Enhanced due diligence",
    h1: "Go beyond the screening hit.",
    lead: "Bring corporate records, adverse media, litigation and sanctions research together to understand the counterparties behind your decisions.",
    cta: { label: "See an EDD workflow", href: contact },
    sections: [
      {
        type: "steps",
        title: "Enhanced due diligence workflow",
        steps: [
          { icon: "user", title: "Identify the counterparty", text: "Confirm the company and the relevant parties." },
          { icon: "search", title: "Investigate risk signals", text: "Records, screening and adverse media." },
          { icon: "doc", title: "Document the findings", text: "Link material findings to their sources." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "What Claire covers in an EDD review", points: ["Ownership, directors and affiliations", "Adverse media and reputational issues", "Sanctions and political exposure", "Litigation and regulatory records"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Evidence your reviewers can follow", text: "Every material finding links to its source, so internal review, escalation and file documentation start from the evidence, not from a score." },
          { title: "When to escalate", text: "Complex ownership chains, data-scarce jurisdictions and sensitive allegations can move to our analyst-led service without starting over." },
        ],
      },
    ],
    related: ["/solutions/sanctions-pep-screening", "/solutions/adverse-media", "/platform/reports", "/glossary/enhanced-due-diligence"],
  },
  {
    path: "/solutions/sanctions-pep-screening",
    menu: "Sanctions & PEP screening",
    title: "Sanctions & PEP Screening You Can Explain | Clarytas",
    description: "Screen companies and individuals against integrated sanctions and PEP datasets, then review potential matches with the identifying details side by side.",
    eyebrow: "Sanctions & PEP",
    h1: "Screening results you can explain.",
    lead: "Screen companies and individuals against integrated sanctions and politically exposed person datasets, then review potential matches with the identifying details side by side.",
    cta: { label: "See screening in Claire", href: contact },
    panel: {
      title: "Screening result · Example Holdings Ltd. (fictional)",
      rows: [
        ["Sanctions", "No match"],
        ["PEP", "One potential match to review"],
        ["Basis", "Name and date of birth compared"],
      ],
      tone: ["ok", "warn", ""],
    },
    sections: [
      {
        type: "lists",
        items: [{ title: "What is screened", points: ["The subject company or individual", "Directors and shareholders found during research", "Related parties you add to the case"] }],
      },
      {
        type: "text",
        items: [
          { title: "Calibrated results", text: "A clear result is reported as no match. A potential match is flagged for review with the details that support or rule it out." },
          { title: "Part of the wider picture", text: "Screening runs alongside corporate, media and litigation research, so a PEP connection or sanctions exposure is read in context rather than as an isolated hit." },
        ],
      },
    ],
    related: ["/solutions/enhanced-due-diligence", "/platform/data-coverage", "/glossary/sanctions-screening", "/glossary/pep"],
  },
  {
    path: "/solutions/adverse-media",
    menu: "Adverse media",
    title: "Adverse Media Research in Every Language | Clarytas",
    description: "AI-assisted open-source research that finds and organises reputationally relevant reporting in the languages your subjects work in, with identity checks.",
    eyebrow: "Adverse media",
    h1: "Find the relevant story behind the results.",
    lead: "AI-assisted open-source research finds and organises reputationally relevant reporting, in the languages your subjects actually work in.",
    cta: { label: "See adverse media research in Claire", href: contact },
    panel: {
      title: "Adverse media finding (fictional)",
      rows: [
        ["Article", "Regional news, 2023"],
        ["Language", "Romanian"],
        ["Identity", "Name, role and company match"],
        ["Status", "Allegation, no outcome reported"],
      ],
      tone: ["", "", "ok", "warn"],
    },
    sections: [
      {
        type: "lists",
        items: [{ title: "Beyond keyword matching", points: ["Reads articles in context, not just headlines", "Separates allegations from established outcomes", "Follows relevant associations", "Flags potential matches with the identifiers behind them"] }],
      },
      {
        type: "text",
        items: [
          { title: "Multilingual by default", text: "Searches cover local-language media and common transliterations of names, to reduce the chance of missing relevant history in Romanian, Russian or other languages." },
          { title: "Evidence, not just summaries", text: "Every finding links to the underlying article. Analysts confirm identity, materiality and context before a finding goes into a report." },
        ],
      },
    ],
    related: ["/resources/identity", "/solutions/enhanced-due-diligence", "/glossary/adverse-media"],
  },
  {
    path: "/solutions/corporate-investigations",
    menu: "Corporate investigations",
    title: "Corporate Investigations & Company Research | Clarytas",
    description: "Research corporate structures, ownership, directors, related entities and public-record risk indicators, with analyst-led research where sources run out.",
    eyebrow: "Corporate investigations",
    h1: "Understand the company behind the name.",
    lead: "Research corporate structures, ownership, directors, related entities and public-record risk indicators.",
    cta: { label: "Discuss a corporate research case", href: contact },
    panel: {
      title: "Claire · live investigation (fictional subject)",
      rows: [
        ["Company registry", "2 directors"],
        ["UBO register", "Permitted access"],
        ["Sanctions & PEP", "No match"],
        ["Court records", "No cases found"],
        ["News · Romanian", "1 article to review"],
      ],
      tone: ["", "", "ok", "ok", "warn"],
      note: "10 sources queried · 2 findings for review · 14 citations",
    },
    sections: [
      {
        type: "lists",
        items: [{ title: "Investigate corporate relationships", points: ["Registration and current status", "Directors and shareholders", "Associated companies and shared officers", "Litigation and regulatory history", "Public filings and business activities"] }],
      },
      {
        type: "text",
        items: [{ title: "When automated sources reach their limits", text: "For layered ownership structures or records held offline, request analyst-led research. Our investigators pick up from Claire's findings rather than starting again." }],
      },
    ],
    related: ["/solutions/ownership-intelligence", "/service-levels", "/regional-expertise"],
  },
  {
    path: "/solutions/ownership-intelligence",
    menu: "Ownership intelligence",
    title: "Ownership Intelligence: Map Who Controls a Company | Clarytas",
    description: "Trace holding companies, shareholders and indirect owners, and see the evidence behind every link. An interactive, fictional example.",
    eyebrow: "Ownership intelligence",
    h1: "See what others miss.",
    lead: "One holding company separates this supplier from its controlling shareholder. Select a node to inspect the evidence.",
    cta: { label: "Discuss an ownership case", href: contact },
    sections: [
      { type: "widget", name: "ownership" },
      {
        type: "lists",
        items: [
          { title: "What we trace", points: ["Direct and indirect shareholders", "Holding companies and intermediate entities", "Nominees, trusts and shared officers", "Beneficial owners, where registers allow"] },
          { title: "What you get", points: ["An ownership map with a source for every link", "Potential name matches flagged, not assumed", "Gaps and unavailable registers stated in writing"] },
        ],
      },
    ],
    related: ["/solutions/corporate-investigations", "/glossary/ubo", "/regional-expertise"],
  },
  {
    path: "/solutions/monitoring",
    menu: "Re-screening & monitoring",
    title: "Re-screening & Ongoing Monitoring | Clarytas",
    description: "Re-run research on existing relationships and see what changed since the last review: directors, adverse media, litigation, sanctions and PEP status.",
    eyebrow: "Re-screening",
    h1: "Due diligence should not end with the first report.",
    lead: "Re-run research on existing relationships and see what has changed since the last review.",
    cta: { label: "Discuss monitoring requirements", href: contact },
    panel: {
      title: "Re-screening update (fictional)",
      rows: [
        ["Directors", "One change since last review"],
        ["Adverse media", "Two new articles to review"],
        ["Litigation", "No new cases"],
        ["Sanctions and PEP", "No match"],
      ],
      tone: ["warn", "warn", "ok", "ok"],
    },
    sections: [
      {
        type: "lists",
        items: [{ title: "When to re-screen", points: ["At periodic review dates", "Before contract renewals", "When a trigger event is reported", "Before follow-on investments"] }],
      },
      {
        type: "text",
        items: [
          { title: "See what changed", text: "Claire compares new results with the previous review, so analysts can focus on new adverse media, changes in directors or ownership, new litigation, and any new sanctions or PEP status." },
          { title: "Set to your review cycle", text: "Agree frequency, subject lists and alert routing with our team to match your risk-based review policy." },
        ],
      },
    ],
    related: ["/industries/banks", "/industries/corporates", "/glossary/ongoing-monitoring"],
  },

  // ---------------- Resources ----------------
  {
    path: "/resources/methodology",
    menu: "Research methodology",
    title: "Our Research Methodology: How We Weigh a Finding | Clarytas",
    description: "Source hierarchy, identity resolution, search documentation and human review: the principles behind Claire's design and our analysts' work.",
    eyebrow: "Methodology",
    h1: "How we decide what a finding means.",
    lead: "The same principles guide Claire's design and our analysts' work, so reports read consistently whoever produced them.",
    cta: { label: "Discuss our methodology", href: contact },
    panel: {
      title: "Source hierarchy",
      rows: [
        ["Tier 1", "Official registries, courts, filings, sanctions lists"],
        ["Tier 2", "Established national and regional media"],
        ["Tier 3", "Blogs, forums and aggregators: leads only"],
      ],
      tone: ["ok", "info", "warn"],
    },
    sections: [
      {
        type: "steps",
        title: "Principles",
        steps: [
          { icon: "doc", title: "Evidence before conclusions", text: "Findings rest on records, not scores." },
          { icon: "user", title: "Identity on more than a name", text: "Independent identifiers must match." },
          { icon: "search", title: "Allegations as allegations", text: "Each finding at the stage it reached." },
          { icon: "check", title: "A person signs off", text: "Limitations are written down." },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Source hierarchy", text: "Official records outrank established media, and established media outranks unverified online content. Reports say which tier a finding rests on." },
          { title: "Identity resolution", text: "A finding is attributed to a subject only when independent identifiers match. Where identity cannot be confirmed, the finding is presented as possible and the basis is stated." },
          { title: "Search documentation", text: "Each report records the source categories searched, the languages and name variants used, and any source that was unavailable." },
          { title: "Human review", text: "Automated research produces the first draft. An analyst, yours or ours, reviews material findings before a report is relied on." },
        ],
      },
    ],
    related: ["/resources/sources", "/resources/identity", "/resources/clean-report", "/resources/toolkit"],
  },
  {
    path: "/resources/toolkit",
    menu: "AI diligence toolkit",
    title: "AI Due Diligence Toolkit: Reviewer Checklist | Clarytas",
    description: "A practical checklist for reviewing AI-assisted due diligence output: identity, coverage, evidence and escalation. Printable, free to use with any tool.",
    eyebrow: "Toolkit",
    h1: "A practical checklist for AI-assisted due diligence.",
    lead: "Use this checklist when assessing an automated research output, whether you use Claire or another tool. It helps reviewers tell an absence of evidence from an absence of risk.",
    cta: { label: "Talk to us about your review process", href: contact },
    panel: {
      title: "Reviewer checklist",
      rows: [
        ["Identity", "Match confirmed?"],
        ["Data coverage", "Search completed?"],
        ["Evidence", "Citation supports claim?"],
        ["Escalation", "Unresolved issues documented?"],
      ],
      note: "Print this page or save it as PDF from your browser.",
    },
    sections: [
      {
        type: "lists",
        items: [
          { title: "Before the search", points: ["Define the subject and confirm available identifiers.", "Specify the relevant countries, languages and name variants.", "Agree the source categories, level of research and materiality thresholds."] },
          { title: "During review", points: ["Confirm that the sources were actually queried and returned a usable result.", "Verify the identity behind each match against independent identifiers.", "Distinguish allegations, proceedings and outcomes.", "Open the primary source and compare it with the report wording."] },
          { title: "Before sign-off", points: ["Record unavailable sources and limitations.", "Check citations correspond to the claims they support.", "Escalate unresolved material findings to a qualified reviewer.", "Record who reviewed the report and the basis for the decision."] },
        ],
      },
    ],
    related: ["/resources/methodology", "/platform/reports", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/resources/faq",
    menu: "FAQs",
    title: "Frequently Asked Questions about Claire | Clarytas",
    description: "What Claire is, which sources and languages it covers, how pricing works, report formats, data handling, human-led research and training.",
    eyebrow: "FAQ",
    h1: "Frequently asked questions.",
    lead: "What to know before evaluating Claire.",
    cta: { label: "Ask the team", href: contact },
    sections: [
      {
        type: "faq",
        title: "Questions",
        items: [
          { q: "What is Claire?", a: "Claire is an AI-powered due diligence research and reporting platform developed by Clarytas. It searches integrated databases and open sources, organises the findings and drafts a cited report." },
          { q: "Does Claire replace analysts?", a: "No. Claire handles searching, reading and drafting. Analysts confirm identity, judge materiality and sign off on the final assessment." },
          { q: "What sources are available?", a: "Corporate records, sanctions and PEP datasets, US federal litigation and securities filings, beneficial ownership registers where access is permitted, and multilingual open-source research." },
          { q: "Which languages does Claire search?", a: "Open-source research covers local-language media, including Romanian and Russian, and common transliterations of names. Ask us about specific languages for your jurisdictions." },
          { q: "Is every jurisdiction covered equally?", a: "No. Source access, languages and record depth vary by country. Every report records what was searched, and we can scope analyst-led research where automated sources stop." },
          { q: "How is pricing structured?", a: "Searching and reviewing results is free; credits are used when Claire generates a report. Ask the team to confirm current terms and volume options." },
          { q: "Can we evaluate Claire first?", a: "Yes. We agree a defined evaluation or paid pilot with real subjects, a manual baseline and clear success criteria." },
          { q: "Can I use my own report template?", a: "Yes. Consultancies and in-house teams can use their own structure, headings and risk scale. We configure templates during onboarding." },
          { q: "What formats do reports come in?", a: "PDF and Word, so analysts can edit the draft before delivery." },
          { q: "How is customer data handled?", a: "Request our security documentation, data processing terms and hosting details through the Security page." },
          { q: "Does Clarytas provide human-led research?", a: "Yes. Analyst-reviewed research and full investigations are available, scoped per engagement." },
          { q: "Do you offer training?", a: "Yes. Clarytas Academy offers OSINT and compliance training, including training on the Maltego platform." },
        ],
      },
    ],
    related: ["/pricing", "/platform/security", "/academy", "/platform/data-coverage"],
  },
  {
    path: "/resources/case-scenarios",
    menu: "Typical engagements",
    title: "How Teams Use Claire: Typical Due Diligence Engagements | Clarytas",
    description: "Seven typical engagements, from API integrations to founder diligence to supplier onboarding in Moldova, showing where Claire does the groundwork and where people make the call.",
    eyebrow: "Typical engagements",
    h1: "How teams use Claire.",
    lead: "Seven typical engagements, showing where Claire does the groundwork and where people make the call.",
    cta: { label: "Bring a real case to a demo", href: contact },
    sections: [
      {
        type: "cases",
        title: "Typical engagements",
        items: [
          { tag: "API integration · Real estate", title: "Client onboarding for a real estate business", challenge: "A real estate company had to check buyers and sellers before each transaction, without slowing deals down.", help: "We connected its onboarding system to the Clarytas API. Every new client is screened for sanctions, PEP status and adverse media as soon as it is created, and borderline cases go to an analyst.", outcome: "Checks run automatically at onboarding, with a sourced record on file for every client." },
          { tag: "API integration · Banking", title: "AML screening inside a bank's own systems", challenge: "A bank wanted AML screening and re-screening to run inside its existing tools, not in a separate portal.", help: "The bank's systems call the Clarytas API for new customers and for periodic reviews. Results come back as structured data with risk flags and source links, ready for the compliance team.", outcome: "AML checks became part of the bank's normal workflow, with a full audit trail." },
          { tag: "API integration · Corporate", title: "Vendor analysis at scale", challenge: "A corporation needed to assess hundreds of suppliers and keep the assessment current.", help: "Its procurement platform sends each vendor to the Clarytas API. Claire checks ownership, sanctions, litigation and media, and keeps monitoring approved vendors for changes.", outcome: "Procurement sees a risk view for every vendor without leaving its own platform." },
          { tag: "Private equity & VC", title: "Founder diligence before a term sheet", challenge: "A fund needed a view on a founder with prior companies in two countries, within days.", help: "Claire mapped past directorships and media coverage. One dissolved company with related litigation was flagged; an analyst confirmed the match against registry identifiers.", outcome: "The deal team raised the litigation with the founder before signing, with the source records in hand." },
          { tag: "Corporate compliance", title: "Onboarding a supplier in Moldova", challenge: "A compliance team had to assess a new distributor whose coverage was mostly in Romanian and Russian.", help: "Claire searched local-language media and transliterated name variants. Ownership records held offline were escalated to analyst-led retrieval.", outcome: "The supplier was onboarded with a documented ownership picture and a stated research limitation for one historical record." },
          { tag: "Law firms", title: "Client acceptance with a PEP hit", challenge: "A law firm's screening returned a potential PEP match for a prospective client's director.", help: "Claire compared dates of birth and career history, showing the match was a different person with the same name.", outcome: "The firm cleared the director and kept the documented basis on file." },
          { tag: "Risk consultancies", title: "A seasonal spike in report volume", challenge: "A due diligence firm faced more EDD requests than its analysts could take on in one quarter.", help: "Claire produced first-pass research and drafts in the firm's house template; analysts reviewed and validated every material finding.", outcome: "The firm kept its methodology and quality checks while handling the higher volume." },
        ],
      },
    ],
    related: ["/industries/private-equity", "/industries/corporates", "/industries/law-firms", "/industries/risk-consultancies"],
  },

  // ---------------- Company ----------------
  {
    path: "/regional-expertise",
    menu: "Central & Eastern Europe",
    title: "Due Diligence in Central & Eastern Europe | Clarytas",
    description: "Bucharest-based research team with local-language and source knowledge for Romania, Moldova, Central Europe and the Balkans, including Cyrillic name variants.",
    eyebrow: "Regional expertise",
    h1: "International diligence. Local context.",
    lead: "Based in Bucharest, Clarytas combines technology with practical experience researching Central and Eastern European markets.",
    cta: { label: "Discuss regional research", href: contact },
    panel: {
      title: "Regional focus",
      rows: [
        ["Romania", "Home market"],
        ["Moldova", "Romanian and Russian sources"],
        ["Central Europe", "Cross-border structures"],
        ["The Balkans", "Data-scarce jurisdictions"],
      ],
      note: "Source availability varies by country and record type.",
    },
    sections: [
      {
        type: "lists",
        items: [
          { title: "Where local context matters", points: ["Romania and Moldova", "Central European markets", "The Balkans", "Cross-border ownership and corporate relationships"] },
          { title: "Where local knowledge helps", points: ["Reading registry extracts and court portals in local languages", "Recognising names across Latin and Cyrillic transliterations", "Knowing which records exist only offline or in archives"] },
        ],
      },
      {
        type: "text",
        items: [{ title: "Coverage tailored to the question", text: "Access to registries, courts and historical records differs by country. Tell us your jurisdictions and we will set out what Claire covers and what needs manual research." }],
      },
    ],
    related: ["/platform/data-coverage", "/service-levels", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/academy",
    menu: "Academy & training",
    title: "Clarytas Academy: OSINT, Compliance & Maltego Training",
    description: "Practical OSINT and compliance training from people who do the work: a free mini-course, live webinars, certification, in-house team training and Maltego training.",
    eyebrow: "Academy & training",
    h1: "Learn to think like an investigator.",
    lead: "Practical open-source intelligence and compliance training, taught by people who do the work.",
    cta: { label: "Ask about training", href: contact },
    panel: {
      title: "Learning path",
      rows: [
        ["Mini-course", "Free introduction to OSINT"],
        ["Webinars", "Live methodology sessions"],
        ["Certification", "Full professional course"],
        ["Team training", "In-house, including Maltego"],
      ],
    },
    sections: [
      {
        type: "steps",
        title: "From first lesson to certified investigator",
        steps: [
          { icon: "search", title: "Free mini-course", text: "An introduction to open-source intelligence." },
          { icon: "user", title: "Live webinars", text: "Methodology and tools, with Q&A." },
          { icon: "check", title: "Certification", text: "For compliance and OSINT professionals." },
          { icon: "gear", title: "Team training", text: "In-house programmes, including Maltego." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "Topics", points: ["OSINT methodology", "Corporate research", "Adverse media research", "Source evaluation and verification", "Responsible use of AI in investigations"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Maltego training", text: "As a Maltego partner, Clarytas can arrange training on the Maltego platform for investigative and compliance teams." },
          { title: "Teach with us", text: "The Academy, run with Academia OSINT, is open to experienced practitioners who want to publish courses for the compliance and OSINT community." },
        ],
      },
    ],
    related: ["/partners", "/resources/methodology", "/about"],
  },
];

export const byPath = (p: string) => INFO.find((i) => i.path === p);

export const MENU: { label: string; href: string; groups?: { href: string; label: string; note?: string }[] }[] = [
  {
    label: "Platform",
    href: "/platform",
    groups: [
      { href: "/platform", label: "Claire platform", note: "One workspace for research and reports" },
      { href: "/platform/how-it-works", label: "How it works", note: "From a name to a reviewed report" },
      { href: "/platform/data-coverage", label: "Data & coverage", note: "Where findings come from" },
      { href: "/platform/reports", label: "Reports & sample", note: "Cited, reviewable reports" },
      { href: "/integrations", label: "Integrations & MCP", note: "Use Clarytas from your tools" },
      { href: "/platform/security", label: "Security", note: "Procurement and vendor review" },
      { href: "/pricing", label: "Plans & pricing", note: "Search freely, pay per report" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    groups: [
      { href: "/solutions/enhanced-due-diligence", label: "Enhanced due diligence", note: "Beyond the screening hit" },
      { href: "/solutions/sanctions-pep-screening", label: "Sanctions & PEP screening", note: "Results you can explain" },
      { href: "/solutions/adverse-media", label: "Adverse media", note: "In the subject's languages" },
      { href: "/solutions/corporate-investigations", label: "Corporate investigations", note: "The company behind the name" },
      { href: "/solutions/ownership-intelligence", label: "Ownership intelligence", note: "Who really controls it" },
      { href: "/solutions/monitoring", label: "Re-screening & monitoring", note: "What changed since last time" },
      { href: "/service-levels", label: "Service levels L1–L3", note: "AI, analyst or investigator" },
    ],
  },
  { label: "Industries", href: "/industries" },
  {
    label: "Resources",
    href: "/resources",
    groups: [
      { href: "/resources", label: "Insights", note: "Articles from practitioners" },
      { href: "/resources/case-scenarios", label: "Typical engagements", note: "How teams use Claire" },
      { href: "/resources/methodology", label: "Research methodology", note: "How we weigh a finding" },
      { href: "/resources/toolkit", label: "AI diligence toolkit", note: "Reviewer checklist" },
      { href: "/glossary", label: "Glossary", note: "Due diligence terms explained" },
      { href: "/resources/faq", label: "FAQs", note: "Before you evaluate Claire" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    groups: [
      { href: "/about", label: "About Clarytas", note: "Built by investigators" },
      { href: "/regional-expertise", label: "Central & Eastern Europe", note: "Local sources and languages" },
      { href: "/academy", label: "Academy & training", note: "OSINT, compliance, Maltego" },
      { href: "/partners", label: "Partners", note: "Who we work with" },
      { href: "/contact", label: "Contact", note: "Talk to the team" },
    ],
  },
];
