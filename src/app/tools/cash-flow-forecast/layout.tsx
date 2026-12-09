import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Cash Flow Forecast Tool - 12-Month Projection",
  description:
    "Forecast your cash flow for the next 12 months. Track income, expenses, and cash runway with visual charts. Free small business cash flow calculator.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Cash Flow Forecast Tool",
          "url": "https://smallbiz-tools.vercel.app/tools/cash-flow-forecast",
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
            { "@type": "Question", "name": "What is a cash flow forecast and why is it important?", "acceptedAnswer": { "@type": "Answer", "text": "A cash flow forecast is a projection of your business's expected cash inflows and outflows over a future period, typically 12 months. It is important because it helps you anticipate when your business might run short on cash, giving you time to arrange financing, adjust spending, or accelerate collections. Even profitable businesses can fail if they run out of cash at the wrong time." } },
            { "@type": "Question", "name": "What is the difference between cash flow and profit?", "acceptedAnswer": { "@type": "Answer", "text": "Profit is the difference between revenue earned and expenses incurred over a period, calculated on an accrual basis. Cash flow tracks the actual movement of money in and out of your bank account. You can be profitable on paper but cash-poor if customers pay late while your bills are due now. Cash flow focuses on timing, which is why it is critical for day-to-day business survival." } },
            { "@type": "Question", "name": "What is cash runway and how do I calculate it?", "acceptedAnswer": { "@type": "Answer", "text": "Cash runway is the number of months your business can continue operating before running out of cash at its current burn rate. Calculate it by dividing your current cash balance by your monthly net cash burn (expenses minus revenue). For example, if you have $30,000 in the bank and burn $5,000 more than you earn each month, your runway is six months. Most advisors recommend maintaining at least three to six months of runway." } },
            { "@type": "Question", "name": "How do I improve my business cash flow?", "acceptedAnswer": { "@type": "Answer", "text": "Start by invoicing promptly and following up on overdue payments. Negotiate longer payment terms with suppliers while shortening terms for your customers. Offer early payment discounts to incentivize faster customer payments. Reduce unnecessary subscriptions and recurring costs. Build a cash reserve during strong months to cover lean periods. Consider a business line of credit as a safety net before you actually need it." } },
            { "@type": "Question", "name": "How often should I update my cash flow forecast?", "acceptedAnswer": { "@type": "Answer", "text": "Review and update your cash flow forecast at least monthly, and more frequently during periods of rapid growth or financial stress. Update it whenever you sign a large contract, lose a major client, or plan a significant purchase. The forecast is only useful if it reflects your current situation. Many successful business owners review their cash position weekly and update the forecast as conditions change." } },
            { "@type": "Question", "name": "What are common cash flow mistakes small businesses make?", "acceptedAnswer": { "@type": "Answer", "text": "The most common mistakes include failing to separate profit from cash flow, not accounting for seasonal revenue fluctuations, underestimating tax obligations and setting aside too little for quarterly payments, over-investing in inventory, extending overly generous payment terms to customers, and not maintaining a cash reserve for emergencies. Regular forecasting helps you avoid all of these traps." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="cash-flow-forecast" />
      </div>
    </>
  );
}
