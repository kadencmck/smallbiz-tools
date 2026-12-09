import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Receipt Maker - Generate & Download Professional Receipts",
  description:
    "Create professional receipts for free. Add items, taxes, and payment details, then download as PDF. No signup required. Ideal for small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Receipt Maker",
          "url": "https://smallbiz-tools.vercel.app/tools/receipt-maker",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="receipt-maker" />
      </div>
    </>
  );
}
