import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Percentage Calculator - Calculate Percentages Instantly",
  description:
    "Calculate percentages, percentage change, and percentage difference instantly. Solve any percentage problem with our free, easy-to-use calculator tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Percentage Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/percentage-calculator",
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
            { "@type": "Question", "name": "How do I calculate a percentage of a number?", "acceptedAnswer": { "@type": "Answer", "text": "To find a percentage of a number, convert the percentage to a decimal by dividing by 100, then multiply by the number. For example, to find 25% of 200, calculate 0.25 times 200, which equals 50. This is the most common percentage calculation used for discounts, tips, taxes, and interest payments in everyday life and business." } },
            { "@type": "Question", "name": "How do I calculate percentage change between two numbers?", "acceptedAnswer": { "@type": "Answer", "text": "Percentage change is calculated with the formula: ((New Value - Original Value) / |Original Value|) times 100. A positive result indicates an increase, while a negative result indicates a decrease. For example, if sales went from $100,000 to $125,000, the percentage change is ((125,000 - 100,000) / 100,000) times 100 = 25% increase." } },
            { "@type": "Question", "name": "What is the difference between percentage change and percentage difference?", "acceptedAnswer": { "@type": "Answer", "text": "Percentage change measures how much a value increased or decreased relative to its original amount and has a direction (positive or negative). Percentage difference compares two values without implying that one came before the other, using the average of both values as the denominator. Use percentage change when tracking values over time, and percentage difference when comparing two independent values." } },
            { "@type": "Question", "name": "How do I find what percentage one number is of another?", "acceptedAnswer": { "@type": "Answer", "text": "Divide the part by the whole and multiply by 100. For example, if 30 students out of 120 passed an exam, the percentage is (30 / 120) times 100 = 25%. This calculation is essential for understanding proportions in business contexts like conversion rates, market share, profit margins, and test scores." } },
            { "@type": "Question", "name": "How do I reverse-calculate a percentage to find the original number?", "acceptedAnswer": { "@type": "Answer", "text": "If you know that a value is a certain percentage of an unknown number, divide the value by the percentage expressed as a decimal. For example, if $50 is 20% of the original price, divide 50 by 0.20 to get $250. This reverse calculation is useful for finding original prices before discounts, calculating base salaries from bonus percentages, or determining total amounts from partial figures." } },
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="percentage-calculator" />
      </div>
    </>
  );
}
