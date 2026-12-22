// Reads Markdown content (blog articles and glossary terms) at build time.
// Articles:  content/resources/<slug>.md   →  /resources/<slug>/
// Glossary:  content/glossary/<slug>.md    →  /glossary/<slug>/
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Doc = {
  slug: string;
  title: string;
  description: string;
  seoTitle?: string; // title in search results, when it should differ from the page title
  seoDescription?: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  author?: string;
  category?: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  related?: string[]; // links like "/industries/banks"
  faq?: { q: string; a: string }[];
  draft?: boolean;
  html: string;
  readingMinutes: number;
};

function readDir(dir: string): Doc[] {
  const full = path.join(process.cwd(), "content", dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, content } = matter(raw);
      const words = content.split(/\s+/).filter(Boolean).length;
      const asDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v ? String(v) : undefined);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title || f),
        description: String(data.description || ""),
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
        date: asDate(data.date) || "2026-01-01",
        updated: asDate(data.updated),
        author: data.author ? String(data.author) : undefined,
        category: data.category ? String(data.category) : undefined,
        image: data.image ? String(data.image) : undefined,
        imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        related: Array.isArray(data.related) ? data.related.map(String) : undefined,
        faq: Array.isArray(data.faq) ? data.faq : undefined,
        draft: data.draft === true,
        html: marked.parse(content, { async: false }) as string,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
    })
    .filter((d) => process.env.SHOW_DRAFTS === "1" || !d.draft);
}

export const getPage = (slug: string) => readDir("pages").find((p) => p.slug === slug);
export const getPosts = () => readDir("resources").sort((a, b) => (a.date < b.date ? 1 : -1));
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
export const getTerms = () => readDir("glossary").sort((a, b) => a.title.localeCompare(b.title));
export const getTerm = (slug: string) => getTerms().find((p) => p.slug === slug);

export function formatDate(d: string) {
  const dt = new Date(d + "T00:00:00Z");
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
