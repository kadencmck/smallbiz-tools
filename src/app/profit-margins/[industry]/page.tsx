import { notFound } from "next/navigation";
import Link from "next/link";
import { industries, getIndustryBySlug } from "@/data/industries";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return industries.map((industry) => ({
    industry: industry.slug,
  }));
}

function MarginBar({ margin }: { margin: number }) {
  const getColor = (m: number) => {
    if (m >= 30) return "bg-green-500";
    if (m >= 20) return "bg-emerald-500";
    if (m >= 15) return "bg-yellow-500";
    if (m >= 10) return "bg-orange-500";
    return "bg-red-500";
  };

  const getLabel = (m: number) => {
    if (m >= 30) return "High";
    if (m >= 20) return "Above Average";
    if (m >= 15) return "Average";
    if (m >= 10) return "Below Average";
    return "Low";
  };

  return (
    <div className="my-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          Average Profit Margin
        </span>
        <span className="text-sm font-medium text-gray-600">
          {getLabel(margin)}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
        <div
          className={`h-6 rounded-full ${getColor(margin)} flex items-center justify-end pr-3 transition-all duration-500`}
          style={{ width: `${Math.min(margin * 2, 100)}%` }}
        >
          <span className="text-white text-sm font-bold">{margin}%</span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>0%</span>
        <span>10%</span>
        <span>20%</span>
        <span>30%</span>
        <span>40%</span>
        <span>50%</span>
      </div>
    </div>
  );
}

