import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Logo Text Generator - Create a Text Logo for Your Business",
  description:
    "Design a professional text-based logo with custom fonts, colors, and layouts. Preview at multiple sizes and print or save. Free, no signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Logo Text Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/logo-text-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Can I use a text-based logo as my official business logo?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Many of the world's most iconic brands use text-based logos, also called wordmarks. Google, Coca-Cola, FedEx, and Netflix all rely on typography as the core of their visual identity. A text logo is professional, versatile, and ensures your brand name is always front and center." } },
            { "@type": "Question", "name": "What font style works best for a business logo?", "acceptedAnswer": { "@type": "Answer", "text": "The best font depends on your industry and brand personality. Serif fonts convey tradition and trust, ideal for law firms and luxury brands. Sans-serif fonts feel modern and clean, suiting tech companies and startups. Display fonts add creative flair for design agencies." } },
            { "@type": "Question", "name": "What file format should I save my logo in?", "acceptedAnswer": { "@type": "Answer", "text": "For digital use, PNG is the most versatile format because it supports transparency and works across websites, social media, and email. For print, you ideally want a vector format like SVG or PDF. This generator exports PNG files, which work well for most small business needs." } },
            { "@type": "Question", "name": "How do I make my logo look good on both light and dark backgrounds?", "acceptedAnswer": { "@type": "Answer", "text": "Create multiple versions of your logo for different contexts. Most brands maintain a primary full-color version, a monochrome version for formal documents, and a reversed (white-on-dark) version for dark backgrounds." } },
            { "@type": "Question", "name": "Should my logo include an icon or just text?", "acceptedAnswer": { "@type": "Answer", "text": "Starting with a text-only logo is perfectly fine and even recommended for new businesses. Text logos are simpler, more versatile, and immediately communicate your brand name. As your business grows, consider hiring a professional designer to create a custom icon." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="logo-text-generator" />
      </div>
    </>
  );
}
