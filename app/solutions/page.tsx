import InfoPage from "@/components/InfoPage";
import { INFO, type Info } from "@/lib/info";
import { pageMeta } from "@/lib/seo";

const items = INFO.filter((i) => i.path.startsWith("/solutions/"));
const page: Info = {
  path: "/solutions",
  menu: "Solutions",
  title: "Due Diligence Solutions: EDD, Screening, Suppliers | Clarytas",
  description: "Enhanced due diligence, sanctions and PEP screening, adverse media, corporate investigations, ownership, supply chain checks and re-screening on one platform.",
  eyebrow: "Solutions",
  h1: "What could change your decision?",
  lead: "One missed owner, lawsuit or listing can change a deal. Choose the check you need, from a single name to a whole supplier list, and get findings you can act on.",
  cta: { label: "Talk to our team", href: "/contact/" },
  sections: [
    { type: "cards", title: "Solutions", items: items.map((i) => ({ title: i.menu, text: i.lead, href: i.path + "/" })) },
    { type: "widget", name: "levels" },
  ],
  related: ["/service-levels", "/platform", "/industries"],
};
export const metadata = pageMeta(page.path, page.title, page.description);
export default function Page() {
  return <InfoPage page={page} />;
}
