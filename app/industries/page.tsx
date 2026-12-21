import IndustriesContent from "@/components/pages/IndustriesContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/industries", "Due Diligence by Industry | Clarytas", "Due diligence for banks, private equity, law firms, corporates, risk consultancies, fintech, crypto and family offices, with AI speed and analyst verification.");

export default function Page() {
  return (
    <>
      <IndustriesContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
    </>
  );
}
