import type { Metadata } from "next";
import Link from "next/link";
import { industries, industryCategories } from "@/data/industries";

export const metadata: Metadata = {
  title: "Profit Margins by Industry: 100+ Industry Benchmarks & Averages",
  description:
    "Compare average profit margins across 100+ industries. Find benchmarks for your business, from restaurants and retail to healthcare and technology. Free profit margin data.",
  openGraph: {
    title: "Profit Margins by Industry: 100+ Industry Benchmarks",
    description:
      "Compare average profit margins across 100+ industries. Free benchmarks and data for small business owners.",
    type: "website",
  },
};

function getMarginColor(margin: number): string {
  if (margin >= 30) return "text-green-700 bg-green-100";
  if (margin >= 20) return "text-emerald-700 bg-emerald-100";
  if (margin >= 15) return "text-yellow-700 bg-yellow-100";
  if (margin >= 10) return "text-orange-700 bg-orange-100";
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

export default function ProfitMarginsIndex() {
  const sortedIndustries = [...industries].sort((a, b) => a.name.localeCompare(b.name));
  const avgOverall =
    Math.round(
      (industries.reduce((sum, i) => sum + i.avgMargin, 0) / industries.length) *
        10
    ) / 10;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Profit Margins by Industry
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Compare average profit margins across {industries.length}+ industries.
          Find realistic benchmarks for your business and discover how to improve
          your profitability.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">{industries.length}</div>
          <div className="text-gray-500 mt-1">Industries Covered</div>
        </div>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">{avgOverall}%</div>
          <div className="text-gray-500 mt-1">Average Across All Industries</div>
        </div>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">
            {industryCategories.length}
          </div>
          <div className="text-gray-500 mt-1">Business Categories</div>
        </div>
      </div>

      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-12 text-center">
        <p className="text-[var(--foreground)] mb-4">
          Want to calculate your own profit margin and see how you compare?
        </p>
        <Link
          href="/tools/profit-margin-calculator"
          className="inline-block bg-[var(--accent)] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
        >
          Use the Free Profit Margin Calculator →
        </Link>
      </div>

      {industryCategories.map((category) => {
        const categoryIndustries = sortedIndustries.filter(
          (i) => i.category === category
        );
        if (categoryIndustries.length === 0) return null;

        const categoryAvg =
          Math.round(
            (categoryIndustries.reduce((sum, i) => sum + i.avgMargin, 0) /
              categoryIndustries.length) *
              10
          ) / 10;

        return (
          <section key={category} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{getCategoryIcon(category)}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {category}
                </h2>
                <p className="text-sm text-gray-500">
                  {categoryIndustries.length} industries | Average margin:{" "}
                  {categoryAvg}%
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryIndustries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/profit-margins/${industry.slug}`}
                  className="block bg-[var(--surface)] border border-[var(--border)] rounded-lg p-5 hover:border-[var(--accent)] hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 group-hover:text-[var(--accent)] transition-colors">
                      {industry.name}
                    </h3>
                    <span
                      className={`text-sm font-bold px-2 py-0.5 rounded ${getMarginColor(industry.avgMargin)}`}
                    >
                      {industry.avgMargin}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {industry.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="mt-16 bg-[var(--surface)] rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Understanding Profit Margins
        </h2>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            Profit margin is the percentage of revenue that remains as profit
            after all expenses are paid. It is one of the most important metrics
            for any small business owner to track, as it reveals how efficiently
            a business converts revenue into actual profit. A higher profit
            margin means more of every dollar earned stays in the business.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The margins listed on this page are <strong>net profit margins</strong>,
            which account for all business expenses including cost of goods sold,
            operating expenses, taxes, and owner compensation. Gross margins,
            which only subtract direct costs, will be significantly higher for
            most businesses.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Keep in mind that these are averages. Your actual margin will depend
            on your location, business model, management effectiveness,
            competitive landscape, and many other factors. Use these benchmarks
            as directional guidance, not absolute targets. The most important
            comparison is your own margin over time -- are you improving?
          </p>
        </div>
      </section>
    </div>
  );
}
