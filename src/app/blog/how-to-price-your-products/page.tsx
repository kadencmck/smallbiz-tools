import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HowToPriceYourProducts() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Business
          </span>
          <span className="text-xs text-[var(--muted)]">October 21, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          How to Price Your Products: Pricing Strategies for Small Businesses
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Pricing is one of the most impactful decisions you will make as a
          business owner. Price too high and you lose customers. Price too low
          and you leave money on the table --- or worse, lose money on every sale.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Many small business owners set prices based on gut feeling, copying
          competitors, or simply doubling their costs. While these approaches
          can work as a starting point, a strategic pricing approach can
          dramatically increase your profitability without changing anything
          else about your business.
        </p>
        <p>
          A 1% increase in price, on average, leads to an 11% increase in
          profit. That makes pricing one of the highest-leverage activities in
          your entire business. This guide covers the most effective pricing
          strategies and helps you choose the right one.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Step 1: Know Your Costs
        </h2>
        <p>
          Before choosing any pricing strategy, you must know your costs
          inside and out. This includes:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Direct costs (COGS):</strong> Materials, manufacturing,
            direct labor, packaging, shipping per unit.
          </li>
          <li>
            <strong>Indirect costs (overhead):</strong> Rent, utilities,
            insurance, software, salaries, marketing --- divided across your
            units.
          </li>
          <li>
            <strong>Your time:</strong> Especially in service businesses, do not
            forget to value your own time.
          </li>
        </ul>
        <p>
          Use our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            break-even calculator
          </Link>{" "}
          to determine the minimum number of units you need to sell at a given
          price to cover all your costs.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Pricing Strategy 1: Cost-Plus Pricing
        </h2>
        <p>
          The simplest approach. Calculate your total cost per unit and add a
          fixed markup percentage.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Selling Price = Cost + (Cost x Markup Percentage)
        </p>
        <p>
          <strong>Example:</strong> Your product costs $20 to make. With a 50%
          markup, your selling price is $30.
        </p>
        <p>
          <strong>Pros:</strong> Simple, predictable margins, easy to calculate.
          Use our{" "}
          <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
            markup calculator
          </Link>{" "}
          to find your selling price instantly.
        </p>
        <p>
          <strong>Cons:</strong> Ignores what customers are willing to pay and
          what competitors charge. You might be leaving significant money on the
          table.
        </p>
        <p>
          <strong>Best for:</strong> Commodity products, wholesale, businesses
          with stable costs.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Pricing Strategy 2: Value-Based Pricing
        </h2>
        <p>
          Set prices based on how much value your product delivers to the
          customer, not how much it costs you to produce.
        </p>
        <p>
          <strong>Example:</strong> An accounting firm charges $5,000 to prepare
          tax returns that save a business $50,000 in taxes. The cost to the
          firm might only be $500 in labor. The price is based on the value
          delivered ($50,000 in savings), not the cost ($500).
        </p>
        <p>
          <strong>Pros:</strong> Highest profit potential, aligns price with
          customer outcomes, creates premium positioning.
        </p>
        <p>
          <strong>Cons:</strong> Requires deep understanding of customer
          perception, harder to calculate, may need market research.
        </p>
        <p>
          <strong>Best for:</strong> Services, software, premium products,
          differentiated offerings.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Pricing Strategy 3: Competitive Pricing
        </h2>
        <p>
          Set prices relative to your competitors. You can price at, below, or
          above market rates depending on your positioning.
        </p>
        <p>
          <strong>Pros:</strong> Simple to implement, reduces risk of being
          dramatically out of market.
        </p>
        <p>
          <strong>Cons:</strong> Ignores your unique cost structure and value
          proposition. Can lead to a race to the bottom on price.
        </p>
        <p>
          <strong>Best for:</strong> Markets with many similar competitors,
          commoditized products, new businesses trying to enter an established
          market.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Pricing Strategy 4: Psychological Pricing
        </h2>
        <p>
          Leverage pricing psychology to make prices more attractive. Common
          tactics include:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Charm pricing:</strong> $9.99 instead of $10.00. The left
            digit effect makes the price feel significantly lower.
          </li>
          <li>
            <strong>Price anchoring:</strong> Show a higher "original" price
            next to the sale price to make the discount feel larger.
          </li>
          <li>
            <strong>Tiered pricing:</strong> Offer three options (basic,
            standard, premium). Most people choose the middle option, so make
            sure that is your most profitable tier.
          </li>
          <li>
            <strong>Bundle pricing:</strong> Package products together at a
            discount. Customers perceive more value, and you increase average
            order size.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How to Test and Adjust Prices
        </h2>
        <p>
          Pricing is not a one-time decision. Here is how to test effectively:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>A/B test when possible.</strong> If you sell online, test
            different prices with different audiences and measure conversion
            rates and total revenue.
          </li>
          <li>
            <strong>Raise prices gradually.</strong> A 5-10% increase often
            has minimal impact on demand but significant impact on profit.
            Check the impact using our{" "}
            <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
              profit margin calculator
            </Link>
            .
          </li>
          <li>
            <strong>Watch your margins, not just revenue.</strong> Higher
            revenue at lower margins might mean less profit.
          </li>
          <li>
            <strong>Ask customers.</strong> Surveys and conversations reveal
            how customers perceive your pricing and what they would pay.
          </li>
          <li>
            <strong>Review quarterly.</strong> Costs change, competitors adjust,
            and customer preferences shift. Revisit pricing regularly.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Pricing Mistakes to Avoid
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Underpricing to compete.</strong> Competing on price alone
            is a losing strategy for small businesses. You cannot out-discount
            Amazon or Walmart.
          </li>
          <li>
            <strong>Not accounting for all costs.</strong> Include overhead,
            your time, payment processing fees, and returns in your calculations.
          </li>
          <li>
            <strong>Confusing markup and margin.</strong> Read our{" "}
            <Link href="/blog/markup-vs-margin" className="text-[var(--accent)] underline">
              markup vs. margin guide
            </Link>{" "}
            to avoid this costly mistake.
          </li>
          <li>
            <strong>Being afraid to raise prices.</strong> Most businesses
            undercharge. If your quality is good, customers will pay more than
            you think.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Run the Numbers
        </h2>
        <p>
          Whatever pricing strategy you choose, make sure the numbers work. Use
          our{" "}
          <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
            markup calculator
          </Link>{" "}
          to find the right selling price, our{" "}
          <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
            profit margin calculator
          </Link>{" "}
          to analyze profitability, and our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            break-even calculator
          </Link>{" "}
          to know exactly how many units you need to sell to cover costs.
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
