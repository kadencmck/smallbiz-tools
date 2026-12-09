import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free NDA Generator - Create Non-Disclosure Agreements Online",
  description:
    "Generate a customized non-disclosure agreement in minutes. Choose mutual or one-way NDA, set terms, and download as PDF. Free for businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "NDA Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/nda-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="nda-generator" />
      </div>
    </>
  );
}
