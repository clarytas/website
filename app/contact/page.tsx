import ContactContent from "@/components/pages/ContactContent";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbs } from "@/lib/seo";

export const metadata = pageMeta("/contact", "Request a Due Diligence Demo | Clarytas", "Request a demo, ask about pricing or tell us about a case. A specialist reads every message and replies by email.");

export default function Page() {
  return (
    <>
      <ContactContent />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
