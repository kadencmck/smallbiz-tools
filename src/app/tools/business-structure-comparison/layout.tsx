import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Structure Comparison - LLC vs S-Corp vs C-Corp",
  description:
    "Compare business structures side by side: Sole Proprietorship, LLC, S-Corp, C-Corp, Partnership. Take our quiz to find the best structure for your business.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Structure Comparison Tool",
          "url": "https://smallbiz-tools.vercel.app/tools/business-structure-comparison",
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
            { "@type": "Question", "name": "What is the best business structure for a small business?", "acceptedAnswer": { "@type": "Answer", "text": "For most small businesses, an LLC (Limited Liability Company) is the best starting point. It provides personal asset protection, flexible tax treatment, and relatively simple maintenance. However, the ideal structure depends on your specific situation including number of owners, expected revenue, liability concerns, and whether you plan to seek outside investment. Use the quiz above to get a personalized recommendation." } },
            { "@type": "Question", "name": "What is the difference between an LLC and an S-Corp?", "acceptedAnswer": { "@type": "Answer", "text": "An LLC is a legal business entity, while S-Corp is a tax election. A single-member LLC is taxed like a sole proprietorship by default, with all profits subject to self-employment tax. An S-Corp election lets you split income into salary (subject to payroll taxes) and distributions (not subject to self-employment tax), potentially saving thousands in taxes. Many business owners form an LLC and then elect S-Corp tax treatment once profits exceed $50,000 to $60,000 annually." } },
            { "@type": "Question", "name": "How much does it cost to form an LLC?", "acceptedAnswer": { "@type": "Answer", "text": "LLC formation costs vary significantly by state. State filing fees range from $50 in states like Kentucky to $500 in Massachusetts. Most states also charge annual fees or franchise taxes ranging from $0 to $800 per year. Beyond state fees, you may want to budget for an operating agreement ($0 if DIY, $500 to $2,000 if attorney-drafted), a registered agent service ($100 to $300 per year), and an EIN from the IRS (free)." } },
            { "@type": "Question", "name": "Can I change my business structure later?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can change your business structure, though some transitions are simpler than others. Converting a sole proprietorship to an LLC is straightforward. Electing S-Corp status for an existing LLC requires filing IRS Form 2553. Converting an LLC to a C-Corp is more involved and may have tax consequences. While conversions are possible, they can be costly and time-consuming, so it pays to choose the right structure from the start." } },
            { "@type": "Question", "name": "Do I need a lawyer to form an LLC or corporation?", "acceptedAnswer": { "@type": "Answer", "text": "You are not legally required to hire a lawyer, and many business owners successfully file on their own using online services. However, consulting an attorney is recommended if you have multiple owners, significant assets to protect, complex tax situations, or operate in a heavily regulated industry. A business attorney can draft a proper operating agreement and ensure your formation documents comply with state requirements." } },
            { "@type": "Question", "name": "What is double taxation and how do I avoid it?", "acceptedAnswer": { "@type": "Answer", "text": "Double taxation occurs with C-Corporations where profits are taxed at the corporate level (21% federal rate) and then again when distributed to shareholders as dividends (up to 20% capital gains rate). You can avoid double taxation by choosing a pass-through entity like a sole proprietorship, LLC, S-Corp, or partnership, where profits flow directly to owners' personal tax returns. Many small businesses avoid C-Corp status for this reason unless they need to attract venture capital investors." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-structure-comparison" />
      </div>
    </>
  );
}
