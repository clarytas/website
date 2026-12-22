import PlatformContent from "@/components/pages/PlatformContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/platform", "Due Diligence Platform: AI Screening, Monitoring & Cases | Clarytas", "One platform for AI screening, ongoing monitoring, bulk screening, case management, regulatory watch and Claire AI, with analyst review available on every check.");

export default function Page() {
  return (
    <>
      <PlatformContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Platform", path: "/platform" }])} />
    </>
  );
}
