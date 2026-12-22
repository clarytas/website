import ResourcesContent from "@/components/pages/ResourcesContent";
import InsightsList from "@/components/InsightsList";
import JsonLd from "@/components/JsonLd";
import { getPosts } from "@/lib/content";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta(
  "/resources",
  "Resources & Insights on Due Diligence and AML | Clarytas",
  "Practical articles on due diligence, sanctions, AML regulation and investigation practice, plus the free AI Due Diligence Toolkit and investigator training."
);

export default function Page() {
  const posts = getPosts();
  return (
    <>
      <ResourcesContent insights={<InsightsList posts={posts} />} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />
    </>
  );
}
