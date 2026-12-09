import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Terms of Service Generator - Create Custom Terms Fast",
  description:
    "Generate terms of service for your website or app. Covers user agreements, liability, and usage rules. Customizable and free to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Terms of Service Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/terms-of-service-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="terms-of-service-generator" />
      </div>
    </>
  );
}
