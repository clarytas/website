import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import JsonLd from "@/components/JsonLd";
import { INDUSTRIES, SITE } from "@/lib/site";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import IndBanksContent from "@/components/pages/IndBanksContent";
import IndPEContent from "@/components/pages/IndPEContent";
import IndLegalContent from "@/components/pages/IndLegalContent";
import IndCorporateContent from "@/components/pages/IndCorporateContent";
import IndConsultContent from "@/components/pages/IndConsultContent";
import IndFintechContent from "@/components/pages/IndFintechContent";
import IndCryptoContent from "@/components/pages/IndCryptoContent";
import IndFamilyContent from "@/components/pages/IndFamilyContent";

const PAGES: Record<string, ComponentType> = {
  banks: IndBanksContent,
  "private-equity": IndPEContent,
  "law-firms": IndLegalContent,
  corporates: IndCorporateContent,
  "risk-consultancies": IndConsultContent,
  fintech: IndFintechContent,
  crypto: IndCryptoContent,
  "family-offices": IndFamilyContent,
};

export const dynamicParams = false;
export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  return ind ? pageMeta(`/industries/${slug}`, ind.title, ind.description) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  const Content = PAGES[slug];
  if (!ind || !Content) notFound();
  return (
    <>
      <Content />
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: ind.name, path: `/industries/${slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Due diligence for ${ind.name.toLowerCase()}`,
            description: ind.description,
            provider: { "@id": `${SITE.url}/#organization` },
            serviceType: "Due diligence and compliance screening",
            audience: { "@type": "BusinessAudience", name: ind.name },
            areaServed: ["EU", "GB", "US", "RO"],
            url: `${SITE.url}/industries/${slug}/`,
          },
        ]}
      />
    </>
  );
}
