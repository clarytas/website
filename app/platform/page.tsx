import PlatformContent from "@/components/pages/PlatformContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/platform", "AI Due Diligence Platform: Screen, Monitor, Report | Clarytas", "One due diligence platform to screen, monitor, manage cases and report, for customers, partners and suppliers, with analyst review available on every check.");

export default function Page() {
  return (
    <>
      <PlatformContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Platform", path: "/platform" }])} />
    </>
  );
}
