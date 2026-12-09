import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free W-9 Form Generator - Fill Out & Print IRS W-9 Online",
  description:
    "Generate a filled W-9 form online for free. Enter your info, preview the official IRS layout, and print or save as PDF. For contractors, freelancers, and businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "W-9 Form Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/w9-form-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="w9-form-generator" />
      </div>
    </>
  );
}
