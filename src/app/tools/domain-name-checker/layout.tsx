import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Domain Name Checker - Find the Perfect Domain for Your Business",
  description:
    "Generate domain name suggestions for your business. Check availability on popular registrars, get alternative name ideas, and find the perfect .com, .io, or .co domain.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Domain Name Checker",
          "url": "https://smallbiz-tools.vercel.app/tools/domain-name-checker",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="domain-name-checker" />
      </div>
    </>
  );
}
