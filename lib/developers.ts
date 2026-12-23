// The Developers pages: Documentation, API access and Integration guide. Edit the text here.
// They are published only when the site is built with NEXT_PUBLIC_DEVELOPERS=1 (see README.md).
// Text between `backticks` is shown as code.
import type { Info } from "./info";

export const DEVELOPERS_LIVE = process.env.NEXT_PUBLIC_DEVELOPERS === "1";

const cta = { label: "Request access", href: "/contact/?topic=access" };
const close = { title: "Ready to", bold: "connect?", text: "Tell us what you want to connect and we will reply about access." };

const SEARCH = `curl https://api.clarytas.com/mcp \\
  -H "Authorization: Bearer $CLARYTAS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Accept: application/json, text/event-stream" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "clarytas_search_sanctions",
      "arguments": {
        "entity": "company",
        "query": "Example Trading Ltd",
        "limit": 5
      }
    }
  }'`;

const RESPONSE = `{
  "jsonrpc": "2.0",
  "id": 3,
  "result": {
    "content": [{ "type": "text", "text": "(the same data as a JSON string)" }],
    "structuredContent": {
      "tool_name": "clarytas_search_sanctions",
      "capability_name": "Sanctions & PEP screening",
      "entity": "company",
      "query": "Example Trading Ltd",
      "selection_bucket": "sanction_watchlist_pep",
      "total_found": 1,
      "returned_count": 1,
      "items": [
        {
          "result_id": "sanction-watchlist-pep:YTFiMmMzZDQ",
          "selection_bucket": "sanction_watchlist_pep",
          "capability_name": "Sanctions & PEP screening",
          "title": "Example Trading Ltd",
          "subtitle": "Company",
          "score": 100,
          "type": "Sanction",
          "start_date": "2024-03-15",
          "end_date": null,
          "status": "active",
          "sources": ["https://sanctions.example/entry/123"],
          "snippet": "Fictional entry for documentation.",
          "preview": {
            "caption": "Example Trading Ltd",
            "type": "Sanction",
            "country": "Exampleland",
            "programme": "EXAMPLE-01"
          }
        }
      ],
      "last_refresh": null
    },
    "isError": false
  }
}`;

const REPORT = `{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "clarytas_generate_markdown_report",
    "arguments": {
      "entity": "company",
      "query": "Example Trading Ltd",
      "selected_results": [
        {
          "selection_bucket": "sanction_watchlist_pep",
          "result_id": "sanction-watchlist-pep:YTFiMmMzZDQ"
        }
      ]
    }
  }
}`;

