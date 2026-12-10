import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Contract Generator - Business Contracts | SmallBiz Tools",
  description:
    "Generate professional business contracts in minutes. Choose from service agreements, freelance contracts, consulting agreements, and more. Free template generator.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Contract Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/contract-generator",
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
            { "@type": "Question", "name": "What type of contract do I need for hiring a freelancer?", "acceptedAnswer": { "@type": "Answer", "text": "For freelancers and independent contractors, use a Freelance Contract (also called an Independent Contractor Agreement). This type of contract establishes the contractor relationship, defines the scope of work and deliverables, specifies payment terms, and includes intellectual property assignment clauses." } },
            { "@type": "Question", "name": "What is the difference between a service agreement and a consulting agreement?", "acceptedAnswer": { "@type": "Answer", "text": "A service agreement is a general contract for providing professional services with straightforward IP ownership transfer. A consulting agreement is designed for advisory engagements where the consultant may use pre-existing methodologies and frameworks, retaining ownership of their existing tools." } },
            { "@type": "Question", "name": "Do I need a written contract for small projects?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, having a written contract is important regardless of project size. Even small projects can lead to disputes over scope, payment, or deliverables. A written contract clearly defines expectations for both parties and provides legal protection if issues arise." } },
            { "@type": "Question", "name": "What should payment terms include in a business contract?", "acceptedAnswer": { "@type": "Answer", "text": "Payment terms should specify the total amount or rate, the payment schedule, the payment method, the invoice process, and late payment penalties. Including a provision for interest on overdue payments encourages timely payment." } },
            { "@type": "Question", "name": "Can I modify a contract after it has been signed?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, contracts can be modified after signing through a written amendment signed by both parties. Most well-drafted contracts include an amendments clause specifying that changes must be in writing and agreed to by all parties." } },
            { "@type": "Question", "name": "What is a governing law clause and why does it matter?", "acceptedAnswer": { "@type": "Answer", "text": "A governing law clause specifies which state's laws will apply if a dispute arises under the contract. This is important because contract law varies by state, and the chosen jurisdiction affects how the contract is interpreted and enforced." } },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Service Contract",
          "description": "Step-by-step guide to creating a professional service contract using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter parties and project details", "text": "Provide the full names and contact information for the service provider and the client, along with the project name and start date." },
            { "@type": "HowToStep", "name": "Define scope of work", "text": "Describe the specific services to be delivered, including key deliverables and any items explicitly excluded from the engagement." },
            { "@type": "HowToStep", "name": "Set payment terms", "text": "Enter the total fee or hourly rate, payment schedule, accepted payment methods, and any late payment penalties." },
            { "@type": "HowToStep", "name": "Add terms and conditions", "text": "Review and customize clauses covering intellectual property ownership, confidentiality, termination rights, and governing law." },
            { "@type": "HowToStep", "name": "Generate contract", "text": "Click Generate Contract to produce the finalized document, then save as PDF and obtain signatures from both parties." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="contract-generator" />
      </div>
    </>
  );
}
