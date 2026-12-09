import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Freelance Rate Calculator - Find Your Ideal Hourly Rate",
  description:
    "Calculate the right freelance rate based on your income goals, expenses, and billable hours. See hourly, daily, weekly, and monthly rates. Free, instant results.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Freelance Rate Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/freelance-rate-calculator",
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
            { "@type": "Question", "name": "How do I calculate my freelance hourly rate?", "acceptedAnswer": { "@type": "Answer", "text": "Start with your desired annual take-home income, then add your business expenses like software, insurance, and equipment. Gross that total up to account for self-employment taxes (typically 25-35%). Finally, divide by your total billable hours per year, which accounts for vacation, sick days, and non-billable admin time. This gives you the minimum hourly rate you need to charge to meet your income goals." } },
            { "@type": "Question", "name": "Why is my freelance rate so much higher than my old salary hourly equivalent?", "acceptedAnswer": { "@type": "Answer", "text": "As a freelancer, you cover costs that an employer previously paid: the employer portion of payroll taxes (7.65%), health insurance, retirement contributions, paid time off, equipment, software, and office space. You also spend significant time on non-billable work like marketing, invoicing, and admin. All of these costs must be built into your rate, which is why freelance rates are typically 40-60% higher than the equivalent salary hourly rate." } },
            { "@type": "Question", "name": "Should I charge hourly or per-project rates?", "acceptedAnswer": { "@type": "Answer", "text": "Both have advantages. Hourly rates are simple and work well for ongoing or unpredictable work. Project-based rates give clients cost certainty and reward you for working efficiently. Many experienced freelancers use project pricing because it decouples income from hours worked. Consider starting with hourly rates while you build experience estimating projects, then transition to project pricing as you better understand how long work takes." } },
            { "@type": "Question", "name": "What taxes do freelancers need to pay?", "acceptedAnswer": { "@type": "Answer", "text": "Freelancers pay self-employment tax of 15.3% (covering Social Security and Medicare), plus federal and state income taxes. The combined effective tax rate typically falls between 25% and 40% depending on your income level and state. You must make quarterly estimated tax payments to the IRS to avoid penalties. Set aside 25-35% of every payment you receive in a separate savings account for taxes." } },
            { "@type": "Question", "name": "How many billable hours can I realistically work per week?", "acceptedAnswer": { "@type": "Answer", "text": "Most freelancers find that 25 to 30 hours per week is a realistic billable target when working full-time. The remaining 10 to 15 hours go to essential non-billable activities: finding new clients, sending proposals, invoicing, bookkeeping, email communication, professional development, and administrative tasks. New freelancers often overestimate billable hours, leading to rates that are too low." } },
            { "@type": "Question", "name": "When should I raise my freelance rates?", "acceptedAnswer": { "@type": "Answer", "text": "Raise your rates when you are consistently booked three or more months out, when you have developed specialized expertise, when your costs increase, or at least once per year to keep pace with inflation. Apply new rates to new clients immediately and give existing clients 30 to 60 days notice. If no one ever pushes back on your pricing, your rates are likely too low." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="freelance-rate-calculator" />
      </div>
    </>
  );
}
