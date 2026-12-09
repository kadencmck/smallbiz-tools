import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HowMuchDoesItCostToStartABusiness() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Business
          </span>
          <span className="text-xs text-[var(--muted)]">November 18, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          How Much Does It Cost to Start a Business in 2026?
        </h1>
        <p className="text-lg text-[var(--muted)]">
          The honest answer: it depends entirely on the type of business. But
          with real data and smart planning, you can avoid unpleasant surprises.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          The number one question aspiring entrepreneurs ask is "how much money
          do I need to start?" The SBA reports that most micro-businesses start
          with under $3,000, while the average small business costs between
          $30,000 and $40,000 in the first year. But averages hide enormous
          variation.
        </p>
        <p>
          A freelance graphic designer can launch for under $500. A restaurant
          might need $275,000 or more. This guide breaks down the real costs by
          business type so you can build a realistic budget for your specific
          situation.
        </p>
        <p>
          Once you have a sense of your total costs, use our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            break-even calculator
          </Link>{" "}
          to figure out how long it will take to recoup your investment.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Universal Startup Costs (Every Business Needs These)
        </h2>
        <p>
          Regardless of your business type, you will likely incur these costs:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Business registration and licenses:</strong> $50-$500
            depending on your state and business structure (LLC, corporation,
            sole proprietorship).
          </li>
          <li>
            <strong>Business insurance:</strong> $500-$3,000/year for general
            liability. More if you need professional liability, workers comp, or
            property insurance.
          </li>
          <li>
            <strong>Accounting and legal setup:</strong> $500-$2,000 for initial
            consultations, bookkeeping software, and potentially a business bank
            account.
          </li>
          <li>
            <strong>Website and domain:</strong> $0-$200/year for a basic site.
            More if you need e-commerce or custom development.
          </li>
          <li>
            <strong>Marketing materials:</strong> $200-$2,000 for business cards,
            signage, initial advertising.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Startup Costs by Business Type
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Online Business / Freelancing: $500-$5,000
        </h3>
        <p>
          This is the most affordable path. Your major costs are a computer
          (which you may already own), software subscriptions, a website, and
          marketing. Many freelancers start while still employed, using savings
          to cover the gap before revenue stabilizes.
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Computer and equipment: $0-$2,000</li>
          <li>Software and subscriptions: $50-$200/month</li>
          <li>Website and hosting: $100-$500/year</li>
          <li>Marketing and advertising: $200-$2,000</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Service Business (Consulting, Cleaning, Lawn Care): $2,000-$15,000
        </h3>
        <p>
          Service businesses need equipment specific to their trade, a vehicle
          (or vehicle expenses), insurance, and marketing to find initial
          clients. The range is wide because a consultant needs little more than
          a laptop, while a cleaning company needs supplies, equipment, and
          bonding insurance.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Retail Store: $50,000-$150,000
        </h3>
        <p>
          Brick-and-mortar retail has the highest upfront costs. Lease deposits
          (often first and last month plus security), buildout and fixtures,
          initial inventory, POS systems, and signage add up quickly. Location
          quality directly impacts rent costs.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Restaurant: $175,000-$750,000
        </h3>
        <p>
          Restaurants are capital-intensive. Commercial kitchen equipment alone
          can cost $75,000-$150,000. Add lease costs, interior buildout, health
          department compliance, initial food inventory, POS systems, and
          staffing for the first few months.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          E-Commerce Business: $5,000-$30,000
        </h3>
        <p>
          If you are selling physical products online, your biggest costs are
          initial inventory, product photography, website and platform fees
          (Shopify, WooCommerce), packaging, and initial marketing spend.
          Dropshipping reduces inventory costs but lowers margins.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Costs Most People Forget
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Living expenses during ramp-up.</strong> Most businesses take
            6-18 months to become profitable. Budget for your personal expenses
            during this period.
          </li>
          <li>
            <strong>Taxes.</strong> As a business owner, you are responsible for
            self-employment tax, quarterly estimated payments, and potentially
            sales tax. Set aside 25-30% of profits.
          </li>
          <li>
            <strong>Emergency fund.</strong> Equipment breaks, clients pay late,
            and unexpected expenses arise. Keep 3-6 months of operating expenses
            in reserve.
          </li>
          <li>
            <strong>Professional development.</strong> Training, certifications,
            conferences, and books are investments in your business.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How to Reduce Your Startup Costs
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Start from home.</strong> Avoid commercial rent until revenue
            justifies it.
          </li>
          <li>
            <strong>Buy used equipment.</strong> Restaurant equipment auctions,
            refurbished computers, and secondhand furniture can save thousands.
          </li>
          <li>
            <strong>Use free tools.</strong> Free invoicing, calculators, and
            business document generators (like the ones on this site) eliminate
            software costs.
          </li>
          <li>
            <strong>Start lean and validate.</strong> Test your business concept
            with minimal investment before going all-in.
          </li>
          <li>
            <strong>Barter services.</strong> Trade your skills with other
            business owners to reduce cash outlays.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Financing Your Startup
        </h2>
        <p>
          If your savings do not cover the full startup cost, here are your
          options:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>SBA loans:</strong> Government-backed loans with favorable
            terms. Use our{" "}
            <Link href="/tools/business-loan-calculator" className="text-[var(--accent)] underline">
              business loan calculator
            </Link>{" "}
            to estimate monthly payments.
          </li>
          <li>
            <strong>Business credit cards:</strong> Useful for smaller expenses
            but watch the interest rates.
          </li>
          <li>
            <strong>Microloans:</strong> Organizations like Kiva and Grameen
            America offer small loans to new businesses.
          </li>
          <li>
            <strong>Friends and family:</strong> If you go this route, put
            everything in writing.
          </li>
          <li>
            <strong>Bootstrapping:</strong> Start small, reinvest profits, and
            grow organically.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Plan Your Numbers
        </h2>
        <p>
          The best thing you can do before launching is build a realistic
          financial plan. Use our{" "}
          <Link href="/tools/break-even-calculator" className="text-[var(--accent)] underline">
            break-even calculator
          </Link>{" "}
          to see when you will start turning a profit, and our{" "}
          <Link href="/tools/business-loan-calculator" className="text-[var(--accent)] underline">
            business loan calculator
          </Link>{" "}
          to understand the true cost of financing. The more prepared you are,
          the better your chances of success.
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
