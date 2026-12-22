import AboutContent from "@/components/pages/AboutContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/about", "About Clarytas | AI Due Diligence, Backed by Analysts", "The investigators behind Clarytas: a United States company that pairs AI research with certified analysts, so every finding can be traced to its source.");

export default function Page() {
  return (
    <>
      <AboutContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
