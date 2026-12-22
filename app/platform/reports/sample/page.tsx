import InfoPage from "@/components/InfoPage";
import SampleReport from "@/components/SampleReport";
import { byPath } from "@/lib/info";
import { pageMeta } from "@/lib/seo";

const page = byPath("/platform/reports/sample")!;
export const metadata = pageMeta(page.path, page.title, page.description);

export default function Page() {
  return (
    <InfoPage page={page}>
      <SampleReport />
    </InfoPage>
  );
}
