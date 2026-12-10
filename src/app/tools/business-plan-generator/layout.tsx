import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Plan Outline Generator - Create Your Plan in Minutes",
  description:
    "Generate a complete business plan outline customized to your business. Enter your details and get a professional plan with all key sections. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Plan Outline Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/business-plan-generator",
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
            { "@type": "Question", "name": "How long should a business plan be?", "acceptedAnswer": { "@type": "Answer", "text": "A typical business plan ranges from 15 to 30 pages, though length varies by purpose. A lean startup plan for internal use can be as short as one to two pages. Plans for bank loans or SBA applications usually need 20 to 30 pages with detailed financials. Investor pitch plans should be concise and compelling, typically 15 to 20 pages. Focus on quality and clarity over length." } },
            { "@type": "Question", "name": "Do I need a business plan if I am not seeking funding?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. A business plan is valuable even if you are bootstrapping your business. It forces you to think critically about your market, competition, revenue model, and growth strategy. Research shows that entrepreneurs who write business plans are more likely to succeed because the planning process itself uncovers potential problems and opportunities before you invest significant time and money." } },
            { "@type": "Question", "name": "What is the most important section of a business plan?", "acceptedAnswer": { "@type": "Answer", "text": "The executive summary is the most important section because it is often the only part that busy investors, lenders, or partners will read in full. It should clearly communicate what your business does, who your target market is, your competitive advantage, and your financial projections in one to two pages. Write it last, after completing all other sections, so it accurately summarizes the full plan." } },
            { "@type": "Question", "name": "How do I write financial projections for a new business?", "acceptedAnswer": { "@type": "Answer", "text": "Start with your expected revenue by estimating the number of customers or units you can realistically sell each month and your pricing. Then list all fixed costs like rent and software and variable costs like materials and shipping. Use industry benchmarks to validate your assumptions. Project monthly for the first year and annually for years two and three. Be conservative and explain your assumptions clearly." } },
            { "@type": "Question", "name": "How often should I update my business plan?", "acceptedAnswer": { "@type": "Answer", "text": "Review your business plan at least quarterly and update it whenever significant changes occur, such as entering a new market, launching a new product, or adjusting your pricing strategy. Many successful business owners treat their plan as a living document that evolves with their business. Regular updates keep your strategy aligned with market conditions and help you track progress against your original goals." } },
            { "@type": "Question", "name": "What is the difference between a business plan and a business model canvas?", "acceptedAnswer": { "@type": "Answer", "text": "A business plan is a comprehensive written document covering all aspects of your business in detail, typically used for bank loans and investor presentations. A business model canvas is a one-page visual framework that maps out nine key elements of your business including value proposition, customer segments, and revenue streams. Many entrepreneurs start with a canvas for quick validation and then develop a full plan when seeking funding." } },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create a Business Plan",
          "description": "Step-by-step guide to creating a complete business plan using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter business basics", "text": "Provide your business name, industry, location, and a brief description of what your business does." },
            { "@type": "HowToStep", "name": "Define your market", "text": "Describe your target customers, the problem you solve, and who your main competitors are." },
            { "@type": "HowToStep", "name": "Set financial projections", "text": "Enter your expected revenue, startup costs, and monthly expenses to generate a financial overview." },
            { "@type": "HowToStep", "name": "Add differentiators", "text": "Explain what makes your business unique — your competitive advantage, value proposition, or proprietary approach." },
            { "@type": "HowToStep", "name": "Generate and download plan", "text": "Click Generate Plan to produce a complete business plan outline, then save or print it as a PDF." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-plan-generator" />
      </div>
    </>
  );
}
