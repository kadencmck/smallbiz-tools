import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free QR Code Generator - Create QR Codes for Business",
  description:
    "Generate free QR codes for URLs, text, email, phone, WiFi, and vCards. Customize colors and size. Download PNG instantly. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "QR Code Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/qr-code-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="qr-code-generator" />
      </div>
    </>
  );
}
