import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free NDA Generator - Create Non-Disclosure Agreements Online",
  description:
    "Generate a customized non-disclosure agreement in minutes. Choose mutual or one-way NDA, set terms, and download as PDF. Free for businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "NDA Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/nda-generator",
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
            { "@type": "Question", "name": "What is a non-disclosure agreement (NDA)?", "acceptedAnswer": { "@type": "Answer", "text": "A non-disclosure agreement (NDA), also called a confidentiality agreement, is a legally binding contract that prevents one or both parties from sharing confidential information with third parties. NDAs are commonly used to protect trade secrets, business strategies, client lists, and proprietary technology." } },
            { "@type": "Question", "name": "What is the difference between a mutual and one-way NDA?", "acceptedAnswer": { "@type": "Answer", "text": "A one-way (unilateral) NDA protects only one party's confidential information, meaning only the receiving party is bound to secrecy. A mutual (bilateral) NDA protects both parties equally, which is appropriate when both sides will share sensitive information." } },
            { "@type": "Question", "name": "How long does an NDA last?", "acceptedAnswer": { "@type": "Answer", "text": "NDA durations typically range from 1 to 5 years, with 2 years being the most common for general business purposes. The appropriate duration depends on the nature of the information being protected. The confidentiality obligation usually survives for the same duration after the agreement terminates." } },
            { "@type": "Question", "name": "Is an NDA legally enforceable?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, a properly drafted NDA is legally enforceable in court. For an NDA to be enforceable, it must clearly define what constitutes confidential information, have reasonable scope and duration, and be signed by all parties." } },
            { "@type": "Question", "name": "When should I use an NDA?", "acceptedAnswer": { "@type": "Answer", "text": "You should use an NDA before sharing sensitive information with potential business partners, investors, contractors, or employees. Common scenarios include discussing a new business idea, sharing proprietary processes during vendor evaluation, and beginning merger or acquisition talks." } },
            { "@type": "Question", "name": "What happens if someone violates an NDA?", "acceptedAnswer": { "@type": "Answer", "text": "If someone breaches an NDA, the injured party can pursue legal remedies including monetary damages to compensate for financial losses and injunctive relief to prevent further disclosure. Courts may also award attorneys' fees and legal costs." } },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Non-Disclosure Agreement",
          "description": "Step-by-step guide to creating a customized NDA using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter party names", "text": "Provide the full legal names of the disclosing party and the receiving party — individuals or business entities." },
            { "@type": "HowToStep", "name": "Select NDA type", "text": "Choose between a one-way (unilateral) NDA, where only one party shares confidential information, or a mutual NDA, where both parties share." },
            { "@type": "HowToStep", "name": "Define confidential information", "text": "Describe the type of information being protected, such as trade secrets, business strategies, or proprietary technology." },
            { "@type": "HowToStep", "name": "Set duration", "text": "Specify how long the confidentiality obligation lasts — typically one to five years from the signing date." },
            { "@type": "HowToStep", "name": "Generate and download", "text": "Click Generate NDA to produce the agreement, then save as PDF and have all parties sign and date the document." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="nda-generator" />
      </div>
    </>
  );
}
