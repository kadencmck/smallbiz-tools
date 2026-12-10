import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free W-9 Form Generator - Fill Out & Print IRS W-9 Online",
  description:
    "Generate a filled W-9 form online for free. Enter your info, preview the official IRS layout, and print or save as PDF. For contractors, freelancers, and businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "W-9 Form Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/w9-form-generator",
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
            { "@type": "Question", "name": "Who needs to fill out a W-9 form?", "acceptedAnswer": { "@type": "Answer", "text": "Any U.S. person who receives payments for services as an independent contractor or freelancer needs to provide a completed W-9 to the paying entity. You will also need to fill out a W-9 when opening a bank account, applying for a mortgage, or engaging in real estate transactions." } },
            { "@type": "Question", "name": "Is it safe to fill out a W-9 form online?", "acceptedAnswer": { "@type": "Answer", "text": "This tool runs entirely in your browser. Your data is never transmitted to any server, stored in any database, or shared with any third party. The form preview is generated locally on your device." } },
            { "@type": "Question", "name": "What is the difference between an SSN and an EIN on a W-9?", "acceptedAnswer": { "@type": "Answer", "text": "A Social Security Number (SSN) is used by individuals and sole proprietors. An Employer Identification Number (EIN) is used by businesses with employees, corporations, partnerships, and multi-member LLCs. Many freelancers obtain an EIN to avoid giving out their SSN." } },
            { "@type": "Question", "name": "What happens if I do not provide a W-9 when requested?", "acceptedAnswer": { "@type": "Answer", "text": "If you fail to provide a completed W-9, the requesting party is required to withhold 24% of your payments for federal backup withholding. You can claim the withheld amount as a credit on your tax return, but it ties up your cash flow." } },
            { "@type": "Question", "name": "Does filling out a W-9 mean I owe taxes?", "acceptedAnswer": { "@type": "Answer", "text": "Filling out a W-9 itself does not create a tax obligation. It simply provides your taxpayer identification number to the entity paying you so they can report those payments to the IRS. You owe taxes based on your total income and applicable deductions." } },
            { "@type": "Question", "name": "How do I choose the correct federal tax classification?", "acceptedAnswer": { "@type": "Answer", "text": "If you work as an individual freelancer or sole proprietor, select Individual/sole proprietor. Single-member LLCs without corporate tax election should also select that option. Multi-member LLCs should select LLC and specify their tax classification." } },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Fill Out a W-9 Form",
          "description": "Step-by-step guide to filling out an IRS W-9 form using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Open the fillable form", "text": "Open the W-9 form generator and locate the input fields that mirror the official IRS W-9 layout." },
            { "@type": "HowToStep", "name": "Enter your name and business name", "text": "Type your full legal name on line 1. If you have a separate business or disregarded entity name, enter it on line 2." },
            { "@type": "HowToStep", "name": "Select tax classification", "text": "Check the box that matches your tax status: individual/sole proprietor, single-member LLC, C corporation, S corporation, partnership, or other." },
            { "@type": "HowToStep", "name": "Enter your TIN", "text": "Provide your Taxpayer Identification Number — either your Social Security Number (SSN) or Employer Identification Number (EIN)." },
            { "@type": "HowToStep", "name": "Download and sign", "text": "Click Print / Save as PDF to download the completed form, then sign and date it before sending it to the requesting party." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="w9-form-generator" />
      </div>
    </>
  );
}
