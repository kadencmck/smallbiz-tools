import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Cash Flow Forecast Tool - 12-Month Projection",
  description:
    "Forecast your cash flow for the next 12 months. Track income, expenses, and cash runway with visual charts. Free small business cash flow calculator.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Cash Flow Forecast Tool",
          "url": "https://smallbiz-tools.vercel.app/tools/cash-flow-forecast",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="cash-flow-forecast" />
      </div>
    </>
  );
}
