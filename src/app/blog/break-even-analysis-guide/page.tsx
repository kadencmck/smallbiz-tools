import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function BreakEvenAnalysisGuide() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Finance
          </span>
          <span className="text-xs text-[var(--muted)]">October 7, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Break-Even Analysis: How to Know When Your Business Will Be Profitable
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Every business has a magic number: the point where revenue covers all
          costs and you start making a profit. Break-even analysis tells you
          exactly what that number is.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Whether you are launching a new business, introducing a new product,
          or evaluating a major investment, break-even analysis is one of the
          most useful financial tools at your disposal. It answers a fundamental
          question: how much do I need to sell to cover my costs?
        </p>
        <p>
          This is not just an academic exercise. Banks ask for break-even
          analysis in loan applications. Investors expect it in business plans.
          And for your own planning, it provides a concrete target to aim for.
        </p>
        <p>
          Use our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            free break-even calculator
          </Link>{" "}
          to run the numbers as you read through this guide.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What Is Break-Even Analysis?
        </h2>
        <p>
          Break-even analysis determines the point at which total revenue
          equals total costs. Below this point, you are operating at a loss.
          Above it, you are profitable. The break-even point can be expressed
          as a number of units sold or as a dollar amount of revenue.
        </p>
        <p>
          Think of it this way: your fixed costs (rent, insurance, salaries)
          exist whether you sell one unit or one thousand. Each unit you sell
          contributes some amount toward covering those fixed costs. The
          break-even point is where the cumulative contribution from all units
          sold exactly covers your fixed costs.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          The Break-Even Formula
        </h2>
        <p>
          The basic break-even formula is straightforward:
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Break-Even Point (units) = Fixed Costs / (Selling Price per Unit -
          Variable Cost per Unit)
        </p>
        <p>
          The denominator --- selling price minus variable cost --- is called
          the <strong>contribution margin per unit</strong>. It represents how
          much each sale contributes toward covering fixed costs.
        </p>
        <p>
          You can also calculate break-even revenue:
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Break-Even Revenue = Fixed Costs / Contribution Margin Ratio
          <br />
          where Contribution Margin Ratio = (Selling Price - Variable Cost) /
          Selling Price
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Understanding the Components
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3">Fixed Costs</h3>
        <p>
          These are costs that remain the same regardless of how much you sell:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Rent or lease payments</li>
          <li>Insurance premiums</li>
          <li>Salaried employee wages</li>
          <li>Loan payments</li>
          <li>Software subscriptions</li>
          <li>Equipment depreciation</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">Variable Costs</h3>
        <p>
          These costs change in proportion to your sales volume:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Raw materials and supplies</li>
          <li>Direct labor (hourly workers)</li>
          <li>Packaging and shipping</li>
          <li>Sales commissions</li>
          <li>Payment processing fees</li>
          <li>Manufacturing costs per unit</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          A Complete Example
        </h2>
        <p>
          Let us say you are starting a candle business with these numbers:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Fixed costs: $2,000/month (workspace, insurance, website, tools)</li>
          <li>Variable cost per candle: $8 (wax, wick, jar, label, labor)</li>
          <li>Selling price per candle: $24</li>
        </ul>
        <p>
          Your contribution margin per candle is $24 - $8 = $16. Your
          break-even point is $2,000 / $16 = 125 candles per month. Sell 125
          candles and you cover all costs. Sell 126 and you are profitable.
        </p>
        <p>
          At $24 per candle, your break-even revenue is 125 x $24 = $3,000
          per month. You can verify this with the contribution margin ratio
          method: $16 / $24 = 0.667, then $2,000 / 0.667 = $3,000.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How to Use Break-Even Analysis
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3">Pricing Decisions</h3>
        <p>
          Break-even analysis shows the direct impact of price changes. In our
          candle example, dropping the price to $20 changes the contribution
          margin to $12 and the break-even point to 167 candles. That is 42
          more candles you need to sell each month just to cover costs. Is the
          lower price worth it?
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">New Product Launches</h3>
        <p>
          Before investing in a new product, calculate the break-even point.
          If you need to sell 10,000 units to break even but your market
          research suggests demand of only 5,000 units, the product is not
          viable at that price point.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Business Plans and Loan Applications</h3>
        <p>
          Lenders and investors want to see that you understand your numbers.
          A break-even analysis demonstrates financial awareness and gives
          them confidence that you have a realistic path to profitability.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Cost Control</h3>
        <p>
          Break-even analysis highlights the impact of cost changes. If your
          rent increases by $500/month, you need to sell 31 more candles to
          cover it. This makes cost negotiations very tangible.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Limitations of Break-Even Analysis
        </h2>
        <p>
          Break-even analysis is a powerful tool but it has limitations:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Assumes fixed costs stay fixed.</strong> In reality, fixed
            costs can change as your business grows (larger office, more
            employees).
          </li>
          <li>
            <strong>Assumes constant variable costs.</strong> You may get
            volume discounts on materials or face price increases from
            suppliers.
          </li>
          <li>
            <strong>Assumes a single price point.</strong> If you sell
            multiple products at different prices and margins, you need a
            weighted average or separate analysis for each.
          </li>
          <li>
            <strong>Does not account for time.</strong> Selling 125 candles
            in a month is different from selling 125 candles in a year.
            Consider the timeframe.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Beyond Break-Even: Profit Targets
        </h2>
        <p>
          Once you know your break-even point, you can set profit targets. To
          include a desired profit in your analysis, simply add it to your
          fixed costs:
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Units for Target Profit = (Fixed Costs + Target Profit) /
          Contribution Margin per Unit
        </p>
        <p>
          If you want to earn $3,000 profit per month on top of your $2,000
          fixed costs, you need ($2,000 + $3,000) / $16 = 313 candles per
          month. Use our{" "}
          <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
            profit margin calculator
          </Link>{" "}
          to analyze the resulting profit margin at different sales volumes.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Calculate Your Break-Even Point
        </h2>
        <p>
          Ready to find your break-even point? Our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            free break-even calculator
          </Link>{" "}
          does all the math for you. Enter your fixed costs, variable costs,
          and selling price, and get your break-even point in units and
          revenue instantly.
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
