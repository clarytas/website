import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { INFO } from "@/lib/info";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Clarytas | AI Due Diligence, Backed by Analysts", template: "%s" },
  description: SITE.description,
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/clarytas-mark.png", apple: "/brand/clarytas-mark.png" },
};

export const viewport: Viewport = { themeColor: "#F7F9FC", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: `${SITE.url}/brand/clarytas-mark.png`,
      description: SITE.description,
      address: { "@type": "PostalAddress", addressCountry: "US" },
      knowsAbout: ["Due diligence", "Enhanced due diligence", "Supply chain due diligence", "Third-party risk", "Politically exposed persons", "KYC", "KYB", "Sanctions screening", "Adverse media", "Beneficial ownership", "Anti-money laundering"],
      email: "office@clarytas.com",
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "office@clarytas.com", url: `${SITE.url}/contact/` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Due diligence solutions",
        itemListElement: INFO.filter((i) => i.path.startsWith("/solutions/")).map((i) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: i.menu, description: i.description, url: `${SITE.url}${i.path}/` },
        })),
      },
      sameAs: [SITE.linkedin],
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#organization` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body style={{ margin: 0, background: "#F7F9FC" }}>
        <a href="#main" className="skip">Skip to content</a>
        <SiteShell>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Assistant />
        </SiteShell>
        <JsonLd data={org} />
      </body>
    </html>
  );
}
