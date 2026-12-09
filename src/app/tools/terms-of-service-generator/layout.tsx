import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Terms of Service Generator - Create Custom Terms Fast",
  description:
    "Generate terms of service for your website or app. Covers user agreements, liability, and usage rules. Customizable and free to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Terms of Service Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/terms-of-service-generator",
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
            { "@type": "Question", "name": "Do I legally need terms of service for my website?", "acceptedAnswer": { "@type": "Answer", "text": "While not always legally required, having terms of service is strongly recommended for any website or online business. Terms of service protect you by limiting liability, establishing acceptable use policies, and defining the legal relationship with your users." } },
            { "@type": "Question", "name": "What is the difference between terms of service and a privacy policy?", "acceptedAnswer": { "@type": "Answer", "text": "Terms of service define the rules and conditions for using your website, covering topics like acceptable use, intellectual property, liability limitations, and account termination. A privacy policy specifically addresses how you collect, use, and protect user data. Most websites need both." } },
            { "@type": "Question", "name": "Can I copy terms of service from another website?", "acceptedAnswer": { "@type": "Answer", "text": "No, you should not copy terms of service from another website. Terms of service are copyrighted legal documents, and copying them could expose you to intellectual property claims. More importantly, another company's terms may not accurately reflect your business model or legal needs." } },
            { "@type": "Question", "name": "How do I make my terms of service enforceable?", "acceptedAnswer": { "@type": "Answer", "text": "To make your terms of service enforceable, require users to actively agree to them through a clickwrap agreement (such as checking a box before signing up). Display the terms prominently and keep a record of user consent. Use clear and plain language." } },
            { "@type": "Question", "name": "How often should I update my terms of service?", "acceptedAnswer": { "@type": "Answer", "text": "Review and update your terms of service at least once a year, or whenever you make significant changes to your business model, services, pricing, or data practices. Always notify users of material changes and update the effective date." } },
            { "@type": "Question", "name": "What is a limitation of liability clause?", "acceptedAnswer": { "@type": "Answer", "text": "A limitation of liability clause caps the amount of damages a user can recover from your business in a legal dispute. It typically excludes indirect, incidental, and consequential damages and limits total liability to the amount the user has paid you over a specific period." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="terms-of-service-generator" />
      </div>
    </>
  );
}
