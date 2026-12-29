import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { INFO } from "@/lib/info";
import { pageMeta } from "@/lib/seo";

const PAGES = INFO.filter((i) => i.path.startsWith("/solutions/"));
export const dynamicParams = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.path.split("/").pop()! }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.path === "/solutions/" + slug);
  return p ? pageMeta(p.path, p.title, p.description) : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES.find((x) => x.path === "/solutions/" + slug);
  if (!p) notFound();
  return <InfoPage page={p} />;
}
