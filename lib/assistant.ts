// "Ask Clarytas" assistant: preset answers, no AI and no server.
// To add a question: add an entry to QA. `keys` are words or phrases that trigger the answer when someone types a question.
// Keys match from the start of a word ("sanction" also matches "sanctions"). Longer keys weigh more, so prefer specific phrases.
// The first STARTERS entries are offered as buttons when the assistant opens.

export type QAItem = { q: string; a: string; link: string; href: string; keys: string[] };

export const STARTERS = 6;

export const QA: QAItem[] = [
  {
    q: "What does Clarytas do?",
    a: "Clarytas runs due diligence on companies and people. Our AI, Claire, checks sanctions, PEP, adverse media, litigation, corporate and regulatory sources and drafts a cited report. You can add a certified analyst who checks the findings.",
    link: "See the platform",
    href: "/platform/",
    keys: ["clarytas do", "what is clarytas", "platform", "about clarytas", "module", "how does it work", "how it works", "what do you do"],
  },
  {
    q: "Can I see a sample report?",
    a: "Yes, on request. Tell us your industry in the contact form and we will send you a redacted report.",
    link: "Request a redacted report",
    href: "/contact/?topic=report",
    keys: ["sample", "example report", "report example", "report look", "see a report", "demo report", "example"],
  },
  {
    q: "How much does it cost?",
    a: "Searches are free. Reports, OSINT lookups and scheduled monitoring checks use credits. Analyst reviews and full investigations are scoped separately, and the team can quote for your volume.",
    link: "See plans and pricing",
    href: "/pricing/",
    keys: ["price", "pricing", "cost", "how much", "fee", "credit", "subscription", "plans", "expensive", "quote", "pay"],
  },
  {
    q: "What are L1, L2 and L3?",
    a: "They are the three service levels. L1, AI Screening, is automated. L2, Analyst Review, adds a certified analyst who checks the findings. L3, Full Investigation, is led by a senior investigator, with registry, court and source-language research.",
    link: "Compare service levels",
    href: "/service-levels/",
    keys: ["l1", "l2", "l3", "level", "analyst", "how long", "turnaround", "how fast", "human", "verified"],
  },
  {
    q: "Which countries do you cover?",
    a: "Clarytas searches international sources, and our collaborators research in more than 50 languages. Access and record depth vary by country, and every report says what was searched.",
    link: "See data coverage",
    href: "/platform/data-coverage/",
    keys: ["country", "countries", "cover", "coverage", "jurisdiction", "region", "worldwide", "global", "international", "source", "registry", "registries", "asia", "africa", "europe", "latin america", "middle east"],
  },
  {
    q: "Can I talk to a person?",
    a: "Of course. Leave your details in the contact form or write to office@clarytas.com, and our team will reply by email.",
    link: "Open the contact form",
    href: "/contact/",
    keys: ["talk to", "speak", "a person", "someone", "call me", "phone", "contact", "email", "book a demo", "request a demo", "a demo", "meeting"],
  },
  {
    q: "Is there a free trial?",
    a: "You can agree an evaluation or a paid pilot with us, using real subjects and clear success criteria. Searches are free. Reports, OSINT lookups and scheduled monitoring checks use credits.",
    link: "Discuss an evaluation",
    href: "/contact/?topic=demo",
    keys: ["trial", "pilot", "free", "test it", "try it", "try clarytas", "evaluate", "evaluation"],
  },
  {
    q: "How is my data protected?",
    a: "Data is encrypted in transit, with role-based access. Hosting details, data processing terms and retention options are in the security documentation, which you can request.",
    link: "Request security documentation",
    href: "/platform/security/",
    keys: ["security", "secure", "data safe", "my data", "our data", "data protect", "protected", "privacy", "gdpr", "encrypt", "hosting", "hosted", "stored", "sso", "retention", "confidential"],
  },
  {
    q: "Which languages do you search?",
    a: "Our collaborators work in more than 50 languages, and searches cover local-language media and common transliterations of names. Tell us which languages your case needs.",
    link: "See global research",
    href: "/global-research/",
    keys: ["language", "translat", "spanish", "arabic", "chinese", "alphabet", "transliterat"],
  },
  {
    q: "Which formats do reports come in?",
    a: "PDF and Word, so your analysts can edit the draft before delivery. You can also use your own structure, headings and risk scale.",
    link: "See what a report contains",
    href: "/platform/reports/",
    keys: ["format", "pdf", "word document", "in word", "export", "template", "own report", "branding", "white label"],
  },
  {
    q: "Can I connect Clarytas to our systems?",
    a: "Yes. Clarytas MCP connects the platform to MCP-compatible AI assistants and to your own software. It is available on paid plans, once we enable API access for your account. You can also upload a list of companies and screen it in bulk.",
    link: "See integrations",
    href: "/integrations/",
    keys: ["mcp", "integrat", "api", "connect", "chatgpt", "claude", "own ai", "bulk", "upload", "batch", "crm"],
  },
  {
    q: "Do you screen for sanctions and PEPs?",
    a: "Yes. Clarytas checks the OFAC, EU, UK and UN lists, politically exposed persons and their close associates, and shows why each match was confirmed or ruled out.",
    link: "See sanctions and PEP screening",
    href: "/solutions/sanctions-pep-screening/",
    keys: ["sanction", "pep", "politically exposed", "ofac", "watchlist", "false positive"],
  },
  {
    q: "Can you check our suppliers?",
    a: "Yes. Upload your list and Clarytas screens every supplier in one batch, ranked by risk. An analyst can look closer at the few that need it.",
    link: "See supply chain due diligence",
    href: "/solutions/supply-chain-due-diligence/",
    keys: ["supply chain", "supply-chain", "supplier", "vendor", "procurement", "third party", "third-party", "distributor", "subcontractor"],
  },
  {
    q: "Do you offer ongoing monitoring?",
    a: "Yes. Subjects can be kept under monitoring, with alerts when lists, courts, directors or news change.",
    link: "See monitoring",
    href: "/solutions/monitoring/",
    keys: ["monitor", "alert", "re-screen", "rescreen", "ongoing"],
  },
  {
    q: "Which industries do you work with?",
    a: "Banks and financial institutions, private equity and VC, law firms, corporates, risk consultancies, fintech and payments, crypto firms and family offices.",
    link: "Browse industries",
    href: "/industries/",
    keys: ["industr", "sector", "bank", "law firm", "lawyer", "fintech", "crypto", "private equity", "family office", "consultanc"],
  },
  {
    q: "Where is Clarytas based?",
    a: "Clarytas is US-registered (Delaware) and works with collaborators internationally, in more than 50 languages.",
    link: "About Clarytas",
    href: "/about/",
    keys: ["based", "located", "location", "office", "headquarter", "where are you", "your address"],
  },
  {
    q: "What is Claire?",
    a: "Claire is the AI inside the Clarytas platform. It plans the research, reads the sources and drafts the report. People confirm identity, judge what matters and sign off.",
    link: "See how it works",
    href: "/platform/how-it-works/",
    keys: ["claire", "replace analyst", "hallucinat", "accurate", "accuracy", "which ai", "agentic", "ai agent", "autonomous"],
  },
  {
    q: "Do you offer training?",
    a: "Yes. Clarytas Academy offers OSINT and compliance training, including training on the Maltego platform.",
    link: "See the Academy",
    href: "/academy/",
    keys: ["training", "course", "academy", "osint", "maltego", "learn"],
  },
  {
    q: "How do I become a partner?",
    a: "You can refer clients and earn a share of the revenue, resell our reports under your own brand at partner pricing, integrate Clarytas in your software, or train with us. The partner form takes a minute.",
    link: "Become a partner",
    href: "/partners/#apply",
    keys: ["partner", "resell", "referral", "refer ", "affiliate", "commission", "revenue share", "white-label"],
  },
];

export const FALLBACK = {
  a: "I don't have a ready answer for that. Leave your question in the contact form, or write to office@clarytas.com, and the team will reply by email.",
  link: "Open the contact form",
  href: "/contact/?topic=other",
};

export const HELLO = "Hi, I can answer common questions about Clarytas. Pick one below or type your own.";

const clean = (t: string) => ` ${t.toLowerCase().replace(/[^a-z0-9-]+/g, " ").trim()} `;

// Index in QA of the best answer to a typed question, or -1 when nothing fits.
export function findAnswer(question: string): number {
  const text = clean(question);
  let best = -1;
  let top = 0;
  QA.forEach((item, i) => {
    if (clean(item.q) === text) {
      best = i;
      top = Infinity;
      return;
    }
    const score = item.keys.reduce((sum, k) => (text.includes(` ${k}`) ? sum + k.length : sum), 0);
    if (score > top) {
      top = score;
      best = i;
    }
  });
  return best;
}
