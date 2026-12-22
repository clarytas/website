import MainContent from "@/components/pages/MainContent";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "AI Due Diligence & Compliance Screening | Clarytas",
  "Know who you are doing business with. Sanctions, PEP, adverse media, litigation, ownership and supplier checks in one run, with certified analyst review."
);

export default function Home() {
  return <MainContent />;
}
