import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Invoice Generator - Create & Download PDF Invoices",
  description:
    "Create professional invoices for free. Add line items, tax, notes, and download as PDF. No signup required. Perfect for freelancers and small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Invoice Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/invoice-generator",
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
            { "@type": "Question", "name": "Is this invoice generator really free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, this invoice generator is 100% free with no hidden fees, subscriptions, or signup required. You can create unlimited invoices, add line items, set tax rates, and download or print your invoices as PDF directly from your browser. Your data stays in your browser and is never stored on our servers." } },
            { "@type": "Question", "name": "How do I save my invoice as a PDF?", "acceptedAnswer": { "@type": "Answer", "text": "Click the \"Print / Save as PDF\" button at the bottom of the form. In the print dialog that appears, select \"Save as PDF\" as the destination instead of a physical printer. This works in Chrome, Firefox, Safari, and Edge. The PDF will include all your invoice details formatted professionally." } },
            { "@type": "Question", "name": "Can I add my business logo to the invoice?", "acceptedAnswer": { "@type": "Answer", "text": "This free invoice generator focuses on clean, text-based invoices that work universally. For logo support and advanced customization like custom colors and templates, consider upgrading to a full invoicing solution like QuickBooks or FreshBooks, which also handle payment tracking and recurring invoices." } },
            { "@type": "Question", "name": "What information should I include on an invoice?", "acceptedAnswer": { "@type": "Answer", "text": "A professional invoice should include your business name and contact information, the client's name and address, a unique invoice number, the invoice date and payment due date, an itemized list of services or products with quantities and rates, applicable taxes, the total amount due, and payment terms or notes." } },
            { "@type": "Question", "name": "How should I number my invoices?", "acceptedAnswer": { "@type": "Answer", "text": "Invoice numbers should be unique and sequential to maintain organized records. Common formats include simple sequential numbers (INV-001, INV-002), date-based numbers (2024-001), or client-based prefixes (ACME-001). Consistent numbering helps with bookkeeping, tax filing, and resolving any payment disputes." } },
            { "@type": "Question", "name": "What payment terms should I put on my invoice?", "acceptedAnswer": { "@type": "Answer", "text": "Common payment terms include Net 30 (payment due within 30 days), Net 15, or Due on Receipt. You can specify these in the Notes field. Many small businesses also include accepted payment methods, late payment penalties, and early payment discounts to encourage prompt payment from clients." } }
          ]
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Free Invoice Online",
          "description": "Step-by-step guide to creating a professional invoice using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter business details", "text": "Fill in your business name, address, email, and phone number at the top of the invoice form." },
            { "@type": "HowToStep", "name": "Add client info", "text": "Enter your client's name, company, and billing address in the Bill To section." },
            { "@type": "HowToStep", "name": "Add line items", "text": "Add each product or service with a description, quantity, and unit rate. The tool calculates line totals automatically." },
            { "@type": "HowToStep", "name": "Set tax rate and terms", "text": "Enter your applicable tax rate and any payment terms or notes, such as Net 30 or accepted payment methods." },
            { "@type": "HowToStep", "name": "Download as PDF", "text": "Click the Print / Save as PDF button and select Save as PDF in the print dialog to download your finished invoice." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="invoice-generator" />
      </div>
    </>
  );
}
