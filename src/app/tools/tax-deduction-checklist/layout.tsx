import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Tax Deduction Checklist - Maximize Small Business Deductions",
  description:
    "Interactive tax deduction checklist for small businesses. Track home office, vehicle, supplies, and more. See estimated tax savings at 22% and 32% brackets.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Tax Deduction Checklist",
          "url": "https://smallbiz-tools.vercel.app/tools/tax-deduction-checklist",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="tax-deduction-checklist" />
      </div>
    </>
  );
}
