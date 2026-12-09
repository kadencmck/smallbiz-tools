import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Meeting Cost Calculator - See the True Cost of Meetings",
  description:
    "Calculate the real cost of meetings based on attendees, salaries, and duration. Identify expensive meetings and boost team productivity. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Meeting Cost Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/meeting-cost-calculator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="meeting-cost-calculator" />
      </div>
    </>
  );
}
