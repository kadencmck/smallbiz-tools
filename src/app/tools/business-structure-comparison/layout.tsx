import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Structure Comparison - LLC vs S-Corp vs C-Corp",
  description:
    "Compare business structures side by side: Sole Proprietorship, LLC, S-Corp, C-Corp, Partnership. Take our quiz to find the best structure for your business.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Structure Comparison Tool",
          "url": "https://smallbiz-tools.vercel.app/tools/business-structure-comparison",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-structure-comparison" />
      </div>
    </>
  );
}
