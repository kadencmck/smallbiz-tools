import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Offer Letter Generator - Create Professional Offer Letters",
  description:
    "Generate professional job offer letters instantly. Include salary, benefits, start date, and terms. Download as PDF. Free for small businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Offer Letter Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/offer-letter-generator",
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
            { "@type": "Question", "name": "What should be included in an offer letter?", "acceptedAnswer": { "@type": "Answer", "text": "A complete offer letter should include the job title, start date, compensation details (salary, bonuses, equity), employment type, reporting structure, a summary of benefits, and any contingencies such as background checks. It should also include an at-will employment disclaimer if applicable." } },
            { "@type": "Question", "name": "Is an offer letter legally binding?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, an offer letter is not a legally binding employment contract. It is a formal summary of the terms being offered. However, specific promises made in an offer letter could be enforceable depending on your jurisdiction. To minimize legal risk, include at-will language and avoid guarantees about employment duration." } },
            { "@type": "Question", "name": "What is the difference between an offer letter and an employment contract?", "acceptedAnswer": { "@type": "Answer", "text": "An offer letter is a shorter, less formal document that outlines the basic terms of employment such as salary, title, and start date. An employment contract is a detailed legal agreement that may include non-compete clauses, intellectual property provisions, termination conditions, and severance terms." } },
            { "@type": "Question", "name": "How quickly should I send an offer letter after the interview?", "acceptedAnswer": { "@type": "Answer", "text": "Best practice is to send an offer letter within 1 to 3 business days after making the hiring decision. Top candidates are often considering multiple opportunities, and delays can result in losing them to a competitor." } },
            { "@type": "Question", "name": "Can a candidate negotiate after receiving an offer letter?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, negotiation is a normal and expected part of the hiring process. Candidates commonly negotiate salary, start date, remote work arrangements, and benefits. Be prepared to discuss these items and have a clear understanding of your flexibility before sending the offer." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="offer-letter-generator" />
      </div>
    </>
  );
}
