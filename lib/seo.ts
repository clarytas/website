import type { Metadata } from "next";
import { SITE } from "./site";

// Builds <title>, meta description, canonical URL and social tags for a page.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, type: "website", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE.url}${it.path === "/" ? "/" : it.path + "/"}` })),
  };
}
