import PartnersContent from "@/components/pages/PartnersContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/partners", "Partner Programs: Referral, Reseller, Technology | Clarytas", "Refer clients and earn a revenue share, resell due diligence reports under your own brand, or integrate Clarytas in your product. Apply online.");

export default function Page() {
  return (
    <>
      <PartnersContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
    </>
  );
}
