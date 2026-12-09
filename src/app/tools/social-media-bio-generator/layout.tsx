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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "What should I include in my social media bio?", "acceptedAnswer": { "@type": "Answer", "text": "An effective social media bio should include your business name, a clear description of what you do, your unique value proposition, and a call to action. If space allows, add social proof like years in business, customer count, or awards." } },
            { "@type": "Question", "name": "How long should my Instagram bio be?", "acceptedAnswer": { "@type": "Answer", "text": "Instagram allows up to 150 characters for your bio. Use line breaks to improve readability, include relevant keywords for search discoverability, and place your most important information first." } },
            { "@type": "Question", "name": "Should I use the same bio on every social media platform?", "acceptedAnswer": { "@type": "Answer", "text": "No, you should tailor your bio for each platform. Each platform has different character limits, audience expectations, and cultures. LinkedIn bios should be professional, Instagram bios should be concise, and Twitter/X bios benefit from personality and wit." } },
            { "@type": "Question", "name": "How often should I update my social media bio?", "acceptedAnswer": { "@type": "Answer", "text": "Review and update your bios at least quarterly, or whenever your business offerings, focus areas, or seasonal promotions change. Update immediately after any major business changes like new products, rebranding, or location changes." } },
            { "@type": "Question", "name": "What tone works best for a business social media bio?", "acceptedAnswer": { "@type": "Answer", "text": "The best tone depends on your brand personality and target audience. Professional tones work well for B2B companies and financial services. Casual tones suit lifestyle brands and local businesses. Fun or bold tones are great for creative agencies and youth-focused brands." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="social-media-bio-generator" />
      </div>
    </>
  );
}
