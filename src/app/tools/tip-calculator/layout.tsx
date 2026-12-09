import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Tip Calculator - Calculate Tips & Split Bills Easily",
  description:
    "Calculate tips and split bills between multiple people. Choose tip percentage or enter a custom amount. Free and simple to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Tip Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/tip-calculator",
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
            { "@type": "Question", "name": "How much should you tip at a restaurant?", "acceptedAnswer": { "@type": "Answer", "text": "In the United States, the standard tip for restaurant service is 15-20% of the pre-tax bill. A 15% tip is appropriate for satisfactory service, 18-20% for good service, and 25% or more for exceptional service. Always base your tip on the pre-tax subtotal rather than the total amount that includes sales tax, as tipping on the tax amount is not expected." } },
            { "@type": "Question", "name": "Should I tip on the pre-tax or post-tax amount?", "acceptedAnswer": { "@type": "Answer", "text": "Etiquette experts recommend tipping on the pre-tax subtotal of your bill. Sales tax is a government charge and not part of the service you received, so it should not factor into your tip calculation. That said, tipping on the post-tax total is a minor difference and some people prefer the simplicity of calculating the tip on the total shown on the receipt." } },
            { "@type": "Question", "name": "How do you split a bill evenly with a group?", "acceptedAnswer": { "@type": "Answer", "text": "The simplest approach is to add the tip to the total bill and divide by the number of people. This calculator does that math for you automatically. Some groups prefer to have each person calculate their own share based on what they ordered, but even splitting is faster and avoids awkward conversations. For large parties, check if the restaurant has already added an automatic gratuity." } },
            { "@type": "Question", "name": "Do you tip on takeout orders?", "acceptedAnswer": { "@type": "Answer", "text": "Tipping on takeout has become more common, especially since 2020, but it is still considered optional. A tip of 10-15% is a generous gesture for takeout orders, particularly if the order is large, complex, or required special preparation. If you are picking up a simple order, a tip of a few dollars or no tip at all is generally acceptable." } },
            { "@type": "Question", "name": "How much should you tip for delivery?", "acceptedAnswer": { "@type": "Answer", "text": "For food delivery, a tip of 15-20% of the order total is standard, with a minimum of $3-5 for smaller orders. Consider tipping more during bad weather, late-night deliveries, or when the driver has to navigate difficult parking or stairs. Delivery drivers often rely on tips as a significant portion of their income, so tipping generously for good service is appreciated." } },
            { "@type": "Question", "name": "Is it rude not to tip?", "acceptedAnswer": { "@type": "Answer", "text": "In the United States, not tipping for sit-down restaurant service is generally considered rude because servers often earn a reduced hourly wage with the expectation that tips will make up the difference. If you received poor service, it is better to leave a smaller tip (such as 10%) and speak to a manager rather than leaving nothing at all. Tipping customs vary significantly by country, so research local norms when traveling abroad." } },
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="tip-calculator" />
      </div>
    </>
  );
}
