import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Freelance Rate Calculator - Find Your Ideal Hourly Rate",
  description:
    "Calculate the right freelance rate based on your income goals, expenses, and billable hours. See hourly, daily, weekly, and monthly rates. Free, instant results.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Freelance Rate Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/freelance-rate-calculator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="freelance-rate-calculator" />
      </div>
    </>
  );
}
