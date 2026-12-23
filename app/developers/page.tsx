import InfoPage from "@/components/InfoPage";
import { DEV_PAGES } from "@/lib/developers";
import { pageMeta } from "@/lib/seo";

const page = DEV_PAGES[0];
export const metadata = pageMeta(page.path, page.title, page.description);

export default function Page() {
  return <InfoPage page={page} />;
}
