import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HowToCalculateProfitMargin() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Finance
          </span>
          <span className="text-xs text-[var(--muted)]">December 1, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          How to Calculate Profit Margin: A Complete Guide for Small Businesses
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Understanding your profit margin is one of the most important things
          you can do as a business owner. It tells you how much money you
          actually keep from every dollar of revenue.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Profit margin is the percentage of revenue that remains after you
          subtract your costs. It is the clearest measure of your business's
          financial health and efficiency. Whether you are setting prices,
          applying for a loan, or planning for growth, profit margin is the
          number lenders, investors, and you need to understand.
        </p>
        <p>
          Many small business owners confuse revenue with profit. You might bring
          in $500,000 a year, but if your costs are $480,000, your actual profit
          is only $20,000 --- a 4% margin. Knowing your margin helps you make
          better decisions about pricing, cost control, and where to invest.
        </p>
        <p>
          In this guide, we will walk through the three types of profit margin,
          show you the formulas, give real examples, and share actionable tips to
          improve your margins over time. You can also use our{" "}
          <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
            free profit margin calculator
          </Link>{" "}
          to run the numbers instantly.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          The Three Types of Profit Margin
        </h2>
        <p>
          There are three main profit margin metrics, and each one tells you
          something different about your business.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          1. Gross Profit Margin
        </h3>
        <p>
          Gross profit margin measures how much money is left after subtracting
          the direct cost of producing your goods or services (known as Cost of
          Goods Sold or COGS). This includes raw materials, direct labor, and
          manufacturing costs.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Gross Profit Margin = ((Revenue - COGS) / Revenue) x 100
        </p>
        <p>
          <strong>Example:</strong> You sell handmade candles. Your revenue is
          $100,000 and your COGS (wax, wicks, jars, labels, direct labor) is
          $40,000. Your gross profit margin is (($100,000 - $40,000) / $100,000)
          x 100 = 60%.
        </p>
        <p>
          A healthy gross margin means you have enough room to cover your
          operating expenses and still make a profit. If your gross margin is
          low, you need to either raise prices or reduce production costs before
          addressing anything else.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          2. Operating Profit Margin
        </h3>
        <p>
          Operating profit margin accounts for all operating expenses --- rent,
          utilities, salaries, marketing, insurance --- in addition to COGS. It
          shows how efficiently you run the day-to-day business.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Operating Profit Margin = (Operating Income / Revenue) x 100
        </p>
        <p>
          Using the candle example: if your operating expenses (rent, marketing,
          insurance, admin salaries) total $35,000, your operating income is
          $100,000 - $40,000 - $35,000 = $25,000. Your operating margin is 25%.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          3. Net Profit Margin
        </h3>
        <p>
          Net profit margin is the bottom line. It includes everything:
          COGS, operating expenses, interest payments, taxes, and any other
          costs. This is the truest measure of how much profit your business
          generates per dollar of revenue.
        </p>
        <p className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 font-mono text-sm">
          Net Profit Margin = (Net Income / Revenue) x 100
        </p>
        <p>
          Continuing the example: after $3,000 in interest and $5,000 in taxes,
          your net income is $17,000. Your net profit margin is 17%. This means
          you keep 17 cents of every dollar earned.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What Is a Good Profit Margin?
        </h2>
        <p>
          Profit margins vary significantly by industry. A grocery store might
          operate on 2-3% net margins, while a software company could see 20-30%
          or higher. Here are some general benchmarks:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Retail:</strong> 2-5% net margin</li>
          <li><strong>Restaurants:</strong> 3-9% net margin</li>
          <li><strong>Professional services:</strong> 15-25% net margin</li>
          <li><strong>Software/SaaS:</strong> 20-40% net margin</li>
          <li><strong>Manufacturing:</strong> 5-10% net margin</li>
        </ul>
        <p>
          The key is to compare your margins against businesses in your specific
          industry, not across industries. A 5% net margin is excellent for a
          grocery store but concerning for a consulting firm.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How to Improve Your Profit Margin
        </h2>
        <p>
          There are only two levers: increase revenue or decrease costs. Here are
          specific strategies for each.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Increase Revenue</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Raise prices strategically.</strong> Even a small price
            increase can significantly improve margins. Use our{" "}
            <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
              markup calculator
            </Link>{" "}
            to see the impact.
          </li>
          <li>
            <strong>Upsell and cross-sell.</strong> Increase average order value
            by offering complementary products or premium versions.
          </li>
          <li>
            <strong>Focus on high-margin products.</strong> Not all products
            contribute equally to your bottom line. Double down on what is most
            profitable.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">Decrease Costs</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Negotiate with suppliers.</strong> Even 5-10% savings on COGS
            flows directly to your bottom line.
          </li>
          <li>
            <strong>Reduce waste.</strong> Track inventory carefully and minimize
            overproduction or spoilage.
          </li>
          <li>
            <strong>Automate repetitive tasks.</strong> Use free tools to reduce
            administrative time and costs.
          </li>
          <li>
            <strong>Review subscriptions and overhead.</strong> Cancel unused
            software, renegotiate leases, and audit recurring expenses quarterly.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common Profit Margin Mistakes
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Confusing markup with margin.</strong> A 50% markup is not a
            50% margin. Read our{" "}
            <Link href="/blog/markup-vs-margin" className="text-[var(--accent)] underline">
              markup vs. margin guide
            </Link>{" "}
            to understand the difference.
          </li>
          <li>
            <strong>Ignoring hidden costs.</strong> Factor in shipping, payment
            processing fees, returns, and your own time.
          </li>
          <li>
            <strong>Setting prices based only on competitors.</strong> Your cost
            structure may be different. Always start with your own numbers.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Calculate Your Profit Margin Now
        </h2>
        <p>
          Understanding your profit margin is the first step to improving it.
          Use our{" "}
          <Link href="/tools/profit-margin-calculator" className="text-[var(--accent)] underline">
            free profit margin calculator
          </Link>{" "}
          to get your numbers instantly. If you are also trying to set the right
          prices, our{" "}
          <Link href="/tools/markup-calculator" className="text-[var(--accent)] underline">
            markup calculator
          </Link>{" "}
          can help you work backwards from your desired margin to the right
          selling price.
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
