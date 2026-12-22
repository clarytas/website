import MainContent from "@/components/pages/MainContent";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Clarytas | AI Due Diligence, Backed by Analysts",
  "AI-powered due diligence and compliance screening: sanctions, PEP, adverse media, litigation and UBO checks in one run, with certified analyst review when you need it."
);

export default function Home() {
  return <MainContent />;
}
