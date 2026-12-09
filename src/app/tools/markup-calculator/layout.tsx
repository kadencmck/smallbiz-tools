import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Markup Calculator - Calculate Price Markup & Selling Price",
  description:
    "Calculate markup percentage and selling price instantly. Convert between markup and margin. Free tool for retailers and wholesalers. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Markup Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/markup-calculator",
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
            { "@type": "Question", "name": "What is markup and how is it calculated?", "acceptedAnswer": { "@type": "Answer", "text": "Markup is the percentage added to the cost of a product to determine its selling price. It is calculated by dividing the profit (selling price minus cost) by the cost, then multiplying by 100. For example, if a product costs $20 and you sell it for $30, the markup is ($30 - $20) / $20 x 100 = 50%." } },
            { "@type": "Question", "name": "What is the difference between markup and profit margin?", "acceptedAnswer": { "@type": "Answer", "text": "Markup is based on cost while profit margin is based on selling price. A 50% markup means you added 50% of the cost as profit, while a 50% margin means half of the selling price is profit. For the same transaction, markup will always be a higher number than margin. For example, a $10 cost sold at $15 has a 50% markup but only a 33.3% margin." } },
            { "@type": "Question", "name": "How do I convert markup to margin?", "acceptedAnswer": { "@type": "Answer", "text": "To convert markup to margin, use the formula: Margin = Markup / (1 + Markup). For example, a 100% markup converts to 100 / (1 + 1) = 50% margin. Conversely, to convert margin to markup: Markup = Margin / (1 - Margin). A 50% margin equals 50 / (1 - 0.50) = 100% markup." } },
            { "@type": "Question", "name": "What is a typical markup for retail businesses?", "acceptedAnswer": { "@type": "Answer", "text": "Retail markups vary widely by industry. Grocery stores typically use 5-25% markup, clothing retailers use 50-100%, jewelry stores can use 100-300%, and restaurants often apply 200-400% markup on food items. The right markup depends on your industry, competition, overhead costs, and desired profit margin." } },
            { "@type": "Question", "name": "How do I determine the right markup for my products?", "acceptedAnswer": { "@type": "Answer", "text": "To determine your ideal markup, start by calculating all your costs including product cost, overhead, and desired profit. Research competitor pricing in your market to ensure your prices are competitive. Factor in your operating expenses, target profit margin, and what customers are willing to pay. Many businesses use keystone pricing (100% markup) as a starting point and adjust from there." } },
            { "@type": "Question", "name": "Can I use this calculator for service-based pricing?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, this markup calculator works for both products and services. For services, your \"cost\" would include direct labor costs, materials, and a portion of overhead allocated to that service. Enter your total cost per unit of service and your desired markup percentage to calculate the appropriate selling price and profit margin." } }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="markup-calculator" />
      </div>
    </>
  );
}
