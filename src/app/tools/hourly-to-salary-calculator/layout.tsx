import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Hourly to Salary Calculator - Convert Wages to Annual Pay",
  description:
    "Convert hourly wages to annual salary and vice versa. Factor in hours per week and weeks per year. Free calculator for employers and job seekers alike.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Hourly to Salary Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/hourly-to-salary-calculator",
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
            { "@type": "Question", "name": "How do I convert hourly pay to annual salary?", "acceptedAnswer": { "@type": "Answer", "text": "Multiply your hourly rate by the number of hours you work per week, then multiply by the number of weeks you work per year. For a standard full-time schedule of 40 hours per week and 52 weeks per year, the formula is: hourly rate x 2,080 = annual salary. For example, $25 per hour x 2,080 hours = $52,000 per year." } },
            { "@type": "Question", "name": "How do I convert annual salary to hourly rate?", "acceptedAnswer": { "@type": "Answer", "text": "Divide your annual salary by the total number of working hours in a year. For a standard full-time schedule, divide by 2,080 (40 hours x 52 weeks). For example, a $60,000 salary divided by 2,080 hours equals approximately $28.85 per hour. Adjust the hours and weeks if your schedule differs from the standard." } },
            { "@type": "Question", "name": "How is overtime pay calculated?", "acceptedAnswer": { "@type": "Answer", "text": "Under the Fair Labor Standards Act (FLSA), non-exempt employees must receive at least 1.5 times their regular hourly rate for hours worked beyond 40 in a workweek. Some states like California also require daily overtime for hours beyond 8 in a single day, and double time for hours beyond 12. This calculator lets you factor in overtime hours and different multipliers to see the total impact on your annual earnings." } },
            { "@type": "Question", "name": "Should I account for unpaid time off when converting?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, if you are an hourly worker who does not receive paid time off, you should reduce the weeks-per-year figure to reflect actual working weeks. For example, if you take two weeks of unpaid vacation, use 50 weeks instead of 52. Salaried employees typically receive paid vacation, so the full 52 weeks applies. This calculator lets you customize both hours per week and weeks per year for accurate results." } },
            { "@type": "Question", "name": "What is the federal minimum wage as an annual salary?", "acceptedAnswer": { "@type": "Answer", "text": "The federal minimum wage of $7.25 per hour equals $15,080 per year for a full-time worker at 40 hours per week, 52 weeks per year. However, many states and cities have higher minimum wages. For example, California's $16.00 minimum wage equals $33,280 annually, and Washington state's $16.28 equals $33,862. Always check your local minimum wage laws for the most current rates." } },
            { "@type": "Question", "name": "Is salary or hourly pay better?", "acceptedAnswer": { "@type": "Answer", "text": "Both have advantages depending on your situation. Salaried positions often include benefits like health insurance, retirement contributions, and paid leave, but may require working beyond 40 hours without extra pay. Hourly positions provide overtime pay and schedule predictability, but may lack benefits. Compare total compensation including benefits, not just the base pay number, when evaluating job offers." } }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="hourly-to-salary-calculator" />
      </div>
    </>
  );
}
