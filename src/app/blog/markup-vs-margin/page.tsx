import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function MarkupVsMargin() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Finance
          </span>
          <span className="text-xs text-[var(--muted)]">November 11, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Markup vs. Margin: What's the Difference and Why It Matters
        </h1>
        <p className="text-lg text-[var(--muted)]">
          These two terms are often used interchangeably, but they measure
          different things. Confusing them can lead to serious pricing mistakes.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          If you buy a product for $60 and sell it for $100, what is your markup?
          What is your margin? Many business owners would say "40%" for both.
          But only one of those answers is correct --- and the other could be
          costing you thousands of dollars in lost profit.
        </p>
        <p>
          Markup and margin both describe the relationship between cost and
          selling price, but they use different denominators. This distinction
          matters enormously when you are setting prices, negotiating with
          suppliers, or analyzing your profitability.
        </p>
        <p>
          Let us clear up the confusion once and for all.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What Is Markup?
        </h2>
        <p>
          Markup is the percentage added to your cost to arrive at the selling
          price. It tells you how much more than cost you are charging. The
          denominator is <strong>cost</strong>.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Markup = ((Selling Price - Cost) / Cost) x 100
        </p>
        <p>
          Using our example: (($100 - $60) / $60) x 100 = 66.7% markup. You are
          charging 66.7% more than what you paid.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What Is Margin?
        </h2>
        <p>
          Margin (specifically gross profit margin) is the percentage of the
          selling price that is profit. It tells you what portion of revenue you
          keep. The denominator is <strong>selling price (revenue)</strong>.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Margin = ((Selling Price - Cost) / Selling Price) x 100
        </p>
        <p>
          Same example: (($100 - $60) / $100) x 100 = 40% margin. You keep 40
          cents of every dollar in revenue.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          The Key Difference
        </h2>
        <p>
          Both formulas use the same numerator (Selling Price minus Cost), but
          the denominators are different:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Markup</strong> divides by <strong>cost</strong> --- it looks
            backward at what you paid.
          </li>
          <li>
            <strong>Margin</strong> divides by <strong>selling price</strong> ---
            it looks forward at what you earn.
          </li>
        </ul>
        <p>
          This means markup is always a larger number than margin for the same
          transaction. A 50% markup is only a 33.3% margin. A 100% markup is a
          50% margin.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Markup to Margin Conversion Table
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)]">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="border border-[var(--border)] px-4 py-2 text-left">Markup</th>
                <th className="border border-[var(--border)] px-4 py-2 text-left">Margin</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-[var(--border)] px-4 py-2">15%</td><td className="border border-[var(--border)] px-4 py-2">13.0%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">25%</td><td className="border border-[var(--border)] px-4 py-2">20.0%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">33.3%</td><td className="border border-[var(--border)] px-4 py-2">25.0%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">50%</td><td className="border border-[var(--border)] px-4 py-2">33.3%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">75%</td><td className="border border-[var(--border)] px-4 py-2">42.9%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">100%</td><td className="border border-[var(--border)] px-4 py-2">50.0%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">150%</td><td className="border border-[var(--border)] px-4 py-2">60.0%</td></tr>
              <tr><td className="border border-[var(--border)] px-4 py-2">200%</td><td className="border border-[var(--border)] px-4 py-2">66.7%</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Conversion Formulas
        </h2>
        <p>To convert between markup and margin, use these formulas:</p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Margin = Markup / (1 + Markup)<br />
          Markup = Margin / (1 - Margin)
        </p>
        <p>
          For example, to convert a 50% markup to margin: 0.50 / (1 + 0.50) =
          0.333 = 33.3% margin. Use our{" "}
          <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
            markup calculator
          </Link>{" "}
          to convert instantly.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Why This Confusion Is Expensive
        </h2>
        <p>
          Imagine you want a 40% profit margin and you apply a 40% markup
          instead. Your cost is $60:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>40% markup on $60:</strong> Selling price = $84. Actual
            margin = 28.6%.
          </li>
          <li>
            <strong>40% margin target:</strong> Selling price should be $100.
          </li>
        </ul>
        <p>
          You are undercharging by $16 per unit. If you sell 1,000 units, that
          is $16,000 in lost profit --- simply because of a terminology
          confusion.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          When to Use Each Term
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Use markup</strong> when setting prices from your cost. It
            tells you how much to add to your cost to reach your target selling
            price.
          </li>
          <li>
            <strong>Use margin</strong> when analyzing profitability and
            financial performance. It tells you what percentage of revenue is
            profit.
          </li>
          <li>
            <strong>Investors and lenders</strong> almost always speak in terms
            of margins, not markups.
          </li>
          <li>
            <strong>Retailers and wholesalers</strong> commonly use markup in
            day-to-day pricing.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Real-World Industry Examples
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Grocery stores:</strong> Typically 25-50% markup (20-33%
            margin) on most items.
          </li>
          <li>
            <strong>Clothing retail:</strong> 100-300% markup (50-75% margin)
            is common to account for unsold inventory.
          </li>
          <li>
            <strong>Restaurants:</strong> Food is typically marked up 200-400%
            (67-80% margin on food items).
          </li>
          <li>
            <strong>Electronics:</strong> Lower markups of 5-20% (5-17% margin)
            with high volume.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Run the Numbers
        </h2>
        <p>
          Stop guessing and get precise answers. Our{" "}
          <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
            markup calculator
          </Link>{" "}
          instantly converts between markup, margin, cost, and selling price.
          And once you know your margins, use our{" "}
          <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
            profit margin calculator
          </Link>{" "}
          to analyze your overall business profitability.
        </p>

        <AdPlaceholder size="banner" className="my-8" />
      </div>

      <footer className="mt-12 pt-8 border-t border-[var(--border)]">
        <Link
          href="/blog"
          className="text-sm text-[var(--accent)] hover:underline"
        >
          &larr; Back to Blog
        </Link>
      </footer>
    </article>
  );
}
