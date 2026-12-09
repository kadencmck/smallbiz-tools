import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Expense Report Generator - Track Business Expenses | SmallBiz Tools",
  description:
    "Create professional expense reports for your small business. Add line items by category, calculate totals automatically, and print or save as PDF. Free online tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Expense Report Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/expense-report-generator",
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
            { "@type": "Question", "name": "What is an expense report and why do I need one?", "acceptedAnswer": { "@type": "Answer", "text": "An expense report is a document that itemizes business-related costs incurred by an employee or business owner over a specific period. You need expense reports to track spending, support tax deductions, process employee reimbursements, and maintain accurate financial records. They are essential for IRS compliance and help businesses understand where money is being spent." } },
            { "@type": "Question", "name": "What expenses can I include on a business expense report?", "acceptedAnswer": { "@type": "Answer", "text": "Common deductible business expenses include travel costs like flights and car rentals, meals during business activities, hotel stays, conference registration fees, office supplies, software subscriptions, mileage for business driving, and client entertainment. The key requirement is that the expense must be ordinary and necessary for your business. Always keep receipts as documentation." } },
            { "@type": "Question", "name": "Do I need to keep receipts for all business expenses?", "acceptedAnswer": { "@type": "Answer", "text": "The IRS requires receipts for individual expenses over $75. However, best practice is to keep receipts for all business expenses regardless of amount. Digital photos of receipts are acceptable. For meals and entertainment, also record the business purpose, who attended, and the business relationship. Maintaining thorough records protects you in case of an audit." } },
            { "@type": "Question", "name": "How often should I submit expense reports?", "acceptedAnswer": { "@type": "Answer", "text": "Most businesses process expense reports on a monthly or bi-weekly basis. Submit reports promptly while details are fresh and receipts are easy to locate. For business trips, submit your report within one week of returning. Timely submission ensures accurate bookkeeping, faster reimbursements, and prevents the common problem of lost or forgotten receipts." } },
            { "@type": "Question", "name": "How do I categorize business expenses correctly?", "acceptedAnswer": { "@type": "Answer", "text": "Use standard categories that align with IRS Schedule C deduction categories: travel, meals, lodging, transportation, office supplies, advertising, professional services, insurance, and utilities. Consistent categorization makes tax preparation much easier and helps you identify spending patterns. If an expense could fit multiple categories, choose the most specific one." } },
            { "@type": "Question", "name": "Can I use this expense report for tax purposes?", "acceptedAnswer": { "@type": "Answer", "text": "This expense report generator creates organized documentation that supports your tax record-keeping. While the report itself is not a tax form, it provides the structured records your accountant or tax software needs to properly categorize and deduct business expenses. Pair your expense reports with saved receipts for complete documentation that satisfies IRS requirements." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="expense-report-generator" />
      </div>
    </>
  );
}
