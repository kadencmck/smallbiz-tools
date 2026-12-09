import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Loan Calculator - Estimate Monthly Payments",
  description:
    "Calculate business loan payments, total interest, and amortization schedule. Compare loan terms and rates to find the best option. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Loan Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/business-loan-calculator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-loan-calculator" />
      </div>
    </>
  );
}
