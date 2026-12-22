import ServiceLevelsContent from "@/components/pages/ServiceLevelsContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/service-levels", "AI Screening, Analyst Review or Investigation | Clarytas", "Compare AI screening, analyst review and full investigation, and choose the right due diligence depth for each risk.");

export default function Page() {
  return (
    <>
      <ServiceLevelsContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Service levels", path: "/service-levels" }])} />
    </>
  );
}
