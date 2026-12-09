import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Email Subject Line Tester - Score & Optimize Subject Lines",
  description:
    "Test and optimize your email subject lines for higher open rates. Get instant scoring on length, word choice, and engagement factors. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Email Subject Line Tester",
          "url": "https://smallbiz-tools.vercel.app/tools/email-subject-line-tester",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="email-subject-line-tester" />
      </div>
    </>
  );
}
