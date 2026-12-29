import { INFO } from "@/lib/info";
import type { MetadataRoute } from "next";
import { INDUSTRIES, SITE } from "@/lib/site";
import { getPosts, getTerms } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  const pages = ["/", "/platform/", "/service-levels/", "/integrations/", "/industries/", "/partners/", "/resources/", "/glossary/", "/about/", "/contact/", "/privacy/"];
  return [
    ...INFO.map((i) => ({ url: `${SITE.url}${i.path}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE.url}/solutions/`, changeFrequency: "monthly" as const, priority: 0.8 },
    ...pages.map((p) => ({ url: u(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...INDUSTRIES.map((i) => ({ url: u(`/industries/${i.slug}/`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...getPosts().map((p) => ({ url: u(`/resources/${p.slug}/`), lastModified: p.updated || p.date, priority: 0.6 })),
    ...getTerms().map((t) => ({ url: u(`/glossary/${t.slug}/`), lastModified: t.updated || t.date, priority: 0.6 })),
  ];
}
