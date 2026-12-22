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
  cta2?: { label: string; href: string };
  panel?: Panel;
  close?: { title: string; bold: string; text: string }; // call to action at the end of the page
  sections: Section[];
  related: string[]; // paths of other pages
};

// Contact links carry a topic, so the form opens with the right subject already selected (see components/ContactForm.tsx).
const contact = "/contact/";
const ask = (topic: string) => `/contact/?topic=${topic}`;

export const INFO: Info[] = [
  // ---------------- Platform ----------------
  {
    path: "/platform/how-it-works",
    menu: "How it works",
    title: "How Clarytas Works: From a Name to a Reviewed Report",
    description: "From a name to a cited due diligence report in five steps. Claire searches and drafts, your analysts decide. See who does what at each step.",
    eyebrow: "How it works",
    h1: "From a name to a reviewed report in five steps.",
    lead: "Claire does the searching, reading and drafting, so your analysts spend their time on identity, judgment and sign-off.",
    cta: { label: "Request a live demo", href: ask("demo") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    close: { title: "Watch it run on", bold: "a name you choose.", text: "Bring a subject you already know well and compare the result." },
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
    related: ["/resources/how-ai-is-changing-compliance-screening-in-2026", "/solutions", "/resources/case-scenarios", "/platform/data-coverage", "/platform/reports", "/resources/methodology"],
  },
  {
    path: "/platform/data-coverage",
    menu: "Data & coverage",
    title: "Due Diligence Data Sources & Coverage | Clarytas",
    description: "Corporate registries, sanctions and PEP data, US litigation and filings, UBO registers and multilingual open sources. Every report says what was searched.",
    eyebrow: "Data & coverage",
    h1: "Know where your intelligence comes from.",
    lead: "Due diligence is only as good as the sources behind it. Claire combines direct database queries with AI-assisted open-source research, and every report says which sources were used.",
    cta: { label: "Ask about your countries", href: ask("coverage") },
    panel: {
      title: "Selected sources",
      rows: [
        ["Corporate records", "OpenCorporates"],
        ["Sanctions and PEP", "Integrated datasets"],
        ["US litigation", "PACER / CourtListener"],
        ["US filings", "SEC EDGAR / IAPD"],
        ["Beneficial ownership", "Where access is permitted"],
      ],
      note: "Coverage varies by jurisdiction and record type.",
    },
    close: { title: "Ask about", bold: "your countries.", text: "Tell us where your counterparties are and we will say what can be searched there." },
    sections: [
      {
        type: "lists",
        items: [
          { title: "Source categories", points: ["Corporate registries and company data", "Sanctions and politically exposed persons", "Public litigation records", "Open web and news, in multiple languages", "Regulatory and securities filings", "Beneficial ownership records"] },
          { title: "Selected integrations", points: ["OpenCorporates for company records", "Integrated sanctions and PEP datasets", "US federal court records", "US securities and investment adviser filings", "Beneficial ownership registers, where access is permitted", "Multilingual open-source web and news research"] },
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
          { title: "When the records are in another language", text: "Claire queries registry information and consults beneficial ownership records where access is permitted. Open-source research adds media in the local language, and collaborators cover more than 50 languages. Where filings or historical records need retrieval, Clarytas can scope analyst-led research." },
          { title: "Coverage is not the same as access", text: "Source availability and record depth vary by jurisdiction. A missing result does not establish that no risk exists, which is why every Claire report records what was searched. Ask us about specific countries, languages and record types." },
        ],
      },
    ],
    related: ["/integrations", "/global-research", "/solutions/sanctions-pep-screening", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/platform/reports",
    menu: "Reports",
    title: "Due Diligence Reports: Format and Contents | Clarytas",
    description: "Structured PDF and Word reports with citations on every material finding and a clear statement of what was and was not searched. Redacted reports on request.",
    eyebrow: "Reports",
    h1: "Reports your reviewers can actually check.",
    lead: "Claire drafts structured due diligence reports in PDF and Word, with citations on every material finding and a clear statement of what was and was not searched.",
    cta: { label: "Request a redacted report", href: ask("report") },
    cta2: { label: "Discuss your template", href: ask("demo") },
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
    close: { title: "See a report", bold: "before you decide.", text: "Tell us your industry and we will send a redacted one." },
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
    related: ["/resources/clean-report", "/platform/how-it-works", "/resources/methodology", "/resources/clean-report", "/industries/risk-consultancies"],
  },
  {
    path: "/platform/security",
    menu: "Security",
    title: "Security & Vendor Assessment | Clarytas",
    description: "How Clarytas handles access and customer data, and how to request security documentation, data processing terms and hosting details for your vendor assessment.",
    eyebrow: "Trust & security",
    h1: "Security and procurement.",
    lead: "Review how Clarytas handles access and customer data, and request documentation for your vendor assessment.",
    cta: { label: "Request security documentation", href: ask("security") },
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
          { title: "What you can request", points: ["Current hosting region", "Data processing terms", "Retention and deletion options", "How Clarytas uses AI service providers", "Incident response and business continuity arrangements"] },
        ],
      },
    ],
    related: ["/platform", "/pricing", "/resources/faq"],
  },
  {
    path: "/pricing",
    menu: "Plans & pricing",
    title: "Plans & Pricing: Search Freely, Pay per Report | Clarytas",
    description: "Clarytas uses a credit model: searching and reviewing results costs nothing, credits are used when a report is generated. Individual, team and enterprise plans.",
    eyebrow: "Plans & pricing",
    h1: "Search freely. Pay when you generate a report.",
    lead: "Clarytas uses a credit model. Searching and reviewing results costs nothing; credits are used only when you generate a report. Analyst reviews and investigations are scoped separately.",
    cta: { label: "Request pricing", href: ask("pricing") },
    cta2: { label: "Compare service levels", href: "/service-levels/" },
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
        items: [{ title: "Start with a pilot", text: "Agree a defined evaluation or paid pilot with real subjects, a manual baseline and clear success criteria, so you can judge Clarytas on your own cases." }],
      },
    ],
    related: ["/resources/economics", "/service-levels", "/platform/security", "/resources/faq"],
  },

  // ---------------- Solutions ----------------
  {
    path: "/solutions/enhanced-due-diligence",
    menu: "Enhanced due diligence",
    title: "Enhanced Due Diligence (EDD) Software & Research | Clarytas",
    description: "Enhanced due diligence that shows who you are dealing with: ownership, litigation, adverse media and sanctions in one cited report. Request a demo.",
    eyebrow: "Enhanced due diligence",
    h1: "Enhanced due diligence that goes beyond the screening hit.",
    lead: "A clean screening result does not tell you who you are dealing with. See ownership, litigation, media and sanctions in one cited report, before you sign.",
    cta: { label: "Request a demo", href: ask("demo") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    close: { title: "Try it on", bold: "a counterparty you know.", text: "See what an enhanced review adds to the check you run today." },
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
      {
        type: "table",
        title: "What enhanced due diligence adds",
        head: ["Question", "Standard check", "Enhanced due diligence"],
        rows: [
          ["Who is it?", "Name, registration and identity documents.", "Identity resolved against independent identifiers, including name variants in other scripts."],
          ["Who controls it?", "Declared beneficial owner.", "Every layer followed to a natural person, with gaps stated."],
          ["Where does the money come from?", "Usually not asked.", "Source of wealth and source of funds compared with public records."],
          ["What is their history?", "Current list matches.", "Litigation, insolvency, enforcement and media in the source language."],
          ["What happens next?", "Pass or fail.", "A reasoned conclusion, approval by the right person and a review date."],
        ],
      },
      {
        type: "text",
        items: [
          { title: "When enhanced due diligence is required", text: "EU anti-money laundering rules require it for politically exposed persons, for relationships that involve high-risk third countries, for cross-border correspondent relationships, and wherever your own risk assessment finds higher risk. Many firms also use it before an investment, an acquisition or a large supplier contract, where the reason is commercial rather than regulatory." },
          { title: "An example", text: "A screening tool clears a distributor: no sanctions, no PEP. An enhanced review finds that a former director was questioned in a procurement inquiry in 2023, and that no beneficial owner appears in the registry extract. Neither fact decides the matter. Both change the questions you ask before signing." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What is the difference between KYC and enhanced due diligence?", a: "KYC confirms who a customer is and gives a first risk rating. Enhanced due diligence goes further for higher-risk cases: ownership, source of wealth, litigation, adverse media and a written conclusion." },
          { q: "How long does an enhanced due diligence report take?", a: "An automated L1 screening returns results in minutes. L2 adds analyst review. L3 investigations are scoped case by case, because records held offline or in several countries take longer." },
          { q: "Can enhanced due diligence be fully automated?", a: "The searching, reading and drafting can be. Deciding whether a result is the right person, and whether it matters, should stay with a person." },
        ],
      },
    ],
    related: ["/resources/enhanced-due-diligence-vs-kyc", "/solutions/sanctions-pep-screening", "/solutions/adverse-media", "/platform/reports", "/glossary/enhanced-due-diligence"],
  },
  {
    path: "/solutions/sanctions-pep-screening",
    menu: "Sanctions & PEP screening",
    title: "Sanctions & PEP Screening You Can Explain | Clarytas",
    description: "Screen companies, owners and directors against OFAC, EU, UK and UN lists and PEP data. See why each match was confirmed or ruled out. Request a demo.",
    eyebrow: "Sanctions & PEP",
    h1: "Sanctions and PEP screening you can explain.",
    lead: "Check companies, their owners and their directors against OFAC, EU, UK and UN lists and PEP data. Every match shows why it was confirmed or ruled out, so the next reviewer does not start again.",
    cta: { label: "Request a screening demo", href: ask("demo") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    panel: {
      title: "Screening result · Example Holdings Ltd. (fictional)",
      rows: [
        ["Sanctions", "No match"],
        ["PEP", "One potential match to review"],
        ["Basis", "Name and date of birth compared"],
      ],
      tone: ["ok", "warn", ""],
    },
    close: { title: "Bring us", bold: "your hardest name match.", text: "We will show you how it is resolved, step by step." },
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
      {
        type: "steps",
        title: "From a name match to a decision",
        steps: [
          { icon: "search", title: "Screen", text: "The subject and the people and companies linked to it." },
          { icon: "user", title: "Compare", text: "Date of birth, nationality, role and registry number." },
          { icon: "check", title: "Decide", text: "Confirmed, ruled out or still open, with the reason." },
          { icon: "doc", title: "Record", text: "The basis stays on file for the next reviewer." },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Why a name match is not a result", text: "Lists contain common names, partial birth dates and several spellings of the same person. A match on the name alone is a lead. It becomes a finding when other identifiers agree, and it is ruled out when they do not. Either way, the reason should be written down." },
          { title: "Ownership matters as much as the name", text: "A company that is not listed can still be off limits because of who owns it. Under the OFAC 50 Percent Rule, an entity owned 50 percent or more by blocked persons is itself treated as blocked. EU and UK rules also look at ownership and control. Screening only the name of the counterparty misses this." },
          { title: "PEPs are not a red flag by themselves", text: "A politically exposed person holds, or recently held, a prominent public function. Relatives and close associates count too. The status calls for enhanced due diligence and senior approval, not for an automatic refusal." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "Which sanctions lists should be screened?", a: "At a minimum, those of the jurisdictions you operate in and trade with. For most international firms that means the OFAC, EU, UK and UN lists." },
          { q: "How are false positives reduced?", a: "By comparing identifiers beyond the name and recording why a match was confirmed or ruled out, so the same alert does not have to be investigated twice." },
          { q: "How often should customers be re-screened?", a: "Whenever lists change and at each periodic review. Higher-risk relationships are normally reviewed more often." },
        ],
      },
    ],
    related: ["/solutions/supply-chain-due-diligence", "/solutions/enhanced-due-diligence", "/platform/data-coverage", "/glossary/sanctions-screening", "/glossary/pep"],
  },
  {
    path: "/solutions/adverse-media",
    menu: "Adverse media",
    title: "Adverse Media Screening in Local Languages | Clarytas",
    description: "Adverse media screening that reads local-language news in context, confirms it is the right person and separates allegations from outcomes.",
    eyebrow: "Adverse media",
    h1: "Adverse media screening that finds the relevant story.",
    lead: "The story that matters is often published once, locally, in another language. Clarytas finds it, checks that it is about the right person and says what was actually established.",
    cta: { label: "Request a demo", href: ask("demo") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    panel: {
      title: "Adverse media finding (fictional)",
      rows: [
        ["Article", "Regional news, 2023"],
        ["Language", "Spanish"],
        ["Identity", "Name, role and company match"],
        ["Status", "Allegation, no outcome reported"],
      ],
      tone: ["", "", "ok", "warn"],
    },
    close: { title: "Search for", bold: "the story you might be missing.", text: "Choose a subject and a language, and see what comes back." },
    sections: [
      {
        type: "lists",
        items: [{ title: "Beyond keyword matching", points: ["Reads articles in context, not just headlines", "Separates allegations from established outcomes", "Follows relevant associations", "Flags potential matches with the identifiers behind them"] }],
      },
      {
        type: "text",
        items: [
          { title: "Multilingual by default", text: "Searches cover local-language media and common transliterations of names, to reduce the chance of missing relevant history that was never reported in English." },
          { title: "Evidence, not just summaries", text: "Every finding links to the underlying article. Analysts confirm identity, materiality and context before a finding goes into a report." },
        ],
      },
      {
        type: "table",
        title: "How a report should describe what the media says",
        head: ["What was published", "What the report should say"],
        rows: [
          ["A person was questioned", "Questioned as part of an inquiry, on this date, according to this source. No charge reported."],
          ["A lawsuit was filed", "Named as a party in a case. Stage and outcome stated, or marked as unknown."],
          ["A conviction was reported", "Convicted, with the court and date, checked against the court record where one is available."],
          ["An anonymous blog post", "A lead only. Used to look for a stronger source, not as a finding."],
        ],
      },
      {
        type: "text",
        items: [
          { title: "Why English-only searches miss the story", text: "Most business life is reported locally. A regional newspaper in Portuguese or a court notice in Arabic will rarely appear in an English search, and the same person can be written as Zhang Wei, Chang Wei or 张伟. A useful search covers the languages the subject works in and says which spellings were used." },
          { title: "What a clear result really means", text: "“No adverse media found” is only as strong as the search behind it. Every report should state the languages, name variants and period covered, so a reviewer can tell a clean history from a narrow search." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What counts as adverse media?", a: "Credible reporting that links a person or company to crime, fraud, corruption, sanctions evasion, regulatory action or serious misconduct." },
          { q: "Is adverse media screening mandatory?", a: "Regulators commonly expect it as part of enhanced due diligence and risk assessment, although the exact wording differs between countries." },
          { q: "How far back should a search go?", a: "It depends on the risk. Older reports can still matter, especially when they explain how a person built their wealth. The report should state the period covered." },
        ],
      },
    ],
    related: ["/resources/identity", "/solutions/enhanced-due-diligence", "/glossary/adverse-media"],
  },
  {
    path: "/solutions/corporate-investigations",
    menu: "Corporate investigations",
    title: "Corporate Investigations & Company Research | Clarytas",
    description: "Corporate investigations into owners, directors, related companies and litigation, with investigators who continue where databases stop. Discuss a case.",
    eyebrow: "Corporate investigations",
    h1: "Corporate investigations: the company behind the name.",
    lead: "Find out who runs the company, what else they run and what the record says about them. When databases stop, our investigators continue.",
    cta: { label: "Discuss a case", href: ask("investigation") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    panel: {
      title: "Claire · live investigation (fictional subject)",
      rows: [
        ["Company registry", "2 directors"],
        ["UBO register", "Permitted access"],
        ["Sanctions & PEP", "No match"],
        ["Court records", "No cases found"],
        ["News · Spanish", "1 article to review"],
      ],
      tone: ["", "", "ok", "ok", "warn"],
      note: "10 sources queried · 2 findings for review · 14 citations",
    },
    close: { title: "Have a company", bold: "you need to understand?", text: "Tell us the question. We will propose the scope." },
    sections: [
      {
        type: "lists",
        items: [{ title: "Investigate corporate relationships", points: ["Registration and current status", "Directors and shareholders", "Associated companies and shared officers", "Litigation and regulatory history", "Public filings and business activities"] }],
      },
      {
        type: "text",
        items: [{ title: "When automated sources reach their limits", text: "For layered ownership structures or records held offline, request analyst-led research. Our investigators pick up from Claire's findings rather than starting again." }],
      },
      {
        type: "steps",
        title: "How a corporate investigation runs",
        steps: [
          { icon: "user", title: "Agree the question", text: "What decision depends on the answer, and by when." },
          { icon: "search", title: "Collect the records", text: "Registries, filings, courts and media." },
          { icon: "link", title: "Connect them", text: "Shared directors, addresses and owners." },
          { icon: "check", title: "Test the picture", text: "What confirms it, what contradicts it, what is missing." },
          { icon: "doc", title: "Report", text: "Findings, sources and limits in writing." },
        ],
      },
      {
        type: "text",
        items: [
          { title: "When companies ask for one", text: "Before an acquisition or a joint venture. When a supplier cannot explain who owns it. When a dispute depends on assets or connections that the other side has not disclosed. When an automated check returns conflicting facts." },
          { title: "What investigators look for", text: "Directors who appear in several dissolved companies. Addresses shared by unrelated businesses. Shareholders who changed just before a contract. Accounts that do not match the size of the deals. Each can have an innocent explanation, so each is checked before it is reported." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What is a corporate investigation?", a: "A structured search for facts about a company, its owners, its directors and its history, using lawful public and commercial sources, that ends in a written report." },
          { q: "Is the subject told about it?", a: "Research in public records does not normally involve contacting the subject. We agree the scope and the legal basis with you before work starts." },
          { q: "What does it cost?", a: "Investigations are scoped per engagement, depending on the countries, the records and the depth you need." },
        ],
      },
    ],
    related: ["/solutions/ownership-intelligence", "/service-levels", "/resources/case-scenarios"],
  },
  {
    path: "/solutions/ownership-intelligence",
    menu: "Ownership intelligence",
    title: "Beneficial Ownership & UBO Checks | Clarytas",
    description: "Trace beneficial owners through holding companies, nominees and indirect shareholders, with a source for every link. Try the interactive example.",
    eyebrow: "Ownership intelligence",
    h1: "Beneficial ownership: see who really controls a company.",
    lead: "The name on the contract is rarely the whole story. In this example, one holding company separates a supplier from the person who controls it. Select a node to inspect the evidence.",
    cta: { label: "Discuss an ownership case", href: ask("investigation") },
    close: { title: "Who really owns", bold: "your next counterparty?", text: "Give us the company name and we will show you how the chain is traced." },
    sections: [
      { type: "widget", name: "ownership" },
      {
        type: "lists",
        items: [
          { title: "What we trace", points: ["Direct and indirect shareholders", "Holding companies and intermediate entities", "Nominees, trusts and shared officers", "Beneficial owners, where registers allow"] },
          { title: "What you get", points: ["An ownership map with a source for every link", "Potential name matches flagged, not assumed", "Gaps and unavailable registers stated in writing"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Why the register is only the start", text: "Beneficial ownership registers hold what companies declare. Entries can be late, incomplete or missing, and since a 2022 ruling of the EU Court of Justice several countries have limited public access. A sound review compares the declared owner with shareholders, directors, filings and media." },
          { title: "How control hides", text: "Through a chain of holding companies in several countries. Through nominees who hold shares for someone else. Through agreements that give control without shares. Through relatives who each hold just under the reporting threshold." },
          { title: "What to do when the trail stops", text: "Say so. Record which register was consulted, what was missing and what was asked of the counterparty. An honest gap is more useful to a reviewer than a confident guess." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What is an ultimate beneficial owner (UBO)?", a: "The natural person who ultimately owns or controls a company, directly or through other companies. EU rules generally use a threshold of 25 percent, together with control by other means." },
          { q: "Are UBO registers public?", a: "It depends on the country. Some remain open, and others now ask for a legitimate interest." },
          { q: "What if no beneficial owner can be identified?", a: "AML rules generally allow the senior managing official to be recorded as a last resort, after all other means have been exhausted and the steps documented." },
        ],
      },
    ],
    related: ["/solutions/supply-chain-due-diligence", "/solutions/corporate-investigations", "/glossary/ubo", "/global-research"],
  },
  {
    path: "/solutions/monitoring",
    menu: "Re-screening & monitoring",
    title: "Ongoing Monitoring & Re-screening Software | Clarytas",
    description: "Know when an approved customer or supplier changes: new sanctions, owners, directors, lawsuits or media. Ongoing monitoring set to your review cycle.",
    eyebrow: "Monitoring and re-screening",
    h1: "Ongoing monitoring: due diligence after the first report.",
    lead: "The company you approved last year may have a new owner, a new lawsuit or a new sanctions listing today. Clarytas re-checks your relationships and shows only what changed.",
    cta: { label: "Discuss monitoring", href: ask("demo") },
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
    close: { title: "Start with", bold: "the relationships you already have.", text: "Bring a list and see what has changed since you approved it." },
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
      {
        type: "table",
        title: "What to watch, and why",
        head: ["Change", "Why it matters"],
        rows: [
          ["New sanctions listing", "Dealings may have to stop at once, including with companies the listed person owns."],
          ["New director or shareholder", "The person you approved may no longer be the person in control."],
          ["New litigation or insolvency", "Can affect the ability to deliver or to pay."],
          ["New adverse media", "Often the first public sign of a problem."],
          ["Country added to a high-risk list", "Existing customers may now need enhanced due diligence."],
        ],
      },
      {
        type: "text",
        items: [
          { title: "Set the rhythm by risk", text: "A common approach is to review high-risk relationships every year, medium-risk ones less often and low-risk ones at longer intervals, with list changes checked continuously. Your own policy and regulator decide the exact cycle." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What is ongoing monitoring?", a: "Keeping customer and partner information current and re-checking it when something changes, instead of only at onboarding." },
          { q: "Is it a legal requirement?", a: "For firms covered by anti-money laundering law, ongoing monitoring of the business relationship is part of customer due diligence." },
          { q: "Can I monitor a whole supplier list?", a: "Yes. You can upload a list, screen it in bulk and keep the subjects under monitoring." },
        ],
      },
    ],
    related: ["/solutions/supply-chain-due-diligence", "/industries/banks", "/industries/corporates", "/glossary/ongoing-monitoring"],
  },

  {
    path: "/solutions/supply-chain-due-diligence",
    menu: "Supply chain due diligence",
    title: "Supply Chain Due Diligence & Supplier Screening | Clarytas",
    description: "Know who is behind your suppliers. Screen a whole supplier list for sanctions, ownership, corruption, litigation and forced labor reporting in one batch.",
    eyebrow: "Supply chain",
    h1: "Supply chain due diligence: know who is behind your suppliers.",
    lead: "One supplier with the wrong owner can stop a shipment, a contract or an audit. Screen your whole list in one batch, investigate the few that need it and keep watching the ones you approve.",
    cta: { label: "Discuss your supplier list", href: ask("supply-chain") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    panel: {
      title: "Supplier list · first screening (fictional)",
      rows: [
        ["Suppliers screened", "240"],
        ["No findings", "221"],
        ["To review", "16"],
        ["To investigate", "3"],
        ["Typical reason", "Owner, not supplier, on a list"],
      ],
      tone: ["", "ok", "warn", "risk", "info"],
      note: "Every supplier keeps a record of what was searched.",
    },
    close: { title: "See Clarytas on", bold: "your own suppliers.", text: "Bring a sample of your list and see which ones deserve a closer look." },
    sections: [
      {
        type: "steps",
        title: "From a supplier list to a decision",
        steps: [
          { icon: "doc", title: "Upload the list", text: "Names, countries and registry numbers, from a spreadsheet or through the API." },
          { icon: "search", title: "Screen everyone", text: "The same checks for every supplier, ranked by risk." },
          { icon: "link", title: "Look behind the name", text: "Owners, directors and related companies." },
          { icon: "user", title: "Investigate the few", text: "Analyst review or a full investigation where findings call for it." },
          { icon: "bell", title: "Keep watching", text: "Alerts when lists, courts, directors or news change." },
        ],
      },
      {
        type: "table",
        title: "What we check on each supplier",
        head: ["Risk", "What Clarytas looks at", "Why it matters"],
        rows: [
          ["Sanctions", "The supplier, its directors and its owners, against OFAC, EU, UK and UN lists.", "A supplier that is not listed can still be off limits because of who owns it."],
          ["Ownership", "Shareholders, holding companies and beneficial owners, where registers allow.", "It shows who profits from the contract, and whether two suppliers share an owner."],
          ["Bribery and corruption", "Political exposure, links to officials, enforcement actions and media reports.", "Companies can be liable for bribes paid by agents and intermediaries."],
          ["Labor and human rights", "Media reports, court cases and enforcement on forced labor, child labor and working conditions, in local languages.", "These issues are often reported locally long before they reach an English-language source."],
          ["Environment", "Reported pollution, permit disputes, fines and litigation.", "It can stop a site, a shipment or a contract."],
          ["Reliability", "Insolvency, lawsuits, dissolved companies and changes of control.", "Early signs that a supplier may not be able to deliver."],
        ],
      },
      {
        type: "lists",
        items: [
          { title: "When to check", points: ["Before a new supplier is approved", "Before a contract is renewed or extended", "When you enter a new country", "When an owner or a director changes", "When a customer or auditor asks for evidence"] },
          { title: "Who can be checked", points: ["Direct suppliers and manufacturers", "Sub-suppliers you have identified", "Distributors, agents and resellers", "Logistics and customs intermediaries", "The people who own and run them"] },
          { title: "What you can show afterwards", points: ["The sources and languages searched", "Each finding with its source", "Who reviewed it and what was decided", "What could not be verified"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Not every supplier needs the same depth", text: "A local office supplier and a sole manufacturer in a new market are different risks. Screen everyone at the same basic level, then go deeper by country, sector, value and what the first screening found." },
          { title: "An example", text: "A parts manufacturer passes a name check. Its registry file shows a new majority shareholder, a holding company set up two months ago. The owner behind it also controls a company named in a labor dispute reported only in the local press. The supplier is not rejected. It is asked to explain, before the contract is signed." },
        ],
      },
      {
        type: "table",
        title: "The rules behind supplier checks",
        head: ["Rule", "What it asks", "Who it affects"],
        rows: [
          ["US Uyghur Forced Labor Prevention Act", "Goods made wholly or partly in Xinjiang, or by a listed entity, are presumed to involve forced labor and barred from entry unless the importer proves otherwise.", "Importers into the United States."],
          ["US FCPA and UK Bribery Act 2010", "Control over the agents and partners who act for you. In the UK, adequate procedures are a defense.", "Companies that use intermediaries abroad."],
          ["US, EU and UK sanctions", "No dealings with listed parties. Under the OFAC 50 Percent Rule, this extends to companies they own 50 percent or more.", "Any company with international suppliers."],
          ["EU Corporate Sustainability Due Diligence Directive", "Human rights and environmental due diligence across the chain of activities, applying from 26 July 2029.", "EU companies with more than 5,000 employees and over €1.5 billion turnover, and non-EU companies with over €1.5 billion turnover in the EU."],
          ["Germany's Supply Chain Act", "Risk management, risk analysis, preventive measures and a complaints procedure. Changes to the law are being discussed.", "Companies with at least 1,000 employees in Germany."],
          ["EU Forced Labour Regulation", "Products made with forced labor may not be sold in or exported from the EU, from 14 December 2027.", "Businesses of all sizes that sell in the EU."],
        ],
      },
      {
        type: "text",
        items: [
          { title: "Smaller suppliers are affected too", text: "Most companies are below the thresholds of these laws. They still receive the questions, because large customers pass their obligations down through contracts and questionnaires. A documented check of your own suppliers is a faster answer than a new questionnaire each time." },
          { title: "What this does not replace", text: "Clarytas checks the companies and people in your supply chain. It does not trace materials or products through production, and it does not replace a site audit. It tells you where an audit or a closer question is worth the effort." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "What is supply chain due diligence?", a: "Checking the companies and people that supply your business for legal, financial, human rights, environmental and reputational risk, before you work with them and for as long as you do." },
          { q: "Can Clarytas screen our whole supplier list?", a: "Yes. Upload the list or send it through the API. Every supplier is screened in one batch and the results are ranked by risk." },
          { q: "Do you check suppliers beyond the first tier?", a: "Yes, for the companies you can name. Sub-suppliers you identify go through the same checks. Clarytas does not discover an unknown production chain automatically; that takes information from your direct suppliers." },
          { q: "Is this the same as third-party risk management?", a: "It is one part of it. Third-party risk management covers every outside party and also topics such as information security. Supply chain due diligence looks at the suppliers and intermediaries behind your products and services, and at who owns and runs them." },
          { q: "What do you need to start?", a: "Company name and country for each supplier. A registry number, an address or a website makes the match more certain." },
          { q: "Does screening make us compliant with supply chain laws?", a: "Not by itself. It gives you the risk information and the record behind your decisions. Policies, contracts, complaints procedures and corrective action remain with your company." },
        ],
      },
    ],
    related: ["/industries/corporates", "/solutions/ownership-intelligence", "/solutions/monitoring", "/glossary/third-party-due-diligence"],
  },

  // ---------------- Resources ----------------
  {
    path: "/resources/methodology",
    menu: "Research methodology",
    title: "Due Diligence Research Methodology | Clarytas",
    description: "Source hierarchy, identity resolution, search documentation and human review: the principles behind Claire's design and our analysts' work.",
    eyebrow: "Methodology",
    h1: "How we decide what a finding means.",
    lead: "The same principles guide Claire's design and our analysts' work, so reports read consistently whoever produced them.",
    cta: { label: "Request a redacted report", href: ask("report") },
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
    title: "Free AI Due Diligence Toolkit: Prompts & Checklist | Clarytas",
    description: "Five annotated EDD prompts, a comparison of AI tool types, a 20-point verification checklist and a gap analysis framework. Free, no form.",
    eyebrow: "Toolkit",
    h1: "The AI Due Diligence Toolkit.",
    lead: "Prompts, a checklist and a gap analysis for reviewing AI-assisted research. It works with any tool, and it is free to use without leaving your details.",
    cta: { label: "Download as PDF", href: "/downloads/clarytas-ai-due-diligence-toolkit.pdf" },
    sections: [], // the page itself is components/Toolkit.tsx
    related: ["/resources/methodology", "/platform/reports", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/resources/faq",
    menu: "FAQs",
    title: "Clarytas FAQ: Sources, Pricing, Reports, Data",
    description: "What Clarytas and Claire are, which sources and languages it covers, how pricing works, report formats, data handling, human-led research and training.",
    eyebrow: "FAQ",
    h1: "Frequently asked questions.",
    lead: "What to know before evaluating Clarytas.",
    cta: { label: "Ask the team", href: contact },
    sections: [
      {
        type: "faq",
        title: "Questions",
        items: [
          { q: "What is Claire?", a: "Claire is the AI agent inside the Clarytas due diligence platform. It searches integrated databases and open sources, organises the findings and drafts a cited report. Clarytas is the platform and the team; Claire is the AI that does the research." },
          { q: "Does Claire replace analysts?", a: "No. Claire handles searching, reading and drafting. Analysts confirm identity, judge materiality and sign off on the final assessment." },
          { q: "What sources are available?", a: "Corporate records, sanctions and PEP datasets, US federal litigation and securities filings, beneficial ownership registers where access is permitted, and multilingual open-source research." },
          { q: "Which languages does Clarytas search?", a: "Open-source research covers local-language media and common transliterations of names. For analyst-led work, our collaborators cover more than 50 languages." },
          { q: "Is every jurisdiction covered equally?", a: "No. Source access, languages and record depth vary by country. Every report records what was searched, and we can scope analyst-led research where automated sources stop." },
          { q: "How is pricing structured?", a: "Searching and reviewing results is free; credits are used when you generate a report. Ask the team to confirm current terms and volume options." },
          { q: "Can we evaluate Clarytas first?", a: "Yes. We agree a defined evaluation or paid pilot with real subjects, a manual baseline and clear success criteria." },
          { q: "Do you cover supply chain due diligence?", a: "Yes. You can upload a supplier list, screen every company and its owners in one batch, investigate the higher-risk ones and keep the rest under monitoring. See Supply chain due diligence under Solutions." },
          { q: "Can I use my own report template?", a: "Yes. Consultancies and in-house teams can use their own structure, headings and risk scale. We configure templates during onboarding." },
          { q: "Can I see a sample report?", a: "Yes, on request. Tell us your industry and we will send a redacted report." },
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
    title: "Due Diligence Examples: How Teams Use Clarytas",
    description: "Seven due diligence examples: API onboarding, bank AML screening, founder checks, supplier onboarding and more, with what Claire did and what people decided.",
    eyebrow: "Typical engagements",
    h1: "How teams use Clarytas.",
    lead: "Seven typical engagements, showing where Claire does the groundwork and where people make the call.",
    cta: { label: "Bring your own case to a demo", href: ask("demo") },
    cta2: { label: "Request a redacted report", href: ask("report") },
    sections: [
      {
        type: "cases",
        title: "Typical engagements",
        items: [
          { tag: "API integration · Real estate", title: "Client onboarding for a real estate business", challenge: "A real estate company had to check buyers and sellers before each transaction, without slowing deals down.", help: "We connected its onboarding system to the Clarytas API. Every new client is screened for sanctions, PEP status and adverse media as soon as it is created, and borderline cases go to an analyst.", outcome: "Checks run automatically at onboarding, with a sourced record on file for every client." },
          { tag: "API integration · Banking", title: "AML screening inside a bank's own systems", challenge: "A bank wanted AML screening and re-screening to run inside its existing tools, not in a separate portal.", help: "The bank's systems call the Clarytas API for new customers and for periodic reviews. Results come back as structured data with risk flags and source links, ready for the compliance team.", outcome: "AML checks became part of the bank's normal workflow, with a full audit trail." },
          { tag: "API integration · Corporate", title: "Vendor analysis at scale", challenge: "A corporation needed to assess hundreds of suppliers and keep the assessment current.", help: "Its procurement platform sends each vendor to the Clarytas API. Claire checks ownership, sanctions, litigation and media, and keeps monitoring approved vendors for changes.", outcome: "Procurement sees a risk view for every vendor without leaving its own platform." },
          { tag: "Private equity & VC", title: "Founder diligence before a term sheet", challenge: "A fund needed a view on a founder with prior companies in two countries, within days.", help: "Claire mapped past directorships and media coverage. One dissolved company with related litigation was flagged; an analyst confirmed the match against registry identifiers.", outcome: "The deal team raised the litigation with the founder before signing, with the source records in hand." },
          { tag: "Corporate compliance", title: "Onboarding a supplier in a new market", challenge: "A compliance team had to assess a new distributor whose coverage was almost entirely in local languages.", help: "Claire searched local-language media and transliterated name variants. Ownership records held offline were escalated to analyst-led retrieval.", outcome: "The supplier was onboarded with a documented ownership picture and a stated research limitation for one historical record." },
          { tag: "Law firms", title: "Client acceptance with a PEP hit", challenge: "A law firm's screening returned a potential PEP match for a prospective client's director.", help: "Claire compared dates of birth and career history, showing the match was a different person with the same name.", outcome: "The firm cleared the director and kept the documented basis on file." },
          { tag: "Risk consultancies", title: "A seasonal spike in report volume", challenge: "A due diligence firm faced more EDD requests than its analysts could take on in one quarter.", help: "Claire produced first-pass research and drafts in the firm's house template; analysts reviewed and validated every material finding.", outcome: "The firm kept its methodology and quality checks while handling the higher volume." },
        ],
      },
    ],
    related: ["/solutions/supply-chain-due-diligence", "/industries/private-equity", "/industries/corporates", "/industries/law-firms", "/industries/risk-consultancies"],
  },

  // ---------------- Company ----------------
  {
    path: "/global-research",
    menu: "Global research",
    title: "Global Due Diligence Research in 50+ Languages | Clarytas",
    description: "Clarytas is based in the United States and works with a large international network of collaborators who research in more than 50 languages.",
    eyebrow: "Global research",
    h1: "International diligence. Local context.",
    lead: "Clarytas is based in the United States. Our AI searches worldwide, and a large network of collaborators brings local knowledge in more than 50 languages.",
    cta: { label: "Discuss a case", href: ask("investigation") },
    cta2: { label: "See data coverage", href: "/platform/data-coverage/" },
    panel: {
      title: "Research network",
      rows: [
        ["Based in", "United States"],
        ["Languages", "More than 50"],
        ["Reach", "International"],
        ["Local research", "Collaborators who know the sources"],
      ],
      note: "Source availability varies by country and record type.",
    },
    sections: [
      {
        type: "steps",
        title: "How a cross-border case runs",
        steps: [
          { icon: "search", title: "Search worldwide", text: "Claire queries integrated sources and media." },
          { icon: "user", title: "Bring in the language", text: "A collaborator who reads the sources joins the case." },
          { icon: "check", title: "Check identity", text: "Names, dates and records compared across scripts." },
          { icon: "doc", title: "One report in English", text: "Findings, sources and limits in one file." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "Where local context matters", points: ["Suppliers and partners in new markets", "Ownership that crosses several countries", "Subjects whose history was reported in another language", "Records that exist only offline or in archives"] },
          { title: "Where language skills help", points: ["Reading registry extracts and court records in the original", "Recognising one name across different alphabets", "Telling an allegation from an outcome in local reporting", "Knowing which local sources carry weight"] },
        ],
      },
      {
        type: "text",
        items: [
          { title: "Coverage tailored to the question", text: "Access to registries, courts and historical records differs by country. Tell us your jurisdictions and we will set out what Claire covers and what needs manual research." },
          { title: "Why not machine translation alone?", text: "Translation tools are good at giving the sense of a text. They are weaker on names, legal terms and tone, which is where the meaning of a finding is often decided. For material findings, a person who reads the language checks the original." },
        ],
      },
      {
        type: "faq",
        title: "Common questions",
        items: [
          { q: "Where is Clarytas based?", a: "In the United States. We work with clients and collaborators internationally." },
          { q: "Which languages can you research in?", a: "Our collaborators cover more than 50 languages. Tell us which ones your case needs and we will confirm availability." },
          { q: "Can you work in a country with few public records?", a: "Often, yes, with analyst-led research. We say before starting what is likely to be available, and the report states what could not be confirmed." },
        ],
      },
    ],
    related: ["/solutions/corporate-investigations", "/platform/data-coverage", "/service-levels", "/resources/what-ai-cannot-see"],
  },
  {
    path: "/academy",
    menu: "Academy & training",
    title: "Clarytas Academy: OSINT, Compliance & Maltego Training",
    description: "Practical OSINT and compliance training from people who do the work: a free mini-course, live webinars, certification, in-house team training and Maltego training.",
    eyebrow: "Academy & training",
    h1: "Learn to think like an investigator.",
    lead: "Practical open-source intelligence and compliance training, taught by people who do the work.",
    cta: { label: "Ask about training", href: ask("training") },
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
      { href: "/platform", label: "Platform overview", note: "One workspace for research and reports" },
      { href: "/platform/how-it-works", label: "How it works", note: "From a name to a reviewed report" },
      { href: "/platform/data-coverage", label: "Data & coverage", note: "Where findings come from" },
      { href: "/platform/reports", label: "Reports", note: "What a report contains" },
      { href: "/integrations", label: "Integrations & MCP", note: "Use Clarytas from your tools" },
      { href: "/platform/security", label: "Security", note: "Procurement and vendor review" },
      { href: "/pricing", label: "Plans & pricing", note: "Search freely, pay per report" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    groups: [
      { href: "/solutions", label: "All solutions", note: "Find the right check" },
      { href: "/solutions/enhanced-due-diligence", label: "Enhanced due diligence", note: "Beyond the screening hit" },
      { href: "/solutions/sanctions-pep-screening", label: "Sanctions & PEP screening", note: "Results you can explain" },
      { href: "/solutions/adverse-media", label: "Adverse media", note: "In the subject's languages" },
      { href: "/solutions/corporate-investigations", label: "Corporate investigations", note: "The company behind the name" },
      { href: "/solutions/ownership-intelligence", label: "Ownership intelligence", note: "Who really controls it" },
      { href: "/solutions/supply-chain-due-diligence", label: "Supply chain due diligence", note: "Who is behind your suppliers" },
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
      { href: "/resources/case-scenarios", label: "Typical engagements", note: "How teams use Clarytas" },
      { href: "/resources/methodology", label: "Research methodology", note: "How we weigh a finding" },
      { href: "/resources/toolkit", label: "AI diligence toolkit", note: "Prompts, checklist, gap analysis" },
      { href: "/glossary", label: "Glossary", note: "Due diligence terms explained" },
      { href: "/resources/faq", label: "FAQs", note: "Before you evaluate Clarytas" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    groups: [
      { href: "/about", label: "About Clarytas", note: "Built by investigators" },
      { href: "/global-research", label: "Global research", note: "More than 50 languages" },
      { href: "/academy", label: "Academy & training", note: "OSINT, compliance, Maltego" },
      { href: "/partners", label: "Partners", note: "Who we work with" },
      { href: "/contact", label: "Contact", note: "Talk to the team" },
    ],
  },
];
