import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { DEV_PAGES } from "@/lib/developers";
import { pageMeta } from "@/lib/seo";

const PAGES = DEV_PAGES.slice(1);
export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.path.split("/").pop()! }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.path === "/developers/" + slug);
  return p ? pageMeta(p.path, p.title, p.description) : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.path === "/developers/" + slug);
  if (!p) notFound();
  return <InfoPage page={p} />;
}
