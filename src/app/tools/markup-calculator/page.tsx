"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
    </div>
  );
}
