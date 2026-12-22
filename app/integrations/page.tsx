import IntegrationsContent from "@/components/pages/IntegrationsContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/integrations", "Due Diligence API, MCP & SEC Data Integrations | Clarytas", "Run due diligence from your AI assistant with Clarytas MCP, pull SEC and IAPD records into reports, and screen whole lists by bulk upload.");

export default function Page() {
  return (
    <>
      <IntegrationsContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Integrations", path: "/integrations" }])} />
    </>
  );
}
