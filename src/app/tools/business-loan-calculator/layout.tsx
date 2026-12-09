import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Loan Calculator - Estimate Monthly Payments",
  description:
    "Calculate business loan payments, total interest, and amortization schedule. Compare loan terms and rates to find the best option. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Loan Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/business-loan-calculator",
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
            { "@type": "Question", "name": "How is a business loan monthly payment calculated?", "acceptedAnswer": { "@type": "Answer", "text": "Monthly payments are calculated using the standard amortization formula: M = P[r(1+r)^n] / [(1+r)^n - 1], where P is the principal, r is the monthly interest rate, and n is the total number of payments. This formula produces fixed monthly payments that gradually shift from mostly interest to mostly principal over the life of the loan. Our calculator handles this math instantly so you can compare different loan scenarios." } },
            { "@type": "Question", "name": "What is a good interest rate for a small business loan?", "acceptedAnswer": { "@type": "Answer", "text": "Interest rates for small business loans typically range from 5% to 30% depending on the loan type and your qualifications. SBA loans offer some of the lowest rates at 5-10%, while traditional bank loans range from 6-13%. Online lenders may charge 8-30% for faster approval and looser requirements. Your credit score, business revenue, time in business, and collateral all influence the rate you qualify for." } },
            { "@type": "Question", "name": "What is an amortization schedule?", "acceptedAnswer": { "@type": "Answer", "text": "An amortization schedule is a table showing every payment over the life of a loan, broken down into principal and interest portions. In the early months, a larger share of each payment goes toward interest, while the principal portion increases over time. Reviewing your amortization schedule helps you understand exactly how much interest you will pay and when your loan balance reaches specific milestones." } },
            { "@type": "Question", "name": "Should I choose a shorter or longer loan term?", "acceptedAnswer": { "@type": "Answer", "text": "Shorter loan terms mean higher monthly payments but significantly less total interest paid over the life of the loan. Longer terms lower your monthly payment, making cash flow easier to manage, but you will pay more in total interest. The best choice depends on your business cash flow and how much you can comfortably afford each month without straining operations." } },
            { "@type": "Question", "name": "Can I pay off a business loan early to save on interest?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, making extra principal payments can dramatically reduce total interest costs and shorten your loan term. However, some lenders charge prepayment penalties, especially in the first few years of the loan. Before making extra payments, check your loan agreement for any prepayment fees and calculate whether the interest savings outweigh the penalty costs." } },
            { "@type": "Question", "name": "What types of business loans are available for small businesses?", "acceptedAnswer": { "@type": "Answer", "text": "Small businesses can access several loan types including SBA loans (government-backed, low rates, long terms), traditional bank term loans, business lines of credit (flexible borrowing up to a limit), equipment financing (using equipment as collateral), invoice factoring (advancing money against unpaid invoices), and merchant cash advances. Each has different qualification requirements, rates, and repayment structures suited to different business needs." } },
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-loan-calculator" />
      </div>
    </>
  );
}
