import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Receipt Maker - Generate & Download Professional Receipts",
  description:
    "Create professional receipts for free. Add items, taxes, and payment details, then download as PDF. No signup required. Ideal for small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Receipt Maker",
          "url": "https://smallbiz-tools.vercel.app/tools/receipt-maker",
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
            { "@type": "Question", "name": "Is this receipt maker free to use?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, this receipt maker is completely free with no signup, subscription, or hidden fees. You can create unlimited receipts, add as many line items as you need, and print or save them as PDF directly from your browser. All data stays in your browser and is never sent to any server." } },
            { "@type": "Question", "name": "Can I use this receipt for tax purposes?", "acceptedAnswer": { "@type": "Answer", "text": "Receipts generated with this tool contain all the essential information needed for tax documentation: business name, date, itemized list of goods or services, tax amount, total, and payment method. However, you should consult with your accountant about specific requirements in your jurisdiction, as some localities may require additional details like a tax ID number." } },
            { "@type": "Question", "name": "How do I save a receipt as a PDF?", "acceptedAnswer": { "@type": "Answer", "text": "Click the \"Print / Save as PDF\" button, then in the print dialog select \"Save as PDF\" as the printer destination. The receipt will be saved in its thermal-receipt style format. This works in all modern browsers including Chrome, Firefox, Safari, and Edge." } },
            { "@type": "Question", "name": "What is the difference between a receipt and an invoice?", "acceptedAnswer": { "@type": "Answer", "text": "A receipt is proof of a completed payment and is given after money has been received. An invoice is a request for payment and is sent before the transaction is complete. Receipts typically include the payment method and confirm the transaction is done, while invoices include payment terms and due dates for future payment." } },
            { "@type": "Question", "name": "Can I customize the receipt format?", "acceptedAnswer": { "@type": "Answer", "text": "This receipt maker generates receipts in a classic thermal-receipt style that is universally recognized. You can customize the store name, address, date, payment method, tax rate, and all line items. For more advanced customization like logos, custom fonts, or different layouts, consider a point-of-sale system like Square or Shopify POS." } },
            { "@type": "Question", "name": "Do I need to give customers a receipt?", "acceptedAnswer": { "@type": "Answer", "text": "Receipt requirements vary by state and country. Many US states require businesses to offer receipts for transactions over a certain amount, and some require them for all sales. Even where not legally required, providing receipts is a best practice for customer trust, return processing, warranty claims, and your own bookkeeping accuracy." } }
          ]
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Business Receipt",
          "description": "Step-by-step guide to creating a professional business receipt using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter business information", "text": "Fill in your store or business name and address at the top of the receipt form." },
            { "@type": "HowToStep", "name": "Add customer details", "text": "Optionally enter the customer's name and the transaction date." },
            { "@type": "HowToStep", "name": "Add line items", "text": "Add each product or service purchased with a description, quantity, and price. Totals calculate automatically." },
            { "@type": "HowToStep", "name": "Set payment method", "text": "Select how the customer paid — cash, credit card, check, or other — and enter the tax rate if applicable." },
            { "@type": "HowToStep", "name": "Print or save as PDF", "text": "Click Print / Save as PDF and choose Save as PDF in the dialog to download the finished receipt." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="receipt-maker" />
      </div>
    </>
  );
}
