// "Ask Clarytas" assistant: preset answers, no AI and no server.
// To add a question: add an entry to QA. `keys` are words that trigger the answer when someone types a question.

export type QAItem = { q: string; a: string; link: string; href: string; keys: string[] };

export const QA: QAItem[] = [
  {
    q: "What does Clarytas do?",
    a: "Clarytas runs due diligence on companies and people. Our AI queries sanctions, PEP, adverse media, litigation, corporate and regulatory sources directly, and certified analysts verify what matters before it reaches you.",
    link: "See the platform",
    href: "/platform",
    keys: ["clarytas do", "what is clarytas", "platform", "about", "module"],
  },
  {
    q: "Which industries do you work with?",
    a: "Banks and financial institutions, private equity and VC, law firms, corporates, risk consultancies, fintech and payments, crypto firms and family offices.",
    link: "Browse industries",
    href: "/industries",
    keys: ["industr", "sector", "bank", "law", "fintech", "crypto"],
  },
  {
    q: "What are L1, L2 and L3?",
    a: "L1 is fully automated AI screening. L2 adds a certified analyst who checks the findings line by line. L3 is a full investigation led by a senior investigator, with registry, court and source-language research.",
    link: "Compare service levels",
    href: "/service-levels",
    keys: ["l1", "l2", "l3", "level", "analyst", "price", "pricing"],
  },
  {
    q: "Can I use Clarytas from my own AI assistant?",
    a: "Yes. Clarytas MCP connects the platform to any MCP-compatible AI assistant, so your team can run screenings from the tools they already use.",
    link: "See integrations",
    href: "/integrations",
    keys: ["mcp", "assistant", "integrat", "api", "chatgpt", "claude"],
  },
  {
    q: "How do I become a partner?",
    a: "We work with referral partners, resellers, technology partners and training partners. Tell us about your firm and we will propose the right programme.",
    link: "Partner programmes",
    href: "/partners",
    keys: ["partner", "resell", "refer"],
  },
  {
    q: "Can I talk to a person?",
    a: "Of course. Leave your details in the contact form and our team will get back to you.",
    link: "Open the contact form",
    href: "/contact",
    keys: ["person", "human", "call", "demo", "contact", "talk"],
  },
];

export const FALLBACK = {
  a: "Good question. A specialist will answer it personally. Leave your details and we will get back to you.",
  link: "Open the contact form",
  href: "/contact",
};

export const HELLO = "Hi, I can answer common questions about Clarytas. Pick one below or type your own.";
