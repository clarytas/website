import { notFound } from "next/navigation";
import DocPage from "@/components/DocPage";
import { getPost, getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  const posts = getPosts();
  // A static export needs at least one path; "_none" is never linked and 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_none" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const m = pageMeta(`/resources/${slug}`, p.seoTitle || `${p.title} | Clarytas`, p.seoDescription || p.description);
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated || p.date, images: [p.image || "/og.png"] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return <DocPage doc={p} kind="article" />;
}
