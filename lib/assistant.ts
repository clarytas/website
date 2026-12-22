// "Ask Clarytas" assistant: preset answers, no AI and no server.
// To add a question: add an entry to QA. `keys` are words or phrases that trigger the answer when someone types a question.
// Keys match from the start of a word ("sanction" also matches "sanctions"). Longer keys weigh more, so prefer specific phrases.
// The first STARTERS entries are offered as buttons when the assistant opens.

export type QAItem = { q: string; a: string; link: string; href: string; keys: string[] };

export const STARTERS = 6;

export const QA: QAItem[] = [
  {
    q: "What does Clarytas do?",
    a: "Clarytas runs due diligence on companies and people. Our AI, Claire, checks sanctions, PEP, adverse media, litigation, corporate and regulatory sources and drafts a cited report. From service level L2, certified analysts verify the findings.",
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
    a: "Searching and reviewing results costs nothing. Credits are used when you generate a report. Analyst reviews and full investigations are scoped separately, and the team can quote for your volume.",
    link: "See plans and pricing",
    href: "/pricing/",
    keys: ["price", "pricing", "cost", "how much", "fee", "credit", "subscription", "plans", "expensive", "quote", "pay"],
  },
  {
    q: "What are L1, L2 and L3?",
    a: "L1 is automated AI screening. L2 adds a certified analyst who checks the findings. L3 is a full investigation led by a senior investigator, with registry, court and source-language research.",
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
    a: "You can agree an evaluation or a paid pilot with us, using real subjects and clear success criteria. Searching and reviewing results costs nothing; credits are used when you generate a report.",
    link: "Discuss an evaluation",
    href: "/contact/?topic=demo",
    keys: ["trial", "pilot", "free", "test it", "try it", "try clarytas", "evaluate", "evaluation"],
  },
  {
    q: "How is my data protected?",
    a: "Data is encrypted in transit and at rest, with role-based access and single sign-on support. Hosting details, data processing terms and retention options are in the security documentation, which you can request.",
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
    a: "Yes. There is an API for onboarding, AML and procurement systems, and Clarytas MCP connects the platform to MCP-compatible AI assistants. You can also upload a list and screen it in bulk.",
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
    a: "Yes. Upload your supplier list and Clarytas screens every company and its owners for sanctions, corruption, litigation and labor or environmental reporting, ranked by risk. The few that need it can go to an analyst, and the rest stay under monitoring.",
    link: "See supply chain due diligence",
    href: "/solutions/supply-chain-due-diligence/",
    keys: ["supply chain", "supply-chain", "supplier", "vendor", "procurement", "third party", "third-party", "distributor", "subcontractor", "forced labor", "forced labour", "uflpa", "csddd", "human rights", "esg", "lksg"],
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
    a: "Clarytas is based in the United States and works with collaborators internationally, in more than 50 languages.",
    link: "About Clarytas",
    href: "/about/",
    keys: ["based", "located", "location", "office", "headquarter", "where are you", "your address"],
  },
  {
    q: "What is Claire?",
    a: "Claire is the AI inside the Clarytas platform. It plans the research, reads the sources and drafts the report. People confirm identity, judge what matters and sign off.",
    link: "See how it works",
    href: "/platform/how-it-works/",
    keys: ["claire", "replace analyst", "hallucinat", "accurate", "accuracy", "which ai"],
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
    a: "We work with referral partners, resellers, technology partners and training partners. Tell us about your firm and we will propose the right programme.",
    link: "Partner programmes",
    href: "/partners/",
    keys: ["partner", "resell", "referral", "affiliate"],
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
