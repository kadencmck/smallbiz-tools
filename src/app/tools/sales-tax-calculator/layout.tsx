import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Sales Tax Calculator - Calculate Tax Amount & Total Price",
  description:
    "Calculate sales tax instantly. Enter price and tax rate to find tax amount and total cost. Works for any US state tax rate. Free tool, no signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Sales Tax Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/sales-tax-calculator",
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
            { "@type": "Question", "name": "How do I calculate sales tax on a purchase?", "acceptedAnswer": { "@type": "Answer", "text": "To calculate sales tax, multiply the pre-tax price by the tax rate expressed as a decimal. For example, if an item costs $50 and the sales tax rate is 8%, the tax is $50 x 0.08 = $4.00, making the total $54.00. This calculator handles both adding tax to a price and extracting tax from a tax-inclusive total automatically." } },
            { "@type": "Question", "name": "Which US states have no sales tax?", "acceptedAnswer": { "@type": "Answer", "text": "Five states have no state-level sales tax: Alaska, Delaware, Montana, New Hampshire, and Oregon. However, Alaska allows local municipalities to impose their own sales taxes, so some Alaska residents do pay sales tax. These states fund their budgets through other means like higher income taxes or property taxes." } },
            { "@type": "Question", "name": "What is the difference between tax-exclusive and tax-inclusive pricing?", "acceptedAnswer": { "@type": "Answer", "text": "Tax-exclusive pricing shows the price before tax, with tax added at checkout, which is the standard in the United States. Tax-inclusive pricing means the displayed price already includes tax, which is common in Europe and many other countries. When extracting tax from an inclusive price, you divide by (1 + tax rate) rather than simply subtracting the tax percentage." } },
            { "@type": "Question", "name": "Do I need to charge sales tax for online sales?", "acceptedAnswer": { "@type": "Answer", "text": "Since the 2018 Supreme Court ruling in South Dakota v. Wayfair, states can require online sellers to collect sales tax even without a physical presence in the state, based on economic nexus thresholds. Most states set these thresholds at $100,000 in sales or 200 transactions per year. You should track your sales by state and register to collect tax wherever you meet the threshold." } },
            { "@type": "Question", "name": "What items are exempt from sales tax?", "acceptedAnswer": { "@type": "Answer", "text": "Sales tax exemptions vary significantly by state. Common exemptions include groceries (exempt in about 30 states), prescription medications, clothing (in some states like Pennsylvania and New Jersey), and certain medical devices. Many states also offer sales tax holidays, typically before the school year, when certain items can be purchased tax-free." } },
            { "@type": "Question", "name": "How do combined state and local tax rates work?", "acceptedAnswer": { "@type": "Answer", "text": "Your total sales tax rate is the sum of the state rate plus any county, city, and special district taxes. For example, in Los Angeles, California, the combined rate is about 9.5%, which includes the 7.25% state rate plus local additions. This calculator uses state-level rates, but your actual rate may be higher depending on your specific locality." } }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="sales-tax-calculator" />
      </div>
    </>
  );
}
