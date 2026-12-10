import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Proposal Generator - Business Estimates | SmallBiz Tools",
  description:
    "Generate professional business proposals and estimates in minutes. Add line items, terms, and scope of work. Print or save as PDF. Free for small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Proposal Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/proposal-generator",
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
            { "@type": "Question", "name": "What should I include in a business proposal?", "acceptedAnswer": { "@type": "Answer", "text": "A strong business proposal should include an executive summary, a detailed scope of work describing what you will deliver, a clear timeline with milestones, an itemized pricing breakdown, payment terms, and terms and conditions. Including a client signature block adds professionalism and makes it easy for the client to accept your proposal on the spot." } },
            { "@type": "Question", "name": "How long should a business proposal be?", "acceptedAnswer": { "@type": "Answer", "text": "Most small business proposals should be two to five pages long. The length depends on the complexity of the project. For straightforward services, a concise one-to-two page proposal works well. Larger projects with multiple phases, detailed specifications, or government contracts may require longer documents with appendices and supporting materials." } },
            { "@type": "Question", "name": "What is the difference between a proposal and an invoice?", "acceptedAnswer": { "@type": "Answer", "text": "A proposal is sent before work begins to outline what you will do, how long it will take, and how much it will cost. An invoice is sent after work is completed (or at agreed milestones) to request payment for services rendered. Think of a proposal as a plan and an invoice as a bill. Many businesses convert accepted proposals directly into invoices." } },
            { "@type": "Question", "name": "How do I set pricing for my proposal?", "acceptedAnswer": { "@type": "Answer", "text": "Start by calculating your costs including labor, materials, overhead, and desired profit margin. Research what competitors charge for similar work. Consider using value-based pricing where you price based on the value delivered to the client rather than just your time. Always itemize your pricing so clients can see exactly what they are paying for and understand the value of each component." } },
            { "@type": "Question", "name": "Should I include terms and conditions in my proposal?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, including terms and conditions protects both you and your client. Key terms to include are payment schedule and due dates, revision policy and limits, intellectual property ownership, cancellation or termination clauses, and liability limitations. Having clear terms upfront prevents misunderstandings and disputes later in the project." } },
            { "@type": "Question", "name": "How do I follow up on a proposal I sent?", "acceptedAnswer": { "@type": "Answer", "text": "Follow up within three to five business days if you have not heard back. Send a brief, polite email referencing the proposal and asking if they have any questions. If there is still no response after a week, try a phone call. Setting an expiration date on your proposal (typically 30 days) creates natural urgency and gives you a reason to follow up before it expires." } },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Business Proposal",
          "description": "Step-by-step guide to creating a professional business proposal using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter client and project info", "text": "Fill in your business name, the client's name and company, and a brief project title or summary." },
            { "@type": "HowToStep", "name": "Define scope and deliverables", "text": "Describe exactly what work will be done and what the client will receive at the end of the engagement." },
            { "@type": "HowToStep", "name": "Set timeline", "text": "Enter the proposed start date, project duration, and any key milestones or phase deadlines." },
            { "@type": "HowToStep", "name": "Add pricing", "text": "Itemize your fees for each deliverable or service, set the total amount, and specify payment terms such as a deposit and final payment." },
            { "@type": "HowToStep", "name": "Generate proposal", "text": "Click Generate Proposal to produce the complete document, then save as PDF and send it to the client for review and acceptance." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="proposal-generator" />
      </div>
    </>
  );
}
