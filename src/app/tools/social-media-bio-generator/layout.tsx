import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Social Media Bio Generator - Craft Perfect Bios",
  description:
    "Generate optimized social media bios for Instagram, LinkedIn, Twitter/X, TikTok, and Facebook. Character-counted, copy-ready. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Social Media Bio Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/social-media-bio-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="social-media-bio-generator" />
      </div>
    </>
  );
}
