// Prints the sample report and the toolkit to PDF, from the built site in out/.
// Run after `npm run build`, then build again so that out/ contains the new files:
//   npm run build && node scripts/pdf.mjs && npm run build
// Needs Playwright with Chromium (npm i -g playwright).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = path.resolve("out");
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const PAGES = [
  ["/platform/reports/sample/", "clarytas-sample-report.pdf"],
  ["/resources/toolkit/", "clarytas-ai-due-diligence-toolkit.pdf"],
];

const server = http.createServer((req, res) => {
  let file = path.join(OUT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(OUT)) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

fs.mkdirSync("public/downloads", { recursive: true });
const browser = await chromium.launch();
for (const [url, name] of PAGES) {
  const page = await browser.newPage();
  await page.goto(base + url, { waitUntil: "networkidle" });
  // Links in a PDF must point to the public site, not to this temporary server.
  await page.evaluate(() => document.querySelectorAll('a[href^="/"]').forEach((a) => a.setAttribute("href", "https://clarytas.com" + a.getAttribute("href"))));
  await page.pdf({ path: `public/downloads/${name}`, format: "A4", printBackground: true, margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" } });
  console.log(name);
}
await browser.close();
server.close();
