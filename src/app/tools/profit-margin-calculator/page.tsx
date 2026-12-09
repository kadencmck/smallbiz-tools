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
        </div>
      </div>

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
