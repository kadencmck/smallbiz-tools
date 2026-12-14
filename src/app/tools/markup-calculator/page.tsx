"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  if (!isFinite(n)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n)) return "0.00%";
  return n.toFixed(2) + "%";
}

type CalcMode = "markup" | "sellingPrice";

export default function MarkupCalculator() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [cost, setCost] = useState<number>(0);
  const [markupPercent, setMarkupPercent] = useState<number>(0);
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [mode, setMode] = useState<CalcMode>("markup");

  // Derived calculations
  const effectiveSellingPrice =
    mode === "markup" ? cost + cost * (markupPercent / 100) : sellingPrice;

  const effectiveMarkup =
    mode === "sellingPrice" && cost > 0
      ? ((sellingPrice - cost) / cost) * 100
      : markupPercent;

  const profit = effectiveSellingPrice - cost;
  const marginPercent =
    effectiveSellingPrice > 0 ? (profit / effectiveSellingPrice) * 100 : 0;
  const revenue = effectiveSellingPrice;

  const costPercent =
    effectiveSellingPrice > 0 ? (cost / effectiveSellingPrice) * 100 : 0;
  const profitPercent =
    effectiveSellingPrice > 0 ? (profit / effectiveSellingPrice) * 100 : 0;

  function handleCopy() {
    let text = "MARKUP CALCULATION\n\n";
    text += `Cost: ${formatCurrency(cost)}\n`;
    text += `Markup: ${formatPercent(effectiveMarkup)}\n`;
    text += `Selling Price: ${formatCurrency(effectiveSellingPrice)}\n`;
    text += `Profit: ${formatCurrency(profit)}\n`;
    text += `Margin: ${formatPercent(marginPercent)}\n`;
    text += `Revenue (per unit): ${formatCurrency(revenue)}\n`;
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
        <h1 className="text-3xl font-bold mb-2">Markup Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate markup percentage, selling price, profit, and margin
          instantly. Free for small business owners and entrepreneurs.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          {/* Cost */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Cost (Your Cost)</legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={cost || ""}
                onChange={(e) => setCost(Number(e.target.value))}
                placeholder="0.00"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={0.01}
              />
            </div>
          </fieldset>

          {/* Mode Selector */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Calculate By</legend>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setMode("markup")}
                className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-colors ${
                  mode === "markup"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)]"
                }`}
              >
                Markup %
              </button>
              <button
                onClick={() => setMode("sellingPrice")}
                className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-colors ${
                  mode === "sellingPrice"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)]"
                }`}
              >
                Selling Price
              </button>
            </div>

            {mode === "markup" ? (
              <div>
                <label className="text-xs text-[var(--muted)]">Markup Percentage</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={markupPercent || ""}
                    onChange={(e) => setMarkupPercent(Number(e.target.value))}
                    placeholder="0"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                  <span className="text-[var(--muted)]">%</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="text-xs text-[var(--muted)]">Selling Price</label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={sellingPrice || ""}
                    onChange={(e) => setSellingPrice(Number(e.target.value))}
                    placeholder="0.00"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </div>
            )}
          </fieldset>

          {/* Formulas */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Formulas</legend>
            <div className="space-y-3 text-sm text-[var(--muted)]">
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">Markup %</p>
                <p className="font-mono text-xs">
                  Markup = ((Selling Price - Cost) / Cost) &times; 100
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">Margin %</p>
                <p className="font-mono text-xs">
                  Margin = ((Selling Price - Cost) / Selling Price) &times; 100
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">Selling Price</p>
                <p className="font-mono text-xs">
                  Price = Cost &times; (1 + Markup% / 100)
                </p>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Key Results */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Selling Price
              </p>
              <p className="text-2xl font-bold">{formatCurrency(effectiveSellingPrice)}</p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Profit
              </p>
              <p
                className={`text-2xl font-bold ${
                  profit >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(profit)}
              </p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Markup %
              </p>
              <p className="text-2xl font-bold">
                {formatPercent(effectiveMarkup)}
              </p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Margin %
              </p>
              <p className="text-2xl font-bold">{formatPercent(marginPercent)}</p>
            </div>
          </div>

          {/* Revenue */}
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
            <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
              Revenue (per unit sold)
            </p>
            <p className="text-3xl font-bold">{formatCurrency(revenue)}</p>
          </div>

          {/* Visual Bar */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-4">Cost vs. Profit Split</h3>
            <div className="w-full h-10 rounded-full overflow-hidden flex bg-gray-100">
              {effectiveSellingPrice > 0 && (
                <>
                  <div
                    className="h-full bg-blue-500 transition-all flex items-center justify-center text-xs text-white font-medium"
                    style={{ width: `${Math.max(0, costPercent)}%` }}
                  >
                    {costPercent >= 15 && `Cost ${costPercent.toFixed(0)}%`}
                  </div>
                  <div
                    className={`h-full transition-all flex items-center justify-center text-xs text-white font-medium ${
                      profit >= 0 ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{
                      width: `${Math.max(0, Math.abs(profitPercent))}%`,
                    }}
                  >
                    {Math.abs(profitPercent) >= 15 &&
                      `Profit ${profitPercent.toFixed(0)}%`}
                  </div>
                </>
              )}
            </div>
            <div className="flex justify-between mt-2 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded bg-blue-500" />
                Cost: {formatCurrency(cost)}
              </span>
              <span className="flex items-center gap-1">
                <span
                  className={`inline-block w-3 h-3 rounded ${
                    profit >= 0 ? "bg-green-500" : "bg-red-500"
                  }`}
                />
                Profit: {formatCurrency(profit)}
              </span>
            </div>
          </div>

          {/* Summary Table */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Cost</td>
                  <td className="py-2 text-right">{formatCurrency(cost)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Markup</td>
                  <td className="py-2 text-right">
                    +{formatPercent(effectiveMarkup)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Selling Price</td>
                  <td className="py-2 text-right">
                    {formatCurrency(effectiveSellingPrice)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Profit</td>
                  <td
                    className={`py-2 text-right ${
                      profit >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {formatCurrency(profit)}
                  </td>
                </tr>
                <tr className="font-bold">
                  <td className="py-2">Margin</td>
                  <td className="py-2 text-right">{formatPercent(marginPercent)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Copy / Print */}
      <div className="flex gap-3 no-print mt-6 mb-6 max-w-6xl mx-auto">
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

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Don't Confuse Markup with Margin", text: "A 50% markup means you add half the cost to the price (cost $100 = price $150). A 50% margin means half the price is profit (price $200 = cost $100). They sound similar but produce very different prices." },
            { title: "Account for All Costs", text: "Include shipping, packaging, storage, and transaction fees in your cost basis before applying markup. Missing hidden costs is the most common reason small businesses underprice." },
            { title: "Research Industry Standards", text: "Retail clothing typically uses 100-300% markup, food service 200-400%, and electronics 5-30%. Know your industry's norms before setting prices." },
            { title: "Use Keystone Pricing as a Starting Point", text: "Keystone pricing (100% markup, or 2x cost) is a classic retail baseline. Adjust up for luxury or niche products, down for commoditized or high-volume items." },
            { title: "Adjust Markup by Product Category", text: "Not every product needs the same markup. High-demand staples can carry lower markups while specialty or impulse items can support higher ones." },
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
            { step: "Enter your cost price", desc: "Input what you pay for the product or service, including all direct costs like materials, labor, and shipping." },
            { step: "Set your desired markup percentage", desc: "Enter the markup percentage you want to apply. The tool will calculate the selling price instantly." },
            { step: "Or enter your selling price", desc: "If you already know your target price, enter it and the tool will calculate the markup percentage and profit for you." },
            { step: "Compare markup vs. margin", desc: "Review both the markup percentage and profit margin side by side so you understand your true profitability." },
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
            q: "What is markup and how is it calculated?",
            a: "Markup is the percentage added to the cost of a product to determine its selling price. It is calculated by dividing the profit (selling price minus cost) by the cost, then multiplying by 100. For example, if a product costs $20 and you sell it for $30, the markup is ($30 - $20) / $20 x 100 = 50%."
          },
          {
            q: "What is the difference between markup and profit margin?",
            a: "Markup is based on cost while profit margin is based on selling price. A 50% markup means you added 50% of the cost as profit, while a 50% margin means half of the selling price is profit. For the same transaction, markup will always be a higher number than margin. For example, a $10 cost sold at $15 has a 50% markup but only a 33.3% margin."
          },
          {
            q: "How do I convert markup to margin?",
            a: "To convert markup to margin, use the formula: Margin = Markup / (1 + Markup). For example, a 100% markup converts to 100 / (1 + 1) = 50% margin. Conversely, to convert margin to markup: Markup = Margin / (1 - Margin). A 50% margin equals 50 / (1 - 0.50) = 100% markup."
          },
          {
            q: "What is a typical markup for retail businesses?",
            a: "Retail markups vary widely by industry. Grocery stores typically use 5-25% markup, clothing retailers use 50-100%, jewelry stores can use 100-300%, and restaurants often apply 200-400% markup on food items. The right markup depends on your industry, competition, overhead costs, and desired profit margin."
          },
          {
            q: "How do I determine the right markup for my products?",
            a: "To determine your ideal markup, start by calculating all your costs including product cost, overhead, and desired profit. Research competitor pricing in your market to ensure your prices are competitive. Factor in your operating expenses, target profit margin, and what customers are willing to pay. Many businesses use keystone pricing (100% markup) as a starting point and adjust from there."
          },
          {
            q: "Can I use this calculator for service-based pricing?",
            a: "Yes, this markup calculator works for both products and services. For services, your \"cost\" would include direct labor costs, materials, and a portion of overhead allocated to that service. Enter your total cost per unit of service and your desired markup percentage to calculate the appropriate selling price and profit margin."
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
          Understanding Markup vs. Margin
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Markup and margin are two of the most commonly confused concepts in
          business pricing. While both relate to the difference between cost and
          selling price, they are calculated differently and serve different
          purposes. Understanding the distinction is critical for setting prices
          that ensure profitability.
        </p>
        <h3 className="text-lg font-semibold mb-2">What Is Markup?</h3>
        <p className="text-[var(--muted)] mb-4">
          Markup is the percentage added to the cost of a product to arrive at
          its selling price. It is calculated relative to the cost. For example,
          if a product costs $50 and you sell it for $75, the markup is 50%
          because the $25 profit is 50% of the $50 cost. Markup is the most
          intuitive way to think about pricing because it starts from what you
          paid and adds your desired profit on top.
        </p>
        <h3 className="text-lg font-semibold mb-2">What Is Margin?</h3>
        <p className="text-[var(--muted)] mb-4">
          Margin (also called profit margin or gross margin) is the percentage
          of the selling price that is profit. Using the same example, if you
          sell a $50-cost product for $75, the margin is 33.3% because the $25
          profit is one-third of the $75 selling price. Margin is commonly used
          in financial reporting and is the standard metric investors and
          analysts use to evaluate business performance.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          How to Use This Calculator
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Enter your cost price, then choose whether to calculate by markup
          percentage or by a target selling price. The calculator instantly shows
          you the corresponding selling price or markup, plus the profit amount,
          margin percentage, and a visual breakdown of how cost and profit split
          within your revenue. This tool is perfect for retailers, wholesalers,
          freelancers, and any business owner who needs to set competitive,
          profitable prices quickly.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://quickbooks.intuit.com"
        label="Track markup and margins with QuickBooks"
        description="QuickBooks gives you real-time visibility into product costs, markups, and profit margins."
      />
    </div>
  );
}
