import IntegrationsContent from "@/components/pages/IntegrationsContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/integrations", "Due Diligence MCP Server & Bulk Screening | Clarytas", "Run due diligence from your AI assistant with Clarytas MCP, connect your own software through MCP, and screen lists of companies by bulk upload.");

export default function Page() {
  return (
    <>
      <IntegrationsContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Integrations", path: "/integrations" }])} />
    </>
  );
}
