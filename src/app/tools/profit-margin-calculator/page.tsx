"use client";

import { useState } from "react";
import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n)) return "—";
  return n.toFixed(2) + "%";
}

export default function ProfitMarginCalculator() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [revenue, setRevenue] = useState<number>(0);
  const [cogs, setCogs] = useState<number>(0);
  const [operatingExpenses, setOperatingExpenses] = useState<number>(0);
  const [otherExpenses, setOtherExpenses] = useState<number>(0);
  const [taxExpenses, setTaxExpenses] = useState<number>(0);

  const grossProfit = revenue - cogs;
  const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;

  const operatingProfit = grossProfit - operatingExpenses;
  const operatingMargin = revenue > 0 ? (operatingProfit / revenue) * 100 : 0;

  const netProfit = operatingProfit - otherExpenses - taxExpenses;
  const netMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  const markup = cogs > 0 ? ((revenue - cogs) / cogs) * 100 : 0;

  function handleCopy() {
    let text = "PROFIT MARGIN ANALYSIS\n\n";
    text += `Revenue: ${formatCurrency(revenue)}\n`;
    text += `COGS: ${formatCurrency(cogs)}\n`;
    text += `Gross Profit: ${formatCurrency(grossProfit)} (${formatPercent(grossMargin)})\n`;
    text += `Operating Expenses: ${formatCurrency(operatingExpenses)}\n`;
    text += `Operating Profit: ${formatCurrency(operatingProfit)} (${formatPercent(operatingMargin)})\n`;
    text += `Other Expenses: ${formatCurrency(otherExpenses)}\n`;
    text += `Taxes: ${formatCurrency(taxExpenses)}\n`;
    text += `Net Profit: ${formatCurrency(netProfit)} (${formatPercent(netMargin)})\n`;
    text += `Markup: ${formatPercent(markup)}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Profit Margin Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate gross, operating, and net profit margins for your business.
          Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Revenue</legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={revenue || ""}
                onChange={(e) => setRevenue(Number(e.target.value))}
                placeholder="Total Revenue"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={0.01}
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Costs</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Cost of Goods Sold (COGS)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={cogs || ""}
                    onChange={(e) => setCogs(Number(e.target.value))}
                    placeholder="Direct costs"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Operating Expenses (rent, salaries, marketing, etc.)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={operatingExpenses || ""}
                    onChange={(e) =>
                      setOperatingExpenses(Number(e.target.value))
                    }
                    placeholder="Overhead costs"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Other Expenses (interest, depreciation, etc.)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={otherExpenses || ""}
                    onChange={(e) => setOtherExpenses(Number(e.target.value))}
                    placeholder="Other costs"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Taxes</label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={taxExpenses || ""}
                    onChange={(e) => setTaxExpenses(Number(e.target.value))}
                    placeholder="Tax amount"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Gross Margin */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">Gross Profit Margin</h3>
              <span
                className={`text-2xl font-bold ${grossMargin >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {formatPercent(grossMargin)}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${Math.max(0, Math.min(100, grossMargin))}%` }}
              />
            </div>
            <div className="flex justify-between text-sm text-[var(--muted)]">
              <span>Gross Profit: {formatCurrency(grossProfit)}</span>
              <span>Markup: {formatPercent(markup)}</span>
            </div>
          </div>

          {/* Operating Margin */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">Operating Profit Margin</h3>
              <span
                className={`text-2xl font-bold ${operatingMargin >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {formatPercent(operatingMargin)}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
              <div
                className={`h-3 rounded-full transition-all ${operatingMargin >= 0 ? "bg-blue-500" : "bg-red-400"}`}
                style={{
                  width: `${Math.max(0, Math.min(100, Math.abs(operatingMargin)))}%`,
                }}
              />
            </div>
            <p className="text-sm text-[var(--muted)]">
              Operating Profit: {formatCurrency(operatingProfit)}
            </p>
          </div>

          {/* Net Margin */}
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">Net Profit Margin</h3>
              <span
                className={`text-3xl font-bold ${netMargin >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {formatPercent(netMargin)}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
              <div
                className={`h-3 rounded-full transition-all ${netMargin >= 0 ? "bg-green-600" : "bg-red-400"}`}
                style={{
                  width: `${Math.max(0, Math.min(100, Math.abs(netMargin)))}%`,
                }}
              />
            </div>
            <p className="text-sm text-[var(--muted)]">
              Net Profit: {formatCurrency(netProfit)}
            </p>
          </div>

          {/* Summary */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Revenue</td>
                  <td className="py-2 text-right">{formatCurrency(revenue)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">COGS</td>
                  <td className="py-2 text-right text-red-500">
                    -{formatCurrency(cogs)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)] font-medium">
                  <td className="py-2">Gross Profit</td>
                  <td className="py-2 text-right">
                    {formatCurrency(grossProfit)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">
                    Operating Expenses
                  </td>
                  <td className="py-2 text-right text-red-500">
                    -{formatCurrency(operatingExpenses)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Other Expenses</td>
                  <td className="py-2 text-right text-red-500">
                    -{formatCurrency(otherExpenses)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Taxes</td>
                  <td className="py-2 text-right text-red-500">
                    -{formatCurrency(taxExpenses)}
                  </td>
                </tr>
                <tr className="font-bold text-base">
                  <td className="py-2">Net Profit</td>
                  <td
                    className={`py-2 text-right ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    {formatCurrency(netProfit)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Copy / Print */}
          <div className="flex gap-3 no-print">
            <button
              onClick={handleCopy}
              className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
            >
              {copied ? "Copied!" : "Copy Results"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Track Gross and Net Margin Separately", text: "Gross margin shows product profitability before overhead. Net margin shows what you actually keep. A healthy gross margin with a poor net margin means your operating costs are too high." },
            { title: "Benchmark Against Your Industry", text: "A 5% net margin is excellent for grocery stores but poor for software companies. Compare your margins to industry averages rather than arbitrary targets." },
            { title: "Watch for Margin Erosion Over Time", text: "Calculate margins monthly, not just annually. Slowly rising supplier costs or increasing discounts can erode margins without you noticing until it's too late." },
            { title: "Factor in All Variable Costs", text: "Don't forget payment processing fees (2-3%), shipping, returns, and packaging. These \"small\" costs can eat 5-10% of revenue in e-commerce." },
            { title: "Use Margin to Set Minimum Prices", text: "Calculate the lowest price you can charge while maintaining your target margin. This gives you a floor for negotiations and promotions." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Enter your revenue", desc: "Input your total sales revenue for the period you want to analyze, whether a single product sale or your monthly total." },
            { step: "Enter your costs", desc: "Add the cost of goods sold (COGS) or total expenses depending on whether you're calculating gross or net margin." },
            { step: "Read your margin percentage", desc: "The tool calculates your profit margin as a percentage. Above 20% is strong for most small businesses; above 50% is excellent." },
            { step: "Experiment with scenarios", desc: "Try different revenue and cost combinations to see how price changes or cost reductions would impact your profitability." },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">{i + 1}</span>
              <div>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        {[
          {
            q: "What is a good profit margin for a small business?",
            a: "A good net profit margin varies by industry, but most small businesses aim for 7-10% net profit margin. Retail businesses typically see 2-5%, while service-based businesses can achieve 15-20% or higher. Gross margins are higher, often 30-50% for product businesses. The key is to benchmark against your specific industry rather than a universal standard."
          },
          {
            q: "What is the difference between gross margin and net margin?",
            a: "Gross margin measures the percentage of revenue remaining after subtracting only the direct cost of goods sold (COGS), while net margin accounts for all expenses including operating costs, taxes, interest, and depreciation. Gross margin shows how efficiently you produce or source products, while net margin reveals your true bottom-line profitability after every expense."
          },
          {
            q: "How do I calculate profit margin from cost and selling price?",
            a: "To calculate profit margin, subtract your total costs from your revenue, then divide that number by revenue and multiply by 100. For example, if you sell a product for $100 and it costs $60 to make, your profit margin is ($100 - $60) / $100 x 100 = 40%. This calculator handles the math automatically for gross, operating, and net margins."
          },
          {
            q: "What is the difference between markup and margin?",
            a: "Markup is calculated as a percentage of cost, while margin is calculated as a percentage of selling price. A 50% markup on a $10 item means you sell it for $15, but that same $5 profit represents only a 33.3% margin. Markup is always a larger number than margin for the same transaction, which is a common source of confusion in pricing."
          },
          {
            q: "How can I improve my profit margin?",
            a: "You can improve profit margins by increasing prices, reducing cost of goods sold through better supplier negotiations or bulk purchasing, cutting operating expenses like rent or unnecessary subscriptions, improving operational efficiency, and focusing on higher-margin products or services. Even small percentage improvements in margin can significantly impact your bottom line over time."
          },
          {
            q: "Why is my gross margin high but net margin low?",
            a: "A high gross margin with a low net margin indicates that your operating expenses, taxes, or other overhead costs are consuming most of your gross profit. This is common in businesses with high rent, large payroll, significant marketing spend, or heavy debt servicing. Review your operating expenses line by line to identify areas where you can reduce overhead without hurting revenue."
          }
        ].map((faq, i) => (
          <div key={i} className="border-b border-[var(--border)]">
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full flex justify-between items-center py-4 text-left font-medium hover:text-[var(--accent)] transition-colors"
            >
              <span>{faq.q}</span>
              <span className="ml-4 text-[var(--muted)] text-xl leading-none">{openFaq === i ? "−" : "+"}</span>
            </button>
            {openFaq === i && (
              <p className="pb-4 text-[var(--muted)] leading-relaxed">{faq.a}</p>
            )}
          </div>
        ))}
      </section>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Profit Margins
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Profit margin is the percentage of revenue that remains after costs are
          deducted. There are three main types of profit margin that every
          business owner should track:
        </p>
        <h3 className="text-lg font-semibold mb-2">Gross Profit Margin</h3>
        <p className="text-[var(--muted)] mb-4">
          Gross profit margin measures how much money remains after subtracting
          the direct costs of producing your goods or services (COGS). A higher
          gross margin means more money available to cover operating expenses and
          generate profit. Formula: (Revenue - COGS) / Revenue &times; 100
        </p>
        <h3 className="text-lg font-semibold mb-2">Operating Profit Margin</h3>
        <p className="text-[var(--muted)] mb-4">
          Operating margin accounts for all the costs of running your business,
          including rent, salaries, marketing, and other overhead. This tells you
          how efficiently your business operates day-to-day. Formula: (Gross
          Profit - Operating Expenses) / Revenue &times; 100
        </p>
        <h3 className="text-lg font-semibold mb-2">Net Profit Margin</h3>
        <p className="text-[var(--muted)] mb-4">
          Net profit margin is the bottom line — the percentage of revenue that
          remains after all costs, including taxes, interest, and depreciation.
          This is the most important margin for understanding your business&apos;s
          true profitability. Formula: Net Profit / Revenue &times; 100
        </p>
        <h3 className="text-lg font-semibold mb-2">Profit Margin Benchmarks by Industry</h3>
        <p className="text-[var(--muted)] mb-4">
          Profit margins vary dramatically across industries, so comparing your numbers to the right
          benchmark is essential. Software and technology companies often see net margins of 15-25% due
          to low marginal costs. Professional services firms like accounting, consulting, and legal
          practices typically achieve 10-20% net margins. Restaurants and food service businesses
          operate on thin margins of 3-9%, while grocery and retail stores average just 1-3%. Construction
          companies generally fall in the 5-10% range. Healthcare practices can range from 5% for primary
          care to 20% or more for specialized services. If your margin falls significantly below your
          industry average, it signals an opportunity to either raise prices, reduce costs, or both.
        </p>
        <h3 className="text-lg font-semibold mb-2">Strategies to Improve Your Profit Margin</h3>
        <p className="text-[var(--muted)] mb-4">
          Improving profit margins comes down to two levers: increasing revenue per sale or decreasing
          costs. On the revenue side, consider raising prices by 5-10% — many small businesses undercharge
          and discover that modest price increases have minimal impact on customer retention. Upselling
          and cross-selling higher-margin products or services to existing customers is another effective
          approach. Bundling services together at a slight premium can increase average transaction value
          while delivering more perceived value to the client.
        </p>
        <p className="text-[var(--muted)] mb-4">
          On the cost side, renegotiating supplier contracts annually can yield savings of 5-15%.
          Automating repetitive tasks reduces labor costs and frees your team for higher-value work.
          Reviewing subscriptions and recurring expenses quarterly often reveals tools and services you
          no longer need. Reducing waste and improving inventory management prevents money from sitting
          on shelves. Finally, outsourcing non-core functions like bookkeeping or IT support can be more
          cost-effective than hiring full-time staff, especially for businesses with fewer than 20 employees.
        </p>
        <h3 className="text-lg font-semibold mb-2">When to Worry About Your Margins</h3>
        <p className="text-[var(--muted)] mb-4">
          Declining margins over three or more consecutive months is a warning sign that requires
          investigation. Common causes include supplier price increases that were not passed along to
          customers, scope creep on projects that erodes effective hourly rates, discounting too heavily
          to win business, and rising overhead costs from growth without proportional revenue increases.
          Tracking your margins monthly using this calculator helps you spot trends early, before a
          temporary dip becomes a structural problem that threatens your business.
        </p>
      </section>

      <AffiliateLink
        href="#"
        label="Track your margins automatically with QuickBooks"
        description="Connect your accounts and see real-time profit margins across your entire business."
        sponsored
      />

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