export const DEV_PAGES: Info[] = [
  {
    path: "/developers",
    menu: "Documentation",
    title: "Developer Documentation: Clarytas MCP | Clarytas",
    description: "Clarytas MCP reference: tools, parameters, a search example, report requests, match scores and error codes for due diligence searches.",
    eyebrow: "Developers",
    h1: "Clarytas in your own tools.",
    lead: "Clarytas connects to your AI assistant or your own software through the Model Context Protocol (MCP). Search the sources, select the results that matter and turn them into a sourced report.",
    cta,
    cta2: { label: "Integration guide", href: "/developers/integration-guide/" },
    close,
    panel: {
      title: "At a glance",
      rows: [
        ["Endpoint", "`https://api.clarytas.com/mcp`"],
        ["Protocol", "MCP, Streamable HTTP"],
        ["Sign-in", "API key or OAuth"],
        ["Results", "Structured data with source links"],
      ],
    },
    sections: [
      {
        type: "table",
        title: "Tools",
        intro: "The main tools are below. Run `clarytas_capabilities` after you connect to see every tool on your account, with its limits and credit cost.",
        head: ["Tool", "Purpose", "Parameters"],
        rows: [
          ["`clarytas_capabilities`", "List tools, limits and credit costs", "None"],
          ["`clarytas_user_context`", "Show the account, subscription and credits", "None"],
          ["`clarytas_search_sanctions`", "Search sanctions, PEP and watchlist records", "`entity`, `query`, `limit`"],
          ["`clarytas_search_corporates`", "Search companies and officers", "`entity`, `query`, `limit`"],
          ["`clarytas_search_ownership_global`", "Search company ownership", "`entity`, `query`, `limit`"],
          ["`clarytas_search_litigations_us`", "Search US federal court records", "`entity`, `query`, `limit`, `subject_details`"],
          ["`clarytas_search_adverse_media`", "Search adverse media", "`entity`, `query`, `limit`"],
          ["`clarytas_search_news`", "Search general news", "`entity`, `query`, `limit`"],
          ["`clarytas_run_osint`", "Look up an email, phone, username, name or crypto address", "`type`, `query`, `limit`"],
          ["`clarytas_generate_markdown_report`", "Generate a report from selected results", "`entity`, `query`, `selected_results`, `subject_details`"],
        ],
        note: "`entity` is `person` or `company`; ownership searches accept `company` only. `limit` is 10 by default and 20 at most, and lower for some tools. `limit` and `subject_details` are optional. More tools cover regulatory filings and further court and ownership records.",
      },
      {
        type: "code",
        title: "Run a search",
        intro: "All example data is fictional.",
        items: [
          { label: "Request", code: SEARCH },
          { label: "Response", note: "The response is a server-sent event. Its `data:` line holds this JSON.", code: RESPONSE, folded: true },
        ],
      },
      {
        type: "table",
        title: "Read the result",
        folded: true,
        intro: "Use `result.structuredContent`. The `content` field repeats the same data as text, for assistants that do not read structured data.",
        head: ["Field", "Meaning"],
        rows: [
          ["`isError`", "`true` when the arguments were rejected before the tool ran"],
          ["`selection_bucket`", "The result group. Send it back when you select a result for a report"],
          ["`total_found`, `returned_count`", "Results found, including linked records, and results included in this response"],
          ["`items[].result_id`", "The result's id. Send it back when you select it for a report"],
          ["`items[].title`, `subtitle`", "Name on the record, and a short qualifier. In a sanctions search it can be a linked person or company"],
          ["`items[].score`", "Name similarity from 0 to 100. See below"],
          ["`items[].type`", "Kind of record, such as Sanction, PEP or Watchlist. On a linked record it describes the matched entry, not the linked name"],
          ["`items[].start_date`, `end_date`", "Dates on the record, when the source gives them"],
          ["`items[].status`", "Status on the record, when the source gives one"],
          ["`items[].sources`", "Links to the source"],
          ["`items[].snippet`", "Short extract"],
          ["`items[].preview`", "Source-specific details. Fields differ between tools. In a sanctions search, `caption` is the matched entry and `type` shows the link, such as `Ownership` or `Family`"],
          ["`last_refresh`", "When cached results were last refreshed, if known"],
        ],
      },
      {
        type: "text",
        items: [
          { title: "What the score means", text: "`score` measures how closely the name on the matched entry matches the name you searched. 100 is the same name. It is not a risk score, and it is not the probability that both are the same person or company. Check date of birth, country and other identifiers before you treat a result as a match. Some tools use their own scale or return no score, so do not compare scores between tools." },
          { title: "Linked records in sanctions results", text: "One matched entry can return several results: its sanctions listings and the people and companies linked to it. They all carry the score of the matched entry, named in `preview.caption`. A linked company can show a score of 100 under a different name, and being linked does not mean that it is sanctioned itself. If `total_found` is higher than `returned_count`, the response does not hold every result." },
          { title: "What an empty list means", text: "An empty result list does not prove that a subject is clear. A source may have been unavailable, so repeat important checks." },
        ],
      },
      {
        type: "code",
        title: "Request a report",
        intro: "Send the results you selected, with the same headers as the search. The request stays open until the report is ready, which can take several minutes, so set a long client timeout.",
        items: [{ label: "Request body", code: REPORT, note: "The report comes back in `result.structuredContent`: the full text in `markdown`, the results used in `evidence_used` and their links in `source_urls`." }],
      },
      {
        type: "table",
        title: "Errors",
        intro: "A failed tool call returns HTTP 200, so check `ok` in the result, then `error.code`.",
        head: ["Code", "Meaning", "Retry"],
        rows: [
          ["`invalid_input`", "A value in the request is not valid", "No, fix the request"],
          ["`unauthorized`", "The key is missing, not valid or revoked", "No"],
          ["`subscription_inactive`", "The subscription is not active", "No"],
          ["`api_access_disabled`", "API access is not enabled for the account, or the account is on a trial", "No, contact Clarytas"],
          ["`plan_restricted`", "The plan does not include this action", "No"],
          ["`quota_exceeded`", "No credits left", "No, add credits first"],
          ["`stale_selection`", "A selected result is no longer available", "No, search again first"],
          ["`rate_limited`", "Too many failed authentication attempts", "Yes, after a minute"],
          ["`provider_unavailable`", "A source did not answer in time", "Yes"],
          ["`internal_error`", "Unexpected error", "Yes, once"],
          ["HTTP `400`", "The message is not valid", "After you fix it"],
          ["HTTP `401`", "The key is missing, not valid or revoked", "No"],
          ["HTTP `429`", "Too many failed sign-in attempts", "After the time in `Retry-After`"],
        ],
        note: "Need help? Write to office@clarytas.com and include the `X-Request-ID` header from the response. Do not send your API key.",
      },
    ],
    related: ["/developers/api-access", "/developers/integration-guide", "/integrations", "/platform/security"],
  },
  {
    path: "/developers/api-access",
    menu: "API access",
    title: "API Access: Keys, Credits and Security | Clarytas",
    description: "How to get access to Clarytas MCP on a paid plan: create an API key in the web app, keep it safe, replace or revoke it, and see what uses credits.",
    eyebrow: "Developers",
    h1: "Get your API key.",
    lead: "You need a Clarytas account on a paid plan, and we enable API access for each user. Contact us to have it enabled, then create your own keys in the Clarytas web app. Trial accounts do not include API access.",
    cta,
    cta2: { label: "Read the documentation", href: "/developers/" },
    close,
    panel: {
      title: "What uses credits",
      rows: [
        ["API searches", "Free on a paid plan"],
        ["OSINT lookup", "1 credit"],
        ["Scheduled monitoring check", "1 credit"],
        ["Report", "Depends on your plan"],
      ],
      tone: ["ok", "info", "info", "info"],
      note: "If a report or an MCP call fails, the credits are returned.",
    },
    sections: [
      {
        type: "steps",
        title: "Create a key",
        steps: [
          { icon: "user", title: "Sign in", text: "Open the Clarytas web app with your account." },
          { icon: "gear", title: "Open API access", text: "You will find it in the account menu." },
          { icon: "check", title: "Confirm your password", text: "Creating a key needs your current password." },
          { icon: "doc", title: "Copy the key", text: "The full key is shown only once." },
        ],
      },
      {
        type: "code",
        title: "Use the key",
        intro: "Send it as a bearer token over HTTPS. Assistants that support OAuth can connect through a sign-in page instead.",
        items: [{ label: "Header", code: "Authorization: Bearer YOUR_API_KEY" }],
      },
      {
        type: "lists",
        items: [
          { title: "Keep it safe", points: ["A key acts as your user account and uses its credits", "Keep it on your server, never in a browser or a shared file", "Give each system its own key; you can have up to 5 active keys", "You get an email whenever a key is created or revoked"] },
          { title: "Replace or revoke it", points: ["Keys do not expire", "To replace one, create a new key, move your system to it, then revoke the old one", "A revoked key stops working immediately", "A lost key cannot be recovered, so create another one", "Revoking a key does not disconnect an assistant; do that under Connected assistants"] },
          { title: "How we protect access", points: ["All traffic to Clarytas uses HTTPS", "Keys you create in the app are stored as SHA-256 hashes", "Passwords are stored as bcrypt hashes", "Cases, monitors and bulk lists are separated by organization, and access follows user roles"] },
        ],
      },
    ],
    related: ["/developers", "/developers/integration-guide", "/pricing", "/platform/security"],
  },
  {
    path: "/developers/integration-guide",
    menu: "Integration guide",
    title: "Integration Guide: Connect Clarytas MCP | Clarytas",
    description: "Connect Clarytas to an MCP-compatible AI assistant or to your own software, step by step, with what to check before you go live.",
    eyebrow: "Developers",
    h1: "Connect an assistant or your own software.",
    lead: "Both use the same endpoint, `https://api.clarytas.com/mcp`. An assistant connects through a sign-in page. Your own software sends an API key.",
    cta,
    cta2: { label: "Read the documentation", href: "/developers/" },
    close,
    sections: [
      {
        type: "steps",
        title: "Connect an assistant",
        intro: "For assistants that support OAuth.",
        steps: [
          { icon: "doc", title: "Create a key", text: "Once API access is enabled for you, open it in the web app, create a key and copy it." },
          { icon: "gear", title: "Add a connector", text: "In your assistant, add a custom MCP server with the endpoint above." },
          { icon: "check", title: "Approve it", text: "On the Clarytas page that opens, enter your key and approve the connection." },
          { icon: "search", title: "Test it", text: "Ask the assistant to run clarytas_capabilities." },
        ],
      },
      {
        type: "steps",
        title: "Connect your own software",
        steps: [
          { icon: "doc", title: "Create a separate key", text: "One for each system, once API access is enabled for you." },
          { icon: "link", title: "Use an MCP client library", text: "Any library with Streamable HTTP. Send the key as a bearer token." },
          { icon: "search", title: "Search", text: "Show the results to the person who makes the decision." },
          { icon: "check", title: "Report", text: "Send back the results they selected to get a sourced report." },
        ],
      },
      {
        type: "lists",
        items: [
          { title: "Before you go live", points: ["The key is stored on your server", "Your code checks for errors even when the response is HTTP 200", "Only the errors marked for retry are retried", "The timeout for reports is several minutes", "Your team can see the source behind each result"] },
          { title: "When you read results", points: ["A high score means a similar name, not a confirmed match", "A linked person or company is not necessarily sanctioned", "A person checks identifiers before a result is treated as a match", "An empty list does not prove that a subject is clear", "Important checks are repeated if a source did not answer"] },
          { title: "Done in the web app", points: ["Bulk screening of company lists", "Ongoing monitoring", "PDF and Word reports", "Disconnecting an assistant, under Connected assistants"] },
        ],
      },
    ],
    related: ["/developers", "/developers/api-access", "/integrations", "/resources/case-scenarios"],
  },
];

export const DEV_MENU = {
  label: "Developers",
  href: "/developers",
  groups: [
    { href: "/developers", label: "Documentation", note: "Tools, examples and errors" },
    { href: "/developers/api-access", label: "API access", note: "Keys, credits and security" },
    { href: "/developers/integration-guide", label: "Integration guide", note: "Connect an assistant or your software" },
  ],
};
