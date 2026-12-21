import PartnersContent from "@/components/pages/PartnersContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/partners", "Partner Programmes: Referral, Reseller, Technology | Clarytas", "Partner with Clarytas as a referral partner, reseller, technology partner or training partner, and offer sourced due diligence to your clients.");

export default function Page() {
  return (
    <>
      <PartnersContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
    </>
  );
}
