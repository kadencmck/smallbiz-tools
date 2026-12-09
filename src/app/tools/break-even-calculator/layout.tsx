import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Break-Even Calculator - Find Your Break-Even Point",
  description:
    "Calculate your break-even point in units and revenue. Enter fixed costs, variable costs, and price to see when you turn profitable. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Break-Even Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/break-even-calculator",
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
            { "@type": "Question", "name": "What is a break-even point?", "acceptedAnswer": { "@type": "Answer", "text": "The break-even point is the number of units you must sell for your total revenue to equal your total costs, meaning you have zero profit and zero loss. It is calculated by dividing your fixed costs by the contribution margin per unit (selling price minus variable cost per unit). Knowing your break-even point helps you set realistic sales targets and evaluate whether a business idea is financially viable." } },
            { "@type": "Question", "name": "What are fixed costs vs. variable costs?", "acceptedAnswer": { "@type": "Answer", "text": "Fixed costs remain the same regardless of how many units you sell, such as rent, insurance, salaries, and equipment leases. Variable costs change with each unit produced or sold, including raw materials, packaging, shipping, and direct labor. Understanding the distinction is critical for break-even analysis because only the contribution margin (revenue minus variable costs) goes toward covering fixed costs." } },
            { "@type": "Question", "name": "How do I lower my break-even point?", "acceptedAnswer": { "@type": "Answer", "text": "You can lower your break-even point by reducing fixed costs (negotiating lower rent, cutting unnecessary subscriptions), reducing variable costs per unit (finding cheaper suppliers, improving production efficiency), or increasing your selling price. Each of these strategies increases your contribution margin or reduces the total costs that need to be covered before you become profitable." } },
            { "@type": "Question", "name": "What is contribution margin and why does it matter?", "acceptedAnswer": { "@type": "Answer", "text": "Contribution margin is the amount each unit sale contributes toward covering your fixed costs and generating profit. It is calculated as selling price per unit minus variable cost per unit. A higher contribution margin means you need to sell fewer units to break even. If your contribution margin is negative, you lose money on every sale and can never break even without changing your pricing or cost structure." } },
            { "@type": "Question", "name": "Can I use break-even analysis for a service business?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, break-even analysis works for service businesses too. Your fixed costs would include office rent, software subscriptions, and salaried employees. Your variable cost per unit would be the direct cost of delivering one unit of service, such as hourly contractor pay or materials. The selling price is what you charge per service unit. The calculator will show you how many jobs, hours, or clients you need to cover your costs." } },
            { "@type": "Question", "name": "How is break-even analysis used in a business plan?", "acceptedAnswer": { "@type": "Answer", "text": "Investors and lenders frequently request break-even analysis because it demonstrates that you understand your cost structure and revenue requirements. In a business plan, the break-even point shows the minimum sales volume needed for viability, helps justify your pricing strategy, and provides a benchmark for financial projections. It is one of the most fundamental financial metrics for any startup or new product launch." } }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="break-even-calculator" />
      </div>
    </>
  );
}
