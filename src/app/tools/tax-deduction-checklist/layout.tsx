import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Tax Deduction Checklist - Maximize Small Business Deductions",
  description:
    "Interactive tax deduction checklist for small businesses. Track home office, vehicle, supplies, and more. See estimated tax savings at 22% and 32% brackets.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Tax Deduction Checklist",
          "url": "https://smallbiz-tools.vercel.app/tools/tax-deduction-checklist",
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
            { "@type": "Question", "name": "What are the most commonly missed small business tax deductions?", "acceptedAnswer": { "@type": "Answer", "text": "The most frequently overlooked deductions include business use of your personal cell phone, home internet expenses, bank and credit card processing fees, professional development courses, business-related subscriptions, and mileage for business driving." } },
            { "@type": "Question", "name": "Can I claim the home office deduction if I work from home part-time?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but the space must be used regularly and exclusively for business. It does not need to be a separate room, but the area must be your principal place of business or a place where you regularly meet clients." } },
            { "@type": "Question", "name": "Should I use the standard mileage rate or actual expenses for my vehicle?", "acceptedAnswer": { "@type": "Answer", "text": "The standard mileage rate (67 cents per mile for 2024) is simpler and works well for most small business owners. The actual expense method can yield a larger deduction if you have a newer or more expensive vehicle, but requires tracking every vehicle-related cost." } },
            { "@type": "Question", "name": "How do I know if an expense qualifies as a business deduction?", "acceptedAnswer": { "@type": "Answer", "text": "To qualify as a deductible business expense, the cost must be both ordinary (common in your industry) and necessary (helpful and appropriate for your business). The expense must be directly related to your trade or business activity." } },
            { "@type": "Question", "name": "Do I need to keep receipts for all my business deductions?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, the IRS requires documentation for all claimed deductions. Keep receipts, bank statements, invoices, and mileage logs. Digital copies and photos of receipts are acceptable. Store records for at least three years after filing." } },
            { "@type": "Question", "name": "What is the self-employment tax and can I deduct it?", "acceptedAnswer": { "@type": "Answer", "text": "Self-employment tax covers Social Security and Medicare contributions at a combined rate of 15.3%. You can deduct the employer-equivalent portion (half) on your Form 1040, reducing your adjusted gross income." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="tax-deduction-checklist" />
      </div>
    </>
  );
}
