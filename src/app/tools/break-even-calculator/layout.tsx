import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Break-Even Calculator - Find Your Break-Even Point",
  description:
    "Calculate your break-even point in units and revenue. Enter fixed costs, variable costs, and price to see when you turn profitable. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Break-Even Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/break-even-calculator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="break-even-calculator" />
      </div>
    </>
  );
}
