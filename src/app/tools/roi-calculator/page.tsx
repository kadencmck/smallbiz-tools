"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

let counter = 0;
function genId() {
  counter++;
  return "id-" + counter + "-" + Date.now();
}

interface Investment {
  id: string;
  name: string;
  initialInvestment: number;
  finalValue: number;
  timePeriodYears: number;
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n)) return "\u2014";
  return n.toFixed(2) + "%";
}

function calcROI(initial: number, final: number) {
  if (initial === 0) return 0;
  return ((final - initial) / initial) * 100;
}

function calcAnnualizedROI(initial: number, final: number, years: number) {
  if (initial <= 0 || final <= 0 || years <= 0) return 0;
  return (Math.pow(final / initial, 1 / years) - 1) * 100;
}

export default function ROICalculator() {
  const [investments, setInvestments] = useState<Investment[]>([
    { id: "inv-default", name: "Investment 1", initialInvestment: 0, finalValue: 0, timePeriodYears: 1 },
  ]);

  function addInvestment() {
    setInvestments((prev) => [
      ...prev,
      {
        id: genId(),
        name: `Investment ${prev.length + 1}`,
        initialInvestment: 0,
        finalValue: 0,
        timePeriodYears: 1,
      },
    ]);
  }

  function removeInvestment(id: string) {
    if (investments.length <= 1) return;
    setInvestments((prev) => prev.filter((inv) => inv.id !== id));
  }

  function updateInvestment(id: string, field: keyof Investment, value: string | number) {
    setInvestments((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, [field]: value } : inv))
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">ROI Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate return on investment, annualized ROI, and net profit. Compare multiple investments side by side. Free, instant, no signup.
        </p>
      </div>

      <div className="space-y-6">
        {/* Investment inputs */}
        <div className={`grid gap-6 ${investments.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-[1fr,1fr]"}`}>
          {investments.map((inv) => {
            const roi = calcROI(inv.initialInvestment, inv.finalValue);
            const netProfit = inv.finalValue - inv.initialInvestment;
            const annualizedROI = calcAnnualizedROI(inv.initialInvestment, inv.finalValue, inv.timePeriodYears);

            return (
              <div key={inv.id} className="border border-[var(--border)] rounded-lg p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <input
                    type="text"
                    value={inv.name}
                    onChange={(e) => updateInvestment(inv.id, "name", e.target.value)}
                    className="text-lg font-semibold border-none bg-transparent outline-none focus:border-b focus:border-[var(--accent)] w-full"
                  />
                  {investments.length > 1 && (
                    <button
                      onClick={() => removeInvestment(inv.id)}
                      className="text-red-500 hover:text-red-700 text-sm ml-2 shrink-0"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Initial Investment</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--muted)]">$</span>
                    <input
                      type="number"
                      value={inv.initialInvestment || ""}
                      onChange={(e) => updateInvestment(inv.id, "initialInvestment", Number(e.target.value))}
                      placeholder="10000"
                      className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      min={0}
                      step={0.01}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Final Value</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--muted)]">$</span>
                    <input
                      type="number"
                      value={inv.finalValue || ""}
                      onChange={(e) => updateInvestment(inv.id, "finalValue", Number(e.target.value))}
                      placeholder="15000"
                      className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      min={0}
                      step={0.01}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Time Period (years)</label>
                  <input
                    type="number"
                    value={inv.timePeriodYears || ""}
                    onChange={(e) => updateInvestment(inv.id, "timePeriodYears", Number(e.target.value))}
                    placeholder="1"
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0.1}
                    step={0.1}
                  />
                </div>

                {/* Results */}
                <div className="bg-[var(--surface)] rounded-lg p-4 space-y-3 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--muted)]">ROI</span>
                    <span className={`text-2xl font-bold ${roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatPercent(roi)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${roi >= 0 ? "bg-green-500" : "bg-red-400"}`}
                      style={{ width: `${Math.max(0, Math.min(100, Math.abs(roi)))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--muted)]">Annualized ROI</span>
                    <span className={`font-semibold ${annualizedROI >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatPercent(annualizedROI)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--muted)]">Net Profit</span>
                    <span className={`font-semibold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatCurrency(netProfit)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={addInvestment}
          className="px-4 py-2 bg-[var(--accent)] text-white rounded hover:bg-[var(--accent-hover)] transition-colors text-sm"
        >
          + Add Investment to Compare
        </button>

        {/* Comparison table when multiple */}
        {investments.length > 1 && (
          <div className="border border-[var(--border)] rounded-lg p-6 overflow-x-auto">
            <h3 className="font-medium mb-4">Side-by-Side Comparison</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="py-2 text-left text-[var(--muted)]">Investment</th>
                  <th className="py-2 text-right text-[var(--muted)]">Initial</th>
                  <th className="py-2 text-right text-[var(--muted)]">Final</th>
                  <th className="py-2 text-right text-[var(--muted)]">Net Profit</th>
                  <th className="py-2 text-right text-[var(--muted)]">ROI</th>
                  <th className="py-2 text-right text-[var(--muted)]">Annualized</th>
                </tr>
              </thead>
              <tbody>
                {investments.map((inv) => {
                  const roi = calcROI(inv.initialInvestment, inv.finalValue);
                  const net = inv.finalValue - inv.initialInvestment;
                  const ann = calcAnnualizedROI(inv.initialInvestment, inv.finalValue, inv.timePeriodYears);
                  return (
                    <tr key={inv.id} className="border-b border-[var(--border)]">
                      <td className="py-2 font-medium">{inv.name}</td>
                      <td className="py-2 text-right">{formatCurrency(inv.initialInvestment)}</td>
                      <td className="py-2 text-right">{formatCurrency(inv.finalValue)}</td>
                      <td className={`py-2 text-right ${net >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatCurrency(net)}
                      </td>
                      <td className={`py-2 text-right font-semibold ${roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatPercent(roi)}
                      </td>
                      <td className={`py-2 text-right ${ann >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatPercent(ann)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Return on Investment (ROI)
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Return on investment (ROI) is one of the most widely used financial metrics for evaluating the profitability of an investment. Whether you are considering a new marketing campaign, purchasing equipment, investing in stocks, or launching a new product line, ROI gives you a simple percentage that shows how much profit or loss your investment has generated relative to its cost.
        </p>
        <h3 className="text-lg font-semibold mb-2">How ROI Is Calculated</h3>
        <p className="text-[var(--muted)] mb-4">
          The basic ROI formula is straightforward: ROI = (Final Value - Initial Investment) / Initial Investment &times; 100. For example, if you invest $10,000 and your investment grows to $15,000, your ROI is 50%. This simple calculation makes it easy to compare different investment opportunities regardless of their size or type.
        </p>
        <h3 className="text-lg font-semibold mb-2">Annualized ROI</h3>
        <p className="text-[var(--muted)] mb-4">
          While basic ROI is useful, it does not account for the time period of the investment. An investment that returns 50% in one year is very different from one that returns 50% over five years. Annualized ROI normalizes returns to a per-year basis using the formula: ((Final Value / Initial Investment) ^ (1 / years) - 1) &times; 100. This allows for fair comparison between investments held for different durations.
        </p>
        <h3 className="text-lg font-semibold mb-2">Using ROI for Business Decisions</h3>
        <p className="text-[var(--muted)] mb-4">
          Business owners use ROI to prioritize spending and allocate resources effectively. By calculating ROI on past investments, you can identify which strategies deliver the best returns and make data-driven decisions about future expenditures. Comparing multiple investments side by side helps ensure your capital is deployed where it will generate the greatest value for your business.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