function generateContent(industry: NonNullable<ReturnType<typeof getIndustryBySlug>>) {
  const { name, avgMargin, category, tips } = industry;

  const marginLevel =
    avgMargin >= 30
      ? "high"
      : avgMargin >= 20
        ? "above average"
        : avgMargin >= 15
          ? "moderate"
          : avgMargin >= 10
            ? "below average"
            : "thin";

  const marginContext =
    avgMargin >= 30
      ? `This places ${name.toLowerCase()} businesses among the more profitable small business categories, though it requires careful management to maintain these margins consistently.`
      : avgMargin >= 20
        ? `While this is a respectable margin, top-performing ${name.toLowerCase()} businesses can push well above this average through operational excellence and smart pricing strategies.`
        : avgMargin >= 15
          ? `This moderate margin means ${name.toLowerCase()} businesses need to manage costs carefully and find ways to differentiate to avoid a race to the bottom on pricing.`
          : avgMargin >= 10
            ? `With margins in this range, ${name.toLowerCase()} businesses must maintain tight cost controls and high revenue volume to generate meaningful profit.`
            : `These thin margins mean that even small changes in costs or revenue can swing a ${name.toLowerCase()} business from profitable to unprofitable, making financial discipline essential.`;

  const costDrivers: Record<string, string> = {
    "Food & Beverage": `In the ${name.toLowerCase()} industry, the primary cost drivers are food and ingredient costs (typically 25-35% of revenue), labor costs (25-35%), and occupancy expenses including rent and utilities (8-12%). Food waste is a hidden margin killer that can consume 4-10% of food purchases if not managed actively. Seasonal ingredient pricing fluctuations also impact margins, making menu engineering and supplier negotiations critical skills for ${name.toLowerCase()} operators.`,
    "Professional Services": `For ${name.toLowerCase()} businesses, the dominant cost driver is personnel, which typically represents 50-70% of revenue. Office space, technology infrastructure, and professional liability insurance add another 10-20%. Client acquisition costs through marketing, networking, and business development activities can run 5-15% of revenue. The key to maximizing margins is optimizing utilization rates -- the percentage of available hours that are billed to clients.`,
    Retail: `${name} businesses face cost of goods sold as their largest expense, typically 40-65% of revenue depending on the product category. Rent and occupancy costs in desirable retail locations can consume 8-15% of revenue. Staffing, inventory shrinkage, and markdowns on unsold merchandise are additional margin pressures. E-commerce fulfillment costs are a growing line item for retailers with online sales channels.`,
    Construction: `In the ${name.toLowerCase()} trade, materials and supplies typically account for 25-40% of project revenue, while labor costs represent 30-45%. Equipment ownership, maintenance, and fuel costs add another 5-15%. Insurance, bonding, and licensing requirements create fixed overhead that must be covered regardless of project volume. Estimating accuracy is crucial, as underbidding by even a few percentage points can eliminate project profit entirely.`,
    Healthcare: `${name} businesses face unique cost structures including clinical staff compensation (40-55% of revenue), medical supplies and equipment (10-20%), and malpractice insurance (3-8%). Regulatory compliance, credentialing, and continuing education add administrative overhead. Insurance reimbursement rates and claim denial rates directly impact revenue, while patient no-show rates reduce capacity utilization and effective margins.`,
    Technology: `For ${name.toLowerCase()} businesses, talent costs are the primary expense, typically consuming 50-65% of revenue for skilled developers, engineers, and consultants. Cloud infrastructure, software licenses, and development tools add 5-15%. Sales and marketing costs to acquire new clients or users can run 15-25% of revenue, especially for companies in growth mode. The scalability of technology products and services means margins can improve dramatically as revenue grows.`,
    "Beauty & Wellness": `${name} businesses face labor costs as their largest expense, typically 40-55% of revenue, since services are inherently labor-intensive. Product costs for professional-grade supplies run 8-15%. Rent for client-facing locations in desirable areas can consume 10-18% of revenue. Equipment maintenance, licensing, and ongoing education for practitioners add fixed overhead that must be managed carefully.`,
    Automotive: `In the ${name.toLowerCase()} industry, parts and materials typically account for 25-40% of revenue, while skilled technician labor represents 30-45%. Shop rent, equipment, and tool investments create significant fixed overhead. Insurance costs are notably high in automotive services due to liability exposure. Diagnostic technology subscriptions and ongoing training for new vehicle systems are growing cost factors.`,
    "Real Estate": `${name} businesses typically face labor and staffing as the largest expense at 35-50% of revenue. Property-related costs like rent, utilities, and maintenance of managed or leased space can consume 15-25%. Marketing and customer acquisition costs run 5-10%, while insurance and regulatory compliance add fixed overhead. Vehicle costs for field-based operations can be significant.`,
    Education: `For ${name.toLowerCase()} businesses, instructor and staff compensation is the dominant cost at 45-60% of revenue. Facility costs including rent, utilities, and maintenance run 15-25%. Equipment, materials, and curriculum development add 5-15%. Marketing and student acquisition costs, particularly in competitive markets, can consume 5-10% of revenue. Insurance and regulatory compliance create additional fixed costs.`,
  };

  const improvementStrategies: Record<string, string> = {
    "Food & Beverage": `Successful ${name.toLowerCase()} operators improve margins by implementing rigorous inventory management and waste tracking systems. Menu engineering -- analyzing the profitability and popularity of each item -- can shift sales toward higher-margin offerings. Cross-training staff to handle multiple roles improves labor efficiency during slower periods. Building a catering or wholesale channel leverages existing kitchen capacity for incremental high-margin revenue.`,
    "Professional Services": `Leading ${name.toLowerCase()} businesses improve margins by transitioning from hourly billing to value-based pricing, capturing more of the value they create for clients. Developing productized services with standardized deliverables reduces delivery costs while maintaining quality. Building recurring revenue through retainer agreements smooths cash flow and reduces the cost of constant client acquisition. Investing in junior talent and training them on proprietary methodologies extends the reach of experienced professionals.`,
    Retail: `Top-performing ${name.toLowerCase()} businesses improve margins through strategic assortment planning, focusing on products with the best combination of margin percentage and sell-through rate. Private label or exclusive products eliminate price comparison and command higher margins. Loyalty programs increase purchase frequency and average order value. Reducing markdowns through better demand forecasting and inventory management directly improves gross margin percentage.`,
    Construction: `The most profitable ${name.toLowerCase()} businesses improve margins through accurate estimating, efficient project management, and strong subcontractor and supplier relationships. Investing in better equipment reduces labor hours per project. Developing maintenance and service agreements creates recurring revenue with higher margins than project-based work. Specializing in a niche builds expertise that justifies premium pricing and reduces costly mistakes.`,
    Healthcare: `High-performing ${name.toLowerCase()} practices improve margins by maximizing provider productivity through optimized scheduling and efficient patient flow systems. Adding ancillary services and product sales increases revenue per patient visit. Reducing no-shows and cancellations through automated reminders and deposit policies improves capacity utilization. Negotiating better insurance reimbursement rates and appealing denied claims can significantly impact revenue.`,
    Technology: `Successful ${name.toLowerCase()} businesses improve margins by developing reusable components, templates, and frameworks that reduce delivery costs for each new project. Automating repetitive tasks frees up expensive talent for higher-value work. Building recurring revenue through SaaS products, maintenance contracts, or managed services creates predictable income. Hiring in lower-cost markets while maintaining quality standards can reduce the largest cost category.`,
    "Beauty & Wellness": `Top-performing ${name.toLowerCase()} businesses improve margins by increasing average ticket value through add-on services and retail product recommendations. Membership and subscription models create predictable recurring revenue and increase visit frequency. Optimizing scheduling to reduce gaps between appointments maximizes revenue per service provider per day. Developing specializations that command premium pricing differentiates from commodity competitors.`,
    Automotive: `Leading ${name.toLowerCase()} businesses improve margins through comprehensive digital vehicle inspections that identify additional needed services, increasing average repair order value. Building a base of fleet and commercial accounts provides consistent, predictable work. Investing in specialized equipment and training allows the shop to handle higher-margin advanced services. Negotiating better parts pricing through buying groups or volume commitments reduces cost of goods.`,
    "Real Estate": `Successful ${name.toLowerCase()} businesses improve margins by scaling operations to spread fixed costs across more revenue, using technology to automate administrative tasks. Developing multiple revenue streams beyond core services creates higher-margin supplemental income. Building systems and processes that allow less experienced staff to deliver consistent quality reduces reliance on expensive specialists. Geographic or service specialization creates efficiencies through repeated delivery of similar work.`,
    Education: `Top-performing ${name.toLowerCase()} businesses improve margins by maximizing class sizes within quality thresholds, increasing revenue per instructor hour. Developing online and hybrid delivery models reduces facility costs and expands geographic reach. Creating proprietary curriculum and materials builds competitive differentiation and justifies premium pricing. Offering workshops, camps, and special events utilizes existing space during underused periods for additional revenue.`,
  };

  return { marginLevel, marginContext, costDrivers, improvementStrategies };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry: slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const { marginLevel, marginContext, costDrivers, improvementStrategies } =
    generateContent(industry);

  const benchmarkLow = Math.max(1, industry.avgMargin - 5);
  const benchmarkHigh = industry.avgMargin + 8;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": `${industry.name} Profit Margin: Average Margins & Benchmarks`,
          "description": industry.description,
          "datePublished": "2026-01-01",
          "author": {
            "@type": "Organization",
            "name": "SmallBiz Tools",
            "url": "https://smallbiz-tools.vercel.app",
          },
          "publisher": {
            "@type": "Organization",
            "name": "SmallBiz Tools",
            "url": "https://smallbiz-tools.vercel.app",
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://smallbiz-tools.vercel.app/profit-margins/${industry.slug}`,
          },
        }}
      />
      <nav className="mb-8 text-sm text-gray-500">
        <Link href="/profit-margins" className="hover:text-blue-600">
          Profit Margins by Industry
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{industry.name}</span>
      </nav>

      <header className="mb-10">
        <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-4">
          {industry.category}
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {industry.name} Profit Margin: Average Margins & Benchmarks
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          {industry.description}
        </p>
      </header>

      <MarginBar margin={industry.avgMargin} />

      <section className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-10">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">
          Key Takeaway
        </h2>
        <p className="text-blue-800">
          The average {industry.name.toLowerCase()} profit margin is{" "}
          <strong>{industry.avgMargin}%</strong>, which is considered{" "}
          <strong>{marginLevel}</strong> compared to other small businesses. Most{" "}
          {industry.name.toLowerCase()} businesses see net margins between{" "}
          <strong>{benchmarkLow}%</strong> and <strong>{benchmarkHigh}%</strong>,
          depending on location, scale, and operational efficiency.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          What Is a Good Profit Margin for a {industry.name}?
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A good profit margin for a {industry.name.toLowerCase()} business is
          anything above the industry average of {industry.avgMargin}%.
          Top-performing {industry.name.toLowerCase()} businesses typically
          achieve margins of {industry.avgMargin + 5}% to {benchmarkHigh}%,
          while struggling operations may see margins below {benchmarkLow}%.
        </p>
        <p className="text-gray-700 leading-relaxed">
          {marginContext}
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {industry.name} Industry Benchmarks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
            <div className="text-sm text-gray-500 mb-1">Low Performers</div>
            <div className="text-3xl font-bold text-red-600">
              {benchmarkLow}%
            </div>
            <div className="text-xs text-gray-400 mt-1">or below</div>
          </div>
          <div className="bg-white border border-blue-300 rounded-lg p-5 text-center ring-2 ring-blue-200">
            <div className="text-sm text-gray-500 mb-1">Industry Average</div>
            <div className="text-3xl font-bold text-blue-600">
              {industry.avgMargin}%
            </div>
            <div className="text-xs text-gray-400 mt-1">net profit margin</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
            <div className="text-sm text-gray-500 mb-1">Top Performers</div>
            <div className="text-3xl font-bold text-green-600">
              {benchmarkHigh}%
            </div>
            <div className="text-xs text-gray-400 mt-1">or above</div>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed">
          These benchmarks represent net profit margins after all expenses
          including owner compensation, taxes, and reinvestment. Gross margins
          for {industry.name.toLowerCase()} businesses are typically 15-25
          percentage points higher, as they exclude overhead costs like rent,
          marketing, and administrative expenses. When comparing your margins,
          ensure you are using the same calculation methodology for an
          apples-to-apples comparison.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Common Cost Drivers in the {industry.name} Industry
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {costDrivers[industry.category]}
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          How to Improve Your {industry.name} Profit Margins
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          {improvementStrategies[industry.category]}
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Top Tips for {industry.name} Profitability
          </h3>
          <ul className="space-y-3">
            {industry.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Calculating Your {industry.name} Profit Margin
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          To calculate your {industry.name.toLowerCase()} profit margin, divide
          your net profit (total revenue minus all expenses) by your total
          revenue, then multiply by 100. For example, if your{" "}
          {industry.name.toLowerCase()} generates $500,000 in annual revenue and
          your total expenses are $
          {(500000 * (1 - industry.avgMargin / 100)).toLocaleString()}, your net
          profit would be $
          {(500000 * (industry.avgMargin / 100)).toLocaleString()} and your profit
          margin would be {industry.avgMargin}%.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Tracking your margin monthly allows you to spot trends and take
          corrective action before small issues become major problems. Many
          successful {industry.name.toLowerCase()} owners review their margins
          weekly during their first few years to build financial discipline and
          intuition about their cost structure.
        </p>
      </section>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-3">
          Calculate Your {industry.name} Profit Margin
        </h2>
        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
          Use our free profit margin calculator to see how your{" "}
          {industry.name.toLowerCase()} business compares to the{" "}
          {industry.avgMargin}% industry average. Enter your revenue and costs
          to get instant results.
        </p>
        <Link
          href="/tools/profit-margin-calculator"
          className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Calculate Your Own Margins →
        </Link>
      </div>

      <section className="mt-10 pt-8 border-t border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Related Industries
        </h2>
        <div className="flex flex-wrap gap-2">
          {industries
            .filter(
              (i) =>
                i.category === industry.category && i.slug !== industry.slug
            )
            .slice(0, 8)
            .map((related) => (
              <Link
                key={related.slug}
                href={`/profit-margins/${related.slug}`}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-blue-100 hover:text-blue-700 transition-colors"
              >
                {related.name} ({related.avgMargin}%)
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
