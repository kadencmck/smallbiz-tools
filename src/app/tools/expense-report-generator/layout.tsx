import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Expense Report Generator - Track Business Expenses | SmallBiz Tools",
  description:
    "Create professional expense reports for your small business. Add line items by category, calculate totals automatically, and print or save as PDF. Free online tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Expense Report Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/expense-report-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="expense-report-generator" />
      </div>
    </>
  );
}
