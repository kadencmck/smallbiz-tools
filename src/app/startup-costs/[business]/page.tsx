import { notFound } from "next/navigation";
import Link from "next/link";
import {
  startupBusinesses,
  getBusinessBySlug,
  formatCurrency,
} from "@/data/startup-costs";

export function generateStaticParams() {
  return startupBusinesses.map((business) => ({
    business: business.slug,
  }));
}

function CostRangeBar({
  low,
  high,
  maxHigh,
}: {
  low: number;
  high: number;
  maxHigh: number;
}) {
  const leftPercent = (low / maxHigh) * 100;
  const widthPercent = ((high - low) / maxHigh) * 100;

  return (
    <div className="my-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          Total Startup Cost Range
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden relative">
        <div
          className="h-8 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center transition-all duration-500 absolute"
          style={{
            left: `${leftPercent}%`,
            width: `${Math.max(widthPercent, 10)}%`,
          }}
        >
          <span className="text-white text-sm font-bold whitespace-nowrap px-2">
            {formatCurrency(low)} - {formatCurrency(high)}
          </span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>$0</span>
        <span>{formatCurrency(maxHigh / 4)}</span>
        <span>{formatCurrency(maxHigh / 2)}</span>
        <span>{formatCurrency((maxHigh * 3) / 4)}</span>
        <span>{formatCurrency(maxHigh)}</span>
      </div>
    </div>
  );
}

