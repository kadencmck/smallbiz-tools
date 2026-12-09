import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Offer Letter Generator - Create Professional Offer Letters",
  description:
    "Generate professional job offer letters instantly. Include salary, benefits, start date, and terms. Download as PDF. Free for small businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Offer Letter Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/offer-letter-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="offer-letter-generator" />
      </div>
    </>
  );
}
