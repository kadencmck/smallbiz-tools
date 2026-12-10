"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type BusinessModel = "product" | "service" | "marketplace" | "subscription";

interface FormData {
  businessName: string;
  industry: string;
  businessModel: BusinessModel;
  targetMarket: string;
  fundingNeeded: boolean;
}

function generatePlan(data: FormData): { title: string; content: string }[] {
  const { businessName, industry, businessModel, targetMarket, fundingNeeded } = data;
  const name = businessName || "[Your Business Name]";
  const ind = industry || "[Your Industry]";
  const market = targetMarket || "[Your Target Market]";

  const modelDescriptions: Record<BusinessModel, string> = {
    product: "selling physical or digital products",
    service: "providing professional services",
    marketplace: "connecting buyers and sellers through a platform",
    subscription: "offering recurring subscription-based access",
  };

  const modelRevenue: Record<BusinessModel, string> = {
    product: `Revenue will be generated through direct product sales. Consider pricing strategies including cost-plus pricing, competitive pricing, and value-based pricing. Plan for inventory management, shipping logistics, and return policies.`,
    service: `Revenue will come from service fees, hourly billing, or project-based pricing. Develop a clear service menu with tiered pricing options. Consider retainer agreements for recurring revenue stability.`,
    marketplace: `Revenue will be generated through transaction fees, listing fees, and/or premium placement charges. Plan for a commission structure that attracts both buyers and sellers while maintaining profitability.`,
    subscription: `Revenue will come from recurring subscription payments. Design tiered pricing plans (e.g., Basic, Pro, Enterprise) to capture different market segments. Focus on reducing churn and maximizing lifetime customer value.`,
  };

  const sections: { title: string; content: string }[] = [
    {
      title: "1. Executive Summary",
      content: `${name} is a ${ind} company focused on ${modelDescriptions[businessModel]}. The business targets ${market} and aims to establish itself as a trusted provider in the ${ind} space.

Mission Statement: ${name} exists to deliver exceptional value to ${market} through innovative ${businessModel === "product" ? "products" : businessModel === "service" ? "services" : businessModel === "marketplace" ? "marketplace solutions" : "subscription offerings"} in the ${ind} industry.

Vision Statement: To become the leading ${ind} ${businessModel} provider for ${market}, known for quality, reliability, and customer satisfaction.

Key Objectives:
- Achieve profitability within the first 18 months of operation
- Build a loyal customer base of repeat buyers/users
- Establish strong brand recognition in the ${ind} sector
- Develop scalable systems and processes for sustainable growth`,
    },
    {
      title: "2. Company Description",
      content: `Company Name: ${name}
Industry: ${ind}
Business Model: ${businessModel.charAt(0).toUpperCase() + businessModel.slice(1)}
Legal Structure: [To be determined - see Business Structure Comparison tool]

${name} operates in the ${ind} industry with a ${businessModel}-based business model. The company was founded to address unmet needs in the ${market} segment.

Company Values:
- Customer-first approach in all decisions
- Continuous improvement and innovation
- Transparency and integrity in business dealings
- Sustainable and responsible business practices

Location & Facilities: [Describe your physical location, remote setup, or hybrid model]

Key Milestones:
- Phase 1 (Months 1-3): Business setup, branding, initial product/service development
- Phase 2 (Months 4-6): Soft launch, gather feedback, iterate
- Phase 3 (Months 7-12): Full launch, marketing push, scale operations
- Phase 4 (Year 2): Expand offerings, grow team, optimize profitability`,
    },
    {
      title: "3. Market Analysis",
      content: `Industry Overview:
The ${ind} industry is [growing/stable/evolving]. Research current market size, growth rate, and key trends affecting the industry. Include relevant statistics and data sources.

Target Market: ${market}

Customer Profile:
- Demographics: [Age, income, location, education level of your ideal customer]
- Psychographics: [Values, interests, lifestyle, pain points]
- Buying Behavior: [How they discover and purchase ${businessModel === "product" ? "products" : "services"} like yours]
- Market Size: [Estimated number of potential customers and total addressable market]

Competitive Analysis:
Identify 3-5 direct competitors and analyze:
- Competitor 1: [Name, strengths, weaknesses, market share, pricing]
- Competitor 2: [Name, strengths, weaknesses, market share, pricing]
- Competitor 3: [Name, strengths, weaknesses, market share, pricing]

Competitive Advantage:
${name} differentiates through:
- [Unique value proposition #1]
- [Unique value proposition #2]
- [Unique value proposition #3]

Market Trends & Opportunities:
- [Trend 1 and how ${name} is positioned to capitalize]
- [Trend 2 and how ${name} is positioned to capitalize]
- [Emerging opportunity in the ${ind} space]`,
    },
    {
      title: "4. Organization & Management",
      content: `Organizational Structure:
${name} will operate with a [flat/hierarchical] organizational structure designed for agility and clear decision-making.

Leadership Team:
- Founder/CEO: [Your name and relevant experience]
- [Key Role #2]: [Name/TBD and responsibilities]
- [Key Role #3]: [Name/TBD and responsibilities]

Advisory Board (if applicable):
- [Industry expert who provides strategic guidance]
- [Financial/legal advisor]

Hiring Plan:
- Phase 1: Founder + [any co-founders or initial hires]
- Phase 2: Add [key operational roles]
- Phase 3: Expand team with [growth roles - sales, marketing, support]

Key Partnerships & Outsourced Functions:
- Accounting/Bookkeeping: [In-house or outsourced]
- Legal: [Law firm or legal service]
- Technology: [Development team or agency]
- Marketing: [In-house or agency support]`,
    },
    {
      title: `5. ${businessModel === "product" ? "Product" : businessModel === "service" ? "Service" : businessModel === "marketplace" ? "Platform" : "Subscription"} Line`,
      content: `Core Offering:
${name} provides ${modelDescriptions[businessModel]} to ${market}.

${businessModel === "product" ? `Product Details:
- Product 1: [Description, features, pricing]
- Product 2: [Description, features, pricing]
- Product 3: [Description, features, pricing]

Product Development Roadmap:
- Current: MVP or initial product line
- 6 months: Add features/variants based on customer feedback
- 12 months: Expand product line, consider complementary products

Supply Chain & Manufacturing:
- Sourcing: [Where materials/products come from]
- Production: [Manufacturing process or fulfillment method]
- Quality Control: [How you ensure product quality]
- Inventory Management: [Strategy for stock levels]` : businessModel === "service" ? `Service Offerings:
- Service 1: [Description, deliverables, pricing model]
- Service 2: [Description, deliverables, pricing model]
- Service 3: [Description, deliverables, pricing model]

Service Delivery Process:
1. Client onboarding and needs assessment
2. Proposal/scope of work creation
3. Service delivery and regular check-ins
4. Quality review and client feedback
5. Ongoing support and relationship management

Capacity Planning:
- Current capacity: [X clients/projects simultaneously]
- Growth plan: [How you'll scale service delivery]` : businessModel === "marketplace" ? `Platform Features:
- For Buyers: [Key features and user experience]
- For Sellers: [Key features, tools, and dashboard]
- Trust & Safety: [Verification, reviews, dispute resolution]

Platform Development:
- MVP Features: [Minimum viable marketplace features]
- Phase 2: [Enhanced features based on user feedback]
- Phase 3: [Advanced features, mobile app, API integrations]` : `Subscription Tiers:
- Basic Plan: $[X]/month - [Features included]
- Pro Plan: $[X]/month - [Features included]
- Enterprise Plan: $[X]/month - [Features included]

Subscription Value Proposition:
- Continuous updates and new features
- Priority customer support
- Exclusive access to premium content/tools
- Community access and networking opportunities`}

Intellectual Property:
- [Trademarks, patents, copyrights, or trade secrets to protect]`,
    },
    {
      title: "6. Marketing & Sales Strategy",
      content: `Brand Positioning:
${name} positions itself as a [premium/affordable/innovative/reliable] ${ind} ${businessModel} for ${market}.

Marketing Channels:
- Content Marketing: Blog posts, guides, and educational content about ${ind}
- Social Media: [Primary platforms for reaching ${market}]
- Email Marketing: Newsletter, drip campaigns, promotional offers
- SEO: Organic search targeting "${ind}" and related keywords
- Paid Advertising: [Google Ads, social media ads, display advertising]
- Partnerships: [Co-marketing opportunities, affiliate programs]

Sales Strategy:
${businessModel === "service" ? `- Consultative selling approach with free initial consultations
- Referral program with incentives for existing clients
- Case studies and testimonials to build credibility
- LinkedIn outreach and professional networking` : businessModel === "product" ? `- Direct-to-consumer through website/online store
- Retail partnerships (if applicable)
- Amazon/marketplace distribution
- Wholesale and bulk pricing for B2B customers` : businessModel === "marketplace" ? `- Seed the marketplace with early adopter incentives
- Launch promotions for both buyers and sellers
- Referral program for organic growth
- Strategic partnerships with industry organizations` : `- Free trial or freemium tier to drive sign-ups
- Self-serve onboarding with product-led growth
- Annual billing discounts to improve cash flow
- Upgrade prompts based on usage thresholds`}

Customer Retention:
- Excellent customer support and responsiveness
- Loyalty program or repeat customer discounts
- Regular communication and value-added content
- Continuous product/service improvement based on feedback

Pricing Strategy:
${modelRevenue[businessModel]}

Marketing Budget Allocation (Suggested):
- Digital Advertising: 30%
- Content Creation: 25%
- Social Media: 15%
- Email Marketing: 10%
- Events/Networking: 10%
- Other: 10%`,
    },
    {
      title: "7. Financial Projections",
      content: `Revenue Projections (Year 1):
- Month 1-3: $[X] (launch phase, building initial customer base)
- Month 4-6: $[X] (growth phase, marketing efforts gaining traction)
- Month 7-9: $[X] (scaling phase, repeat customers and referrals)
- Month 10-12: $[X] (optimization phase, steady revenue growth)
- Year 1 Total: $[X]

Expense Projections (Monthly):
- Fixed Costs:
  * Rent/workspace: $[X]
  * Software/tools: $[X]
  * Insurance: $[X]
  * Salaries: $[X]
  * Loan payments: $[X]

- Variable Costs:
  * Cost of goods sold: $[X]
  * Marketing/advertising: $[X]
  * Transaction fees: $[X]
  * Shipping/delivery: $[X]

Break-Even Analysis:
- Monthly fixed costs: $[X]
- Average revenue per ${businessModel === "product" ? "unit" : businessModel === "subscription" ? "subscriber" : "transaction"}: $[X]
- Average variable cost per ${businessModel === "product" ? "unit" : businessModel === "subscription" ? "subscriber" : "transaction"}: $[X]
- Break-even point: [X] ${businessModel === "product" ? "units" : businessModel === "subscription" ? "subscribers" : "transactions"} per month

Cash Flow Considerations:
- Starting capital needed: $[X]
- Months to positive cash flow: [X]
- Emergency fund recommendation: 3-6 months of operating expenses

Three-Year Projections:
- Year 1 Revenue: $[X] | Net Profit: $[X]
- Year 2 Revenue: $[X] | Net Profit: $[X]
- Year 3 Revenue: $[X] | Net Profit: $[X]`,
    },
  ];

  if (fundingNeeded) {
    sections.push({
      title: "8. Funding Request",
      content: `Funding Required: $[Total amount needed]

Use of Funds:
- Product/Service Development: $[X] ([X]%)
- Marketing & Customer Acquisition: $[X] ([X]%)
- Operations & Infrastructure: $[X] ([X]%)
- Working Capital: $[X] ([X]%)
- Hiring: $[X] ([X]%)

Funding Timeline:
- Immediate needs (Month 1-3): $[X] for [specific purposes]
- Near-term needs (Month 4-6): $[X] for [specific purposes]
- Growth capital (Month 7-12): $[X] for [specific purposes]

Preferred Funding Sources:
- [ ] Personal savings / bootstrapping
- [ ] Friends and family round
- [ ] Angel investors
- [ ] Venture capital
- [ ] Small business loan (SBA)
- [ ] Business line of credit
- [ ] Crowdfunding
- [ ] Grants

Return on Investment:
- Expected ROI for investors: [X]% over [X] years
- Projected company valuation at Year 3: $[X]
- Exit strategy: [Acquisition / IPO / Profit distribution / Buyback]

Investor Protections:
- Regular financial reporting (monthly/quarterly)
- Board seat or advisory role for lead investors
- Clear milestones tied to fund disbursement`,
    });
  }

  sections.push({
    title: `${fundingNeeded ? "9" : "8"}. Appendix`,
    content: `Supporting Documents to Include:
- Detailed financial spreadsheets and models
- Market research data and sources
- Resumes of key team members
- Product photos, mockups, or screenshots
- Letters of intent from potential customers or partners
- Legal documents (incorporation papers, licenses, permits)
- Technical specifications or architecture diagrams
- Customer testimonials or beta user feedback`,
  });

  return sections;
}

export default function BusinessPlanGenerator() {
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    industry: "",
    businessModel: "service",
    targetMarket: "",
    fundingNeeded: false,
  });
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plan = generatePlan(formData);

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    setGenerated(true);
    setCopied(false);
  };

  const handleCopyAll = useCallback(() => {
    const text = plan
      .map((s) => `${s.title}\n${"=".repeat(s.title.length)}\n\n${s.content}`)
      .join("\n\n---\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [plan]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Plan Outline Generator</h1>
        <p className="text-[var(--muted)]">
          Fill in your business details below to generate a complete, customized business
          plan outline. Use it as a starting framework to develop your full plan.
        </p>
      </div>

      {/* Form */}
      <div className="border border-[var(--border)] rounded-lg p-6 mb-8 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Business Name</label>
          <input
            type="text"
            value={formData.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            placeholder="e.g., Acme Solutions"
            className="w-full border border-[var(--border)] rounded-md px-3 py-2 bg-[var(--surface)] text-[var(--foreground)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Industry</label>
          <input
            type="text"
            value={formData.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            placeholder="e.g., Health & Wellness, Technology, Food & Beverage"
            className="w-full border border-[var(--border)] rounded-md px-3 py-2 bg-[var(--surface)] text-[var(--foreground)]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Business Model</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(["product", "service", "marketplace", "subscription"] as BusinessModel[]).map(
              (model) => (
                <button
                  key={model}
                  onClick={() => handleChange("businessModel", model)}
                  className={`border rounded-md px-3 py-2 text-sm capitalize transition-colors ${
                    formData.businessModel === model
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white font-medium"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                  }`}
                >
                  {model}
                </button>
              )
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Target Market</label>
          <input
            type="text"
            value={formData.targetMarket}
            onChange={(e) => handleChange("targetMarket", e.target.value)}
            placeholder="e.g., Small business owners, busy parents, remote workers"
            className="w-full border border-[var(--border)] rounded-md px-3 py-2 bg-[var(--surface)] text-[var(--foreground)]"
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium">Will you need external funding?</label>
          <button
            onClick={() => handleChange("fundingNeeded", !formData.fundingNeeded)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              formData.fundingNeeded ? "bg-[var(--accent)]" : "bg-[var(--border)]"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                formData.fundingNeeded ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-sm text-[var(--muted)]">
            {formData.fundingNeeded ? "Yes" : "No"}
          </span>
        </div>

        <button
          onClick={handleGenerate}
          className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium transition-colors"
        >
          Generate Business Plan Outline
        </button>
      </div>

      {/* Generated Plan */}
      {generated && (
        <div className="print-section">
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={handleCopyAll}
              className="px-4 py-2 border border-[var(--border)] rounded-md text-sm hover:border-[var(--accent)] transition-colors"
            >
              {copied ? "Copied!" : "Copy Entire Plan"}
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 border border-[var(--border)] rounded-md text-sm hover:border-[var(--accent)] transition-colors"
            >
              Print Plan
            </button>
          </div>

          <div className="border border-[var(--border)] rounded-lg overflow-hidden">
            <div className="bg-[var(--surface)] px-6 py-4 border-b border-[var(--border)]">
              <h2 className="text-xl font-bold">
                {formData.businessName || "Your Business"} - Business Plan
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">
                {formData.industry || "Industry"} |{" "}
                {formData.businessModel.charAt(0).toUpperCase() +
                  formData.businessModel.slice(1)}{" "}
                Model | Target: {formData.targetMarket || "TBD"}
              </p>
            </div>

            {plan.map((section, i) => (
              <div
                key={i}
                className={`px-6 py-5 ${
                  i < plan.length - 1 ? "border-b border-[var(--border)]" : ""
                }`}
              >
                <h3 className="text-lg font-semibold mb-3">{section.title}</h3>
                <div className="whitespace-pre-wrap text-sm text-[var(--muted)] leading-relaxed">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.liveplan.com"
        label="Need a More Detailed Plan? Try LivePlan"
        description="LivePlan offers step-by-step business plan software with financial forecasting, industry benchmarks, and investor-ready formatting. Great for SBA loans and pitch decks."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-12 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          How to Write a Business Plan for Your Small Business
        </h2>
        <p>
          A well-crafted business plan is one of the most important documents any entrepreneur
          can create. Whether you are seeking funding from investors, applying for a small
          business loan, or simply organizing your thoughts before launch, a business plan
          provides the roadmap for your company&apos;s success. It forces you to think critically
          about every aspect of your business, from market analysis to financial projections.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Why Every Small Business Needs a Plan
        </h3>
        <p>
          Studies consistently show that businesses with formal plans grow faster and are more
          likely to survive their first five years. A business plan is not just a document for
          banks and investors - it is your strategic guide. It helps you identify potential
          problems before they become costly mistakes, set realistic goals and milestones,
          and communicate your vision to partners, employees, and stakeholders.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Key Sections of a Business Plan
        </h3>
        <p>
          The executive summary is your elevator pitch on paper. It should concisely describe
          what your business does, who it serves, and why it will succeed. The market analysis
          section demonstrates that you understand your industry, competitors, and target
          customers. Financial projections show that you have a realistic path to profitability.
          If you are seeking funding, the funding request section clearly states how much capital
          you need and exactly how it will be used to grow the business.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Tips for a Compelling Business Plan
        </h3>
        <p>
          Keep your plan clear and concise. Use real data and research to back up your claims.
          Be honest about risks and challenges, and explain your mitigation strategies. Update
          your plan regularly as your business evolves. Use visuals like charts and graphs to
          make financial data more digestible. Most importantly, let your passion and expertise
          shine through - investors and lenders want to see that you deeply understand your
          market and have the drive to succeed.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Write the Executive Summary Last", text: "Even though it comes first, write it after completing all other sections. It should distill your entire plan into a compelling 1-2 page overview." },
            { title: "Back Claims with Data", text: "\"The market is huge\" is not convincing. \"The US pet care market is $150B and growing 6% annually (IBISWorld 2024)\" is. Cite specific sources for every market claim." },
            { title: "Be Honest About Competition", text: "Saying \"we have no competitors\" signals naivety. Investors and lenders want to see that you understand the competitive landscape and have a credible differentiation strategy." },
            { title: "Include Realistic Financial Projections", text: "Project 3-5 years of revenue, expenses, and cash flow. Base numbers on bottom-up assumptions (e.g., 50 customers x $200/mo) rather than top-down market share guesses." },
            { title: "Define Your Customer Clearly", text: "\"Small businesses\" is too broad. \"Independent coffee shops in metro areas with 2-5 employees\" is a customer you can actually find and market to." },
            { title: "Keep It Under 25 Pages", text: "Investors and loan officers skim. A focused 15-20 page plan with clear sections and visuals is far more effective than a 60-page document no one will finish." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Describe your business concept", desc: "Enter your business name, industry, and a brief description of what you sell and who you serve. This forms the foundation of your plan." },
            { step: "Define your target market", desc: "Specify your ideal customer demographics, the problem you solve, and the market size. The more specific, the stronger your plan." },
            { step: "Outline your business model", desc: "Describe how you make money: pricing, revenue streams, cost structure, and sales channels. Include your competitive advantage." },
            { step: "Add financial details", desc: "Enter your startup costs, monthly expenses, revenue projections, and funding needs. The tool structures these into professional financial tables." },
            { step: "Generate and refine", desc: "Review the generated plan section by section. Add industry-specific details, supporting data, and your personal insights to make it compelling." },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">{i + 1}</span>
              <div>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "How long should a business plan be?",
              a: "A typical business plan ranges from 15 to 30 pages, though length varies by purpose. A lean startup plan for internal use can be as short as one to two pages. Plans for bank loans or SBA applications usually need 20 to 30 pages with detailed financials. Investor pitch plans should be concise and compelling, typically 15 to 20 pages. Focus on quality and clarity over length."
            },
            {
              q: "Do I need a business plan if I am not seeking funding?",
              a: "Absolutely. A business plan is valuable even if you are bootstrapping your business. It forces you to think critically about your market, competition, revenue model, and growth strategy. Research shows that entrepreneurs who write business plans are more likely to succeed because the planning process itself uncovers potential problems and opportunities before you invest significant time and money."
            },
            {
              q: "What is the most important section of a business plan?",
              a: "The executive summary is the most important section because it is often the only part that busy investors, lenders, or partners will read in full. It should clearly communicate what your business does, who your target market is, your competitive advantage, and your financial projections in one to two pages. Write it last, after completing all other sections, so it accurately summarizes the full plan."
            },
            {
              q: "How do I write financial projections for a new business?",
              a: "Start with your expected revenue by estimating the number of customers or units you can realistically sell each month and your pricing. Then list all fixed costs like rent and software and variable costs like materials and shipping. Use industry benchmarks to validate your assumptions. Project monthly for the first year and annually for years two and three. Be conservative and explain your assumptions clearly."
            },
            {
              q: "How often should I update my business plan?",
              a: "Review your business plan at least quarterly and update it whenever significant changes occur, such as entering a new market, launching a new product, or adjusting your pricing strategy. Many successful business owners treat their plan as a living document that evolves with their business. Regular updates keep your strategy aligned with market conditions and help you track progress against your original goals."
            },
            {
              q: "What is the difference between a business plan and a business model canvas?",
              a: "A business plan is a comprehensive written document covering all aspects of your business in detail, typically used for bank loans and investor presentations. A business model canvas is a one-page visual framework that maps out nine key elements of your business including value proposition, customer segments, and revenue streams. Many entrepreneurs start with a canvas for quick validation and then develop a full plan when seeking funding."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