function generateSEOContent(
  business: NonNullable<ReturnType<typeof getBusinessBySlug>>
) {
  const { name, lowCost, highCost, category, timeToProfit, costBreakdown } =
    business;
  const nameLower = name.toLowerCase();
  const midCost = Math.round((lowCost + highCost) / 2);
  const biggestExpense = [...costBreakdown].sort(
    (a, b) => b.high - b.low - (a.high - a.low)
  )[0];

  const introByCategory: Record<string, string> = {
    "Food & Beverage": `The food and beverage industry is one of the most popular sectors for first-time entrepreneurs, and starting a ${nameLower} is a dream shared by many aspiring business owners. However, understanding the true startup costs before you sign a lease or buy equipment is essential to avoiding financial pitfalls that derail many new food businesses. The range of ${formatCurrency(lowCost)} to ${formatCurrency(highCost)} reflects the enormous variability in how you can approach launching a ${nameLower}, from a bare-bones operation to a fully outfitted premium establishment.`,
    "Professional Services": `Starting a ${nameLower} is attractive because professional services businesses typically require less physical infrastructure than retail or food businesses. With startup costs ranging from ${formatCurrency(lowCost)} to ${formatCurrency(highCost)}, the investment is primarily in your expertise, tools, and client acquisition. Many successful ${nameLower} businesses start as solo operations and scale up as revenue allows, making this a relatively low-risk entry point into business ownership.`,
    Retail: `Launching a ${nameLower} in today's retail landscape requires careful planning around inventory investment, location selection, and omnichannel strategy. The ${formatCurrency(lowCost)} to ${formatCurrency(highCost)} startup range reflects the difference between an online-first lean approach and a fully stocked brick-and-mortar operation. Understanding where every dollar goes before you open your doors is the difference between a successful launch and a costly lesson.`,
    Construction: `The trades offer some of the strongest opportunities for small business ownership, and starting a ${nameLower} can be both personally and financially rewarding. With startup costs between ${formatCurrency(lowCost)} and ${formatCurrency(highCost)}, the investment primarily goes toward equipment, a service vehicle, and licensing. The skilled labor shortage means qualified ${nameLower} operators are in high demand, often allowing new businesses to build a full client roster within the first few months.`,
    Healthcare: `Healthcare businesses like a ${nameLower} require significant upfront investment due to specialized equipment, regulatory compliance, and clinical space requirements. The ${formatCurrency(lowCost)} to ${formatCurrency(highCost)} range reflects the capital-intensive nature of healthcare, but the tradeoff is a business with strong demand, recurring patients, and the potential for excellent long-term returns. Careful financial planning and often external financing are essential for a successful launch.`,
    Technology: `Technology businesses offer some of the most scalable opportunities with startup costs ranging from ${formatCurrency(lowCost)} to ${formatCurrency(highCost)}. The relatively low capital requirements compared to brick-and-mortar businesses make tech an attractive path for entrepreneurs, though the investment in skills, marketing, and product development should not be underestimated. The key advantage is that technology businesses can often achieve profitability quickly and scale without proportional increases in costs.`,
    "Beauty & Wellness": `The beauty and wellness industry continues to grow as consumers invest more in self-care and personal services. Starting a ${nameLower} requires between ${formatCurrency(lowCost)} and ${formatCurrency(highCost)}, with costs heavily influenced by location, equipment quality, and the range of services offered. Building a loyal clientele through exceptional service and a welcoming atmosphere is the foundation for long-term profitability in this competitive space.`,
    Automotive: `The automotive industry provides essential services that remain in demand regardless of economic conditions. Starting a ${nameLower} requires between ${formatCurrency(lowCost)} and ${formatCurrency(highCost)}, with equipment and facility costs representing the largest investment categories. The good news is that automotive businesses benefit from repeat customers and can often achieve strong cash flow once established.`,
    "Real Estate": `Real estate and property services businesses offer attractive recurring revenue models with startup costs ranging from ${formatCurrency(lowCost)} to ${formatCurrency(highCost)}. The investment varies dramatically based on whether the business is service-based or requires a physical facility. Many of the most successful businesses in this category start lean and reinvest profits to scale operations over time.`,
    Education: `Education businesses serve a fundamental need and benefit from strong community ties and recurring enrollment. Starting a ${nameLower} costs between ${formatCurrency(lowCost)} and ${formatCurrency(highCost)}, depending on facility needs and program scope. The shift toward online and hybrid delivery models has opened new opportunities to start education businesses with significantly lower overhead than traditional classroom-based operations.`,
  };

  const financingSection = `
Most aspiring ${nameLower} owners use a combination of personal savings, small business loans, and sometimes investor capital to fund their startup. The U.S. Small Business Administration (SBA) offers several loan programs specifically designed for new businesses, with the SBA 7(a) loan being the most popular for startups in the ${formatCurrency(lowCost)} to ${formatCurrency(highCost)} range. Equipment financing is another option that allows you to spread the cost of major purchases over 3-5 years while preserving your working capital for operations.

Before seeking financing, prepare a detailed business plan that includes your projected startup costs, monthly operating expenses, and revenue forecasts for the first 12-24 months. Lenders want to see that you have thoroughly researched your market, understand your costs, and have a realistic path to profitability. Having at least 10-20% of your total startup costs available as a personal investment demonstrates commitment and improves your chances of loan approval.`;

  const mistakesSection = `
One of the most common mistakes new ${nameLower} owners make is underestimating their total startup costs by 20-40%. ${biggestExpense.item} alone can range from ${formatCurrency(biggestExpense.low)} to ${formatCurrency(biggestExpense.high)}, and many entrepreneurs forget to budget for working capital to cover 3-6 months of operating expenses before the business becomes self-sustaining. A realistic budget of around ${formatCurrency(midCost)} for a mid-range ${nameLower} setup provides a reasonable starting point, but always add a 15-20% contingency buffer for unexpected costs.

Another frequent misstep is spending too much on the buildout and aesthetics while underfunding marketing and customer acquisition. The most beautiful ${nameLower} in the world will struggle if nobody knows it exists. Allocate at least 5-10% of your total startup budget specifically for marketing during your first six months of operation. It is also worth noting that the expected time to profitability for a ${nameLower} is typically ${timeToProfit}, so plan your personal finances and cash reserves accordingly.`;

  return {
    intro: introByCategory[category] || introByCategory["Professional Services"],
    financing: financingSection,
    mistakes: mistakesSection,
  };
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ business: string }>;
}) {
  const { business: slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  const { intro, financing, mistakes } = generateSEOContent(business);
  const maxCostInCategory = Math.max(
    ...startupBusinesses
      .filter((b) => b.category === business.category)
      .map((b) => b.highCost)
  );

  const relatedBusinesses = startupBusinesses
    .filter(
      (b) => b.category === business.category && b.slug !== business.slug
    )
    .slice(0, 8);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <nav className="mb-8 text-sm text-gray-500">
        <Link href="/startup-costs" className="hover:text-blue-600">
          Startup Costs by Business
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{business.name}</span>
      </nav>

      <header className="mb-10">
        <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mb-4">
          {business.category}
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          How Much Does It Cost to Start a {business.name}?
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          {business.description}
        </p>
      </header>

      <section className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-10">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">
          Quick Answer
        </h2>
        <p className="text-blue-800">
          Starting a {business.name.toLowerCase()} typically costs between{" "}
          <strong>
            {formatCurrency(business.lowCost)} and{" "}
            {formatCurrency(business.highCost)}
          </strong>
          , depending on location, scale, and business model. The expected time
          to profitability is{" "}
          <strong>{business.timeToProfit}</strong>.
        </p>
      </section>

      <CostRangeBar
        low={business.lowCost}
        high={business.highCost}
        maxHigh={maxCostInCategory}
      />

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {business.name} Startup Cost Breakdown
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">
                  Expense Category
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">
                  Low Estimate
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">
                  High Estimate
                </th>
              </tr>
            </thead>
            <tbody>
              {business.costBreakdown.map((item, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="py-3 px-4 text-gray-700 border-b border-gray-100">
                    {item.item}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-600 border-b border-gray-100">
                    ${item.low.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-600 border-b border-gray-100">
                    ${item.high.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr className="bg-blue-50 font-semibold">
                <td className="py-3 px-4 text-gray-900 border-t-2 border-blue-200">
                  Total Estimated Startup Cost
                </td>
                <td className="py-3 px-4 text-right text-blue-700 border-t-2 border-blue-200">
                  ${business.lowCost.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-right text-blue-700 border-t-2 border-blue-200">
                  ${business.highCost.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Understanding {business.name} Startup Costs
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">{intro}</p>
      </section>

      <section className="mb-10">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Tips for Reducing Your {business.name} Startup Costs
          </h2>
          <ul className="space-y-3">
            {business.tips.map((tip, index) => (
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
            <div className="text-sm text-gray-500 mb-1">Minimum Investment</div>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(business.lowCost)}
            </div>
            <div className="text-xs text-gray-400 mt-1">bare-bones setup</div>
          </div>
          <div className="bg-white border border-blue-300 rounded-lg p-5 text-center ring-2 ring-blue-200">
            <div className="text-sm text-gray-500 mb-1">Typical Investment</div>
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(Math.round((business.lowCost + business.highCost) / 2))}
            </div>
            <div className="text-xs text-gray-400 mt-1">mid-range setup</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5 text-center">
            <div className="text-sm text-gray-500 mb-1">Premium Setup</div>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(business.highCost)}
            </div>
            <div className="text-xs text-gray-400 mt-1">fully outfitted</div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Common Mistakes and Financing Options
        </h2>
        <div className="text-gray-700 leading-relaxed space-y-4">
          {mistakes
            .trim()
            .split("\n\n")
            .map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Financing Your {business.name}
        </h2>
        <div className="text-gray-700 leading-relaxed space-y-4">
          {financing
            .trim()
            .split("\n\n")
            .map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Time to Profitability
        </h2>
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="text-3xl font-bold text-green-700">
              {business.timeToProfit}
            </div>
            <div className="text-green-800">
              <p className="font-medium">Expected time to profitability</p>
              <p className="text-sm mt-1">
                This estimate assumes adequate capitalization, effective
                marketing, and consistent operations. Underfunding your startup
                is the most common reason businesses take longer to reach
                profitability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <Link
          href="/tools/business-loan-calculator"
          className="block bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-center text-white hover:from-blue-700 hover:to-blue-900 transition-all"
        >
          <h3 className="text-lg font-bold mb-2">Business Loan Calculator</h3>
          <p className="text-blue-100 text-sm">
            Calculate monthly payments and total interest for financing your{" "}
            {business.name.toLowerCase()} startup costs.
          </p>
        </Link>
        <Link
          href="/tools/break-even-calculator"
          className="block bg-gradient-to-r from-green-600 to-green-800 rounded-xl p-6 text-center text-white hover:from-green-700 hover:to-green-900 transition-all"
        >
          <h3 className="text-lg font-bold mb-2">Break-Even Calculator</h3>
          <p className="text-green-100 text-sm">
            Find out how many sales you need to cover your{" "}
            {business.name.toLowerCase()} startup investment and operating costs.
          </p>
        </Link>
      </div>

      <section className="pt-8 border-t border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Related Business Startup Costs
        </h2>
        <div className="flex flex-wrap gap-2">
          {relatedBusinesses.map((related) => (
            <Link
              key={related.slug}
              href={`/startup-costs/${related.slug}`}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-blue-100 hover:text-blue-700 transition-colors"
            >
              {related.name} ({formatCurrency(related.lowCost)}-
              {formatCurrency(related.highCost)})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
