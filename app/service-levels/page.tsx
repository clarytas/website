import ServiceLevelsContent from "@/components/pages/ServiceLevelsContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/service-levels", "Service Levels: AI Screening, Analyst Review, Investigation | Clarytas", "Compare L1 AI screening, L2 analyst review and L3 full investigation, and choose the right due diligence depth for each risk.");

export default function Page() {
  return (
    <>
      <ServiceLevelsContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Service levels", path: "/service-levels" }])} />
    </>
  );
}
