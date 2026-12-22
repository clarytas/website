import AboutContent from "@/components/pages/AboutContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/about", "About Clarytas | AI Due Diligence, Backed by Analysts", "Clarytas is based in the United States and combines AI research with certified analysts so every finding can be traced to its source. Part of Clarytas Group with Vector and Academia OSINT.");

export default function Page() {
  return (
    <>
      <AboutContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    </>
  );
}
