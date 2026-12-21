import MainContent from "@/components/pages/MainContent";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Clarytas | AI Due Diligence, Verified by Analysts",
  "AI-powered due diligence and compliance screening: sanctions, PEP, adverse media, litigation and UBO checks in one run, verified by certified analysts."
);

export default function Home() {
  return <MainContent />;
}
