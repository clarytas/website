import { notFound } from "next/navigation";
import DocPage from "@/components/DocPage";
import { getTerm, getTerms } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  const posts = getTerms();
  // A static export needs at least one path; "_none" is never linked and 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getTerm(slug);
  if (!p) return {};
  const m = pageMeta(`/glossary/${slug}`, p.seoTitle || `${p.title}: Definition | Clarytas`, p.seoDescription || p.description);
  return m;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getTerm(slug);
  if (!p) notFound();
  return <DocPage doc={p} kind="term" />;
}
