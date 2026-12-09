import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Profit Margin Calculator - Calculate Gross & Net Margins",
  description:
    "Calculate profit margins instantly with our free tool. Find gross margin, net margin, and markup percentages. Essential for pricing and business planning.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Profit Margin Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/profit-margin-calculator",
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
            { "@type": "Question", "name": "What is a good profit margin for a small business?", "acceptedAnswer": { "@type": "Answer", "text": "A good net profit margin varies by industry, but most small businesses aim for 7-10% net profit margin. Retail businesses typically see 2-5%, while service-based businesses can achieve 15-20% or higher. Gross margins are higher, often 30-50% for product businesses. The key is to benchmark against your specific industry rather than a universal standard." } },
            { "@type": "Question", "name": "What is the difference between gross margin and net margin?", "acceptedAnswer": { "@type": "Answer", "text": "Gross margin measures the percentage of revenue remaining after subtracting only the direct cost of goods sold (COGS), while net margin accounts for all expenses including operating costs, taxes, interest, and depreciation. Gross margin shows how efficiently you produce or source products, while net margin reveals your true bottom-line profitability after every expense." } },
            { "@type": "Question", "name": "How do I calculate profit margin from cost and selling price?", "acceptedAnswer": { "@type": "Answer", "text": "To calculate profit margin, subtract your total costs from your revenue, then divide that number by revenue and multiply by 100. For example, if you sell a product for $100 and it costs $60 to make, your profit margin is ($100 - $60) / $100 x 100 = 40%. This calculator handles the math automatically for gross, operating, and net margins." } },
            { "@type": "Question", "name": "What is the difference between markup and margin?", "acceptedAnswer": { "@type": "Answer", "text": "Markup is calculated as a percentage of cost, while margin is calculated as a percentage of selling price. A 50% markup on a $10 item means you sell it for $15, but that same $5 profit represents only a 33.3% margin. Markup is always a larger number than margin for the same transaction, which is a common source of confusion in pricing." } },
            { "@type": "Question", "name": "How can I improve my profit margin?", "acceptedAnswer": { "@type": "Answer", "text": "You can improve profit margins by increasing prices, reducing cost of goods sold through better supplier negotiations or bulk purchasing, cutting operating expenses like rent or unnecessary subscriptions, improving operational efficiency, and focusing on higher-margin products or services. Even small percentage improvements in margin can significantly impact your bottom line over time." } },
            { "@type": "Question", "name": "Why is my gross margin high but net margin low?", "acceptedAnswer": { "@type": "Answer", "text": "A high gross margin with a low net margin indicates that your operating expenses, taxes, or other overhead costs are consuming most of your gross profit. This is common in businesses with high rent, large payroll, significant marketing spend, or heavy debt servicing. Review your operating expenses line by line to identify areas where you can reduce overhead without hurting revenue." } }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="profit-margin-calculator" />
      </div>
    </>
  );
}
