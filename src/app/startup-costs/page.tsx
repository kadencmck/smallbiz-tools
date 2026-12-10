import type { Metadata } from "next";
import Link from "next/link";
import {
  startupBusinesses,
  startupCategories,
  formatCurrency,
} from "@/data/startup-costs";

export const metadata: Metadata = {
  title: "How Much Does It Cost to Start a Business? 80+ Startup Cost Guides",
  description:
    "Realistic startup cost estimates for 80+ business types. See cost breakdowns, tips for saving money, and financing options for bakeries, restaurants, salons, and more.",
  openGraph: {
    title: "How Much Does It Cost to Start a Business? 80+ Startup Cost Guides",
    description:
      "Realistic startup cost estimates for 80+ business types. Full cost breakdowns and tips for reducing startup costs.",
    type: "website",
  },
};

function getCostColor(high: number): string {
  if (high <= 20000) return "text-green-700 bg-green-100";
  if (high <= 50000) return "text-emerald-700 bg-emerald-100";
  if (high <= 100000) return "text-yellow-700 bg-yellow-100";
  if (high <= 300000) return "text-orange-700 bg-orange-100";
  return "text-red-700 bg-red-100";
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    "Food & Beverage": "🍽",
    "Professional Services": "💼",
    Retail: "🛍",
    Construction: "🔨",
    Healthcare: "🏥",
    Technology: "💻",
    "Beauty & Wellness": "✨",
    Automotive: "🚗",
    "Real Estate": "🏠",
    Education: "📚",
  };
  return icons[category] || "📊";
}

export default function StartupCostsIndex() {
  const sortedBusinesses = [...startupBusinesses].sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  const avgLow =
    Math.round(
      startupBusinesses.reduce((sum, b) => sum + b.lowCost, 0) /
        startupBusinesses.length
    );
  const avgHigh =
    Math.round(
      startupBusinesses.reduce((sum, b) => sum + b.highCost, 0) /
        startupBusinesses.length
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          How Much Does It Cost to Start a Business?
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Realistic startup cost estimates for {startupBusinesses.length}+
          business types. See detailed cost breakdowns, tips for saving money,
          and expected time to profitability.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">
            {startupBusinesses.length}
          </div>
          <div className="text-gray-500 mt-1">Business Types Covered</div>
        </div>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-[var(--accent)]">
            {formatCurrency(avgLow)} - {formatCurrency(avgHigh)}
          </div>
          <div className="text-gray-500 mt-1">Average Startup Range</div>
        </div>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">
            {startupCategories.length}
          </div>
          <div className="text-gray-500 mt-1">Business Categories</div>
        </div>
      </div>

      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-12 text-center">
        <p className="text-[var(--foreground)] mb-4">
          Need to calculate your loan payments or break-even point?
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/tools/business-loan-calculator"
            className="inline-block bg-[var(--accent)] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
          >
            Business Loan Calculator →
          </Link>
          <Link
            href="/tools/break-even-calculator"
            className="inline-block bg-[var(--background)] text-[var(--accent)] font-semibold px-6 py-3 rounded-lg border border-[var(--accent)] hover:bg-[var(--surface)] transition-colors"
          >
            Break-Even Calculator →
          </Link>
        </div>
      </div>

      {startupCategories.map((category) => {
        const categoryBusinesses = sortedBusinesses.filter(
          (b) => b.category === category
        );
        if (categoryBusinesses.length === 0) return null;

        const categoryAvgLow =
          Math.round(
            categoryBusinesses.reduce((sum, b) => sum + b.lowCost, 0) /
              categoryBusinesses.length
          );
        const categoryAvgHigh =
          Math.round(
            categoryBusinesses.reduce((sum, b) => sum + b.highCost, 0) /
              categoryBusinesses.length
          );

        return (
          <section key={category} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{getCategoryIcon(category)}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {category}
                </h2>
                <p className="text-sm text-gray-500">
                  {categoryBusinesses.length} businesses | Avg. startup cost:{" "}
                  {formatCurrency(categoryAvgLow)}-
                  {formatCurrency(categoryAvgHigh)}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryBusinesses.map((business) => (
                <Link
                  key={business.slug}
                  href={`/startup-costs/${business.slug}`}
                  className="block bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5 hover:border-[var(--accent)] hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 group-hover:text-[var(--accent)] transition-colors">
                      {business.name}
                    </h3>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded whitespace-nowrap ml-2 ${getCostColor(business.highCost)}`}
                    >
                      {formatCurrency(business.lowCost)}-
                      {formatCurrency(business.highCost)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {business.description}
                  </p>
                  <div className="mt-2 text-xs text-gray-400">
                    Time to profit: {business.timeToProfit}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="mt-16 bg-[var(--surface)] rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Understanding Startup Costs
        </h2>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            Startup costs include every expense you incur before your business
            opens its doors and generates its first dollar of revenue. These
            typically fall into categories like equipment, leases and deposits,
            permits and licenses, initial inventory, marketing, insurance, and
            working capital. Working capital -- the cash you need to cover
            operating expenses until revenue is sufficient -- is the most
            commonly underestimated category and the one most likely to cause
            early business failure.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The ranges shown on this page represent realistic estimates based on
            industry data and entrepreneur surveys. The low end typically
            represents a bare-bones or home-based startup, while the high end
            reflects a fully equipped operation in a premium location. Most new
            businesses fall somewhere in the middle, and many successful
            entrepreneurs start lean and reinvest profits to upgrade over time.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Before committing to a business, we recommend building a detailed
            startup budget with actual quotes from vendors, landlords, and
            suppliers in your area. Use our{" "}
            <Link
              href="/tools/business-loan-calculator"
              className="text-[var(--accent)] hover:underline"
            >
              Business Loan Calculator
            </Link>{" "}
            to understand your monthly payments if financing is needed, and our{" "}
            <Link
              href="/tools/break-even-calculator"
              className="text-[var(--accent)] hover:underline"
            >
              Break-Even Calculator
            </Link>{" "}
            to determine how many sales you need to cover your costs.
          </p>
        </div>
      </section>
    </div>
  );
}
