import InfoPage from "@/components/InfoPage";
import Toolkit from "@/components/Toolkit";
import { byPath } from "@/lib/info";
import { pageMeta } from "@/lib/seo";

const page = byPath("/resources/toolkit")!;
export const metadata = pageMeta(page.path, page.title, page.description);

export default function Page() {
  return (
    <InfoPage page={page}>
      <Toolkit />
    </InfoPage>
  );
}
