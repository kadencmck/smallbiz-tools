import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Hourly to Salary Calculator - Convert Wages to Annual Pay",
  description:
    "Convert hourly wages to annual salary and vice versa. Factor in hours per week and weeks per year. Free calculator for employers and job seekers alike.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Hourly to Salary Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/hourly-to-salary-calculator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="hourly-to-salary-calculator" />
      </div>
    </>
  );
}
