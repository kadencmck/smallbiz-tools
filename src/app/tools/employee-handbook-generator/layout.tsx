import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Employee Handbook Generator - Create Company Policies | SmallBiz Tools",
  description:
    "Generate a customized employee handbook for your small business. Select policies to include, add your company name, and get a ready-to-use handbook. Free online tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Employee Handbook Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/employee-handbook-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="employee-handbook-generator" />
      </div>
    </>
  );
}
