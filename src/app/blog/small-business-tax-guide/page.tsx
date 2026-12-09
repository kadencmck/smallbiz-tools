import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function SmallBusinessTaxGuide() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Finance
          </span>
          <span className="text-xs text-[var(--muted)]">October 28, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Small Business Tax Guide: What You Need to Know in 2026
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Taxes are one of the biggest expenses --- and biggest sources of
          stress --- for small business owners. This guide breaks it all down
          in plain English.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Small business taxes can feel overwhelming, especially when you are
          juggling everything else that comes with running a business. But
          understanding the basics can save you thousands of dollars and keep
          you out of trouble with the IRS.
        </p>
        <p>
          This guide covers the essential tax concepts every small business
          owner needs to know in 2026, from choosing the right business
          structure to maximizing deductions and avoiding common mistakes.
        </p>
        <p>
          <strong>Important disclaimer:</strong> This guide is for educational
          purposes only and does not constitute tax advice. Tax situations vary
          widely, and you should consult a qualified tax professional for advice
          specific to your business.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How Your Business Structure Affects Taxes
        </h2>
        <p>
          Your business structure determines how you file taxes and what rates
          you pay. Here are the most common structures:
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Sole Proprietorship</h3>
        <p>
          The simplest structure. Business income and expenses are reported on
          Schedule C of your personal tax return. You pay income tax at your
          personal rate plus self-employment tax (15.3%) on net earnings. No
          separate business tax return is required.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">LLC (Single-Member)</h3>
        <p>
          By default, a single-member LLC is taxed the same as a sole
          proprietorship. The LLC provides liability protection but does not
          change your tax situation unless you elect to be taxed as an S-Corp.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">S Corporation</h3>
        <p>
          An S-Corp can save you money on self-employment tax. You pay yourself
          a "reasonable salary" (subject to payroll taxes) and take additional
          profits as distributions (not subject to self-employment tax). This
          strategy typically benefits businesses earning over $50,000-$75,000
          in net profit.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">C Corporation</h3>
        <p>
          C-Corps pay corporate tax at a flat 21% rate. However, profits
          distributed as dividends are taxed again at the shareholder level
          ("double taxation"). This structure is usually best for businesses
          that reinvest most profits or plan to seek venture capital.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Quarterly Estimated Tax Payments
        </h2>
        <p>
          Unlike employees who have taxes withheld from each paycheck, business
          owners must pay estimated taxes quarterly. The deadlines are:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Q1: April 15</li>
          <li>Q2: June 15</li>
          <li>Q3: September 15</li>
          <li>Q4: January 15 (of the following year)</li>
        </ul>
        <p>
          If you underpay, you may owe penalties and interest. A common rule of
          thumb is to set aside 25-30% of your net business income for taxes.
          Use our{" "}
          <Link href="/tools/paycheck-calculator" className="text-[var(--accent)] underline">
            paycheck calculator
          </Link>{" "}
          to estimate your effective tax rate and plan accordingly.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common Small Business Tax Deductions
        </h2>
        <p>
          Deductions reduce your taxable income, which directly lowers your tax
          bill. Here are the most valuable deductions for small businesses:
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Home Office Deduction</h3>
        <p>
          If you use part of your home exclusively and regularly for business,
          you can deduct a portion of your rent/mortgage, utilities, insurance,
          and repairs. The simplified method allows $5 per square foot up to
          300 square feet ($1,500 max).
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Vehicle Expenses</h3>
        <p>
          You can deduct business-related vehicle expenses using either the
          standard mileage rate (67 cents per mile in 2026) or actual expenses
          (gas, insurance, repairs, depreciation). Keep a mileage log to
          substantiate your deduction.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Health Insurance Premiums</h3>
        <p>
          Self-employed individuals can deduct 100% of health insurance
          premiums for themselves, their spouse, and dependents. This is an
          "above the line" deduction, meaning you get it even if you do not
          itemize.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Retirement Contributions</h3>
        <p>
          Contributions to SEP-IRAs, SIMPLE IRAs, or Solo 401(k) plans are
          tax-deductible. A Solo 401(k) allows contributions up to $69,000 in
          2026 (or $76,500 if you are 50+), making it one of the most powerful
          tax-reduction strategies available.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Other Common Deductions</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>Business insurance premiums</li>
          <li>Professional development and education</li>
          <li>Software subscriptions and tools</li>
          <li>Advertising and marketing expenses</li>
          <li>Professional services (accountant, lawyer)</li>
          <li>Office supplies and equipment</li>
          <li>Business travel and meals (50% for meals)</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Sales Tax Basics
        </h2>
        <p>
          If you sell physical products (and in many states, digital products or
          services), you are required to collect and remit sales tax. Sales tax
          rates vary by state and locality. After the 2018 Wayfair decision,
          you may need to collect sales tax in states where you have "economic
          nexus" --- even if you have no physical presence there.
        </p>
        <p>
          Use our{" "}
          <Link href="/tools/sales-tax-calculator" className="text-[var(--accent)] underline">
            sales tax calculator
          </Link>{" "}
          to quickly calculate sales tax for any state.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common Tax Mistakes to Avoid
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Mixing personal and business finances.</strong> Use separate
            bank accounts and credit cards for business expenses.
          </li>
          <li>
            <strong>Not keeping receipts.</strong> The IRS requires
            documentation for all business expenses. Use an app to photograph
            receipts immediately.
          </li>
          <li>
            <strong>Missing quarterly payment deadlines.</strong> Late payments
            incur penalties of 0.5% per month plus interest.
          </li>
          <li>
            <strong>Overlooking deductions.</strong> Many business owners miss
            legitimate deductions because they do not know about them.
          </li>
          <li>
            <strong>Classifying employees as contractors.</strong> Misclassification
            can result in back taxes, penalties, and interest.
          </li>
          <li>
            <strong>Not planning for taxes throughout the year.</strong> Waiting
            until April to think about taxes leads to unpleasant surprises.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Tax Planning Tips
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Track income and expenses monthly, not just at year-end.
          </li>
          <li>
            Set aside a fixed percentage of every payment for taxes in a
            separate savings account.
          </li>
          <li>
            Review your tax situation with a professional at least once a year,
            ideally in Q4 so you can still take action.
          </li>
          <li>
            Consider timing large purchases or expenses to maximize deductions
            in the current year.
          </li>
          <li>
            Maximize retirement contributions before year-end (SEP-IRA
            contributions can be made until your tax filing deadline).
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Tools to Help
        </h2>
        <p>
          Staying on top of your business finances makes tax time much easier.
          Use our{" "}
          <Link href="/tools/sales-tax-calculator" className="text-[var(--accent)] underline">
            sales tax calculator
          </Link>{" "}
          for quick sales tax calculations and our{" "}
          <Link href="/tools/paycheck-calculator" className="text-[var(--accent)] underline">
            paycheck calculator
          </Link>{" "}
          to understand your take-home pay after taxes.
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
