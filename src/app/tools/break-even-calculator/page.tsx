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

function formatNumber(n: number) {
  if (!isFinite(n)) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n)) return "0.00%";
  return n.toFixed(2) + "%";
}

export default function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState<number>(0);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState<number>(0);
  const [sellingPricePerUnit, setSellingPricePerUnit] = useState<number>(0);

  const contributionMargin = sellingPricePerUnit - variableCostPerUnit;
  const contributionMarginPercent =
    sellingPricePerUnit > 0 ? (contributionMargin / sellingPricePerUnit) * 100 : 0;

  const breakEvenUnits =
    contributionMargin > 0 ? Math.ceil(fixedCosts / contributionMargin) : 0;
  const breakEvenRevenue = breakEvenUnits * sellingPricePerUnit;

  const isValid = contributionMargin > 0 && fixedCosts > 0;

  // Generate data points for chart visualization
  const maxUnits = isValid ? Math.ceil(breakEvenUnits * 2) : 100;
  const chartPoints = 5;
  const step = Math.max(1, Math.floor(maxUnits / chartPoints));

  const dataPoints = [];
  for (let i = 0; i <= chartPoints; i++) {
    const units = i * step;
    const totalRevenue = units * sellingPricePerUnit;
    const totalCost = fixedCosts + units * variableCostPerUnit;
    dataPoints.push({ units, totalRevenue, totalCost });
  }

  const maxValue = isValid
    ? Math.max(
        ...dataPoints.map((d) => Math.max(d.totalRevenue, d.totalCost))
      )
    : 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Break-Even Calculator</h1>
        <p className="text-[var(--muted)]">
          Find out how many units you need to sell to cover your costs. Enter
          your fixed costs, variable cost per unit, and selling price to see
          your break-even point instantly.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Fixed Costs</legend>
            <div>
              <label className="text-xs text-[var(--muted)]">
                Total fixed costs (rent, salaries, insurance, etc.)
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={fixedCosts || ""}
                  onChange={(e) => setFixedCosts(Number(e.target.value))}
                  placeholder="0.00"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Variable Cost per Unit</legend>
            <div>
              <label className="text-xs text-[var(--muted)]">
                Cost to produce or acquire each unit (materials, labor, shipping, etc.)
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={variableCostPerUnit || ""}
                  onChange={(e) => setVariableCostPerUnit(Number(e.target.value))}
                  placeholder="0.00"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Selling Price per Unit</legend>
            <div>
              <label className="text-xs text-[var(--muted)]">
                The price you charge customers for each unit
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={sellingPricePerUnit || ""}
                  onChange={(e) => setSellingPricePerUnit(Number(e.target.value))}
                  placeholder="0.00"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
          </fieldset>

          {/* Formulas */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Formulas</legend>
            <div className="space-y-3 text-sm text-[var(--muted)]">
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">
                  Break-Even Units
                </p>
                <p className="font-mono text-xs">
                  Units = Fixed Costs / (Selling Price - Variable Cost)
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">
                  Contribution Margin
                </p>
                <p className="font-mono text-xs">
                  CM = Selling Price per Unit - Variable Cost per Unit
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded p-3">
                <p className="font-medium text-[var(--foreground)] mb-1">
                  Break-Even Revenue
                </p>
                <p className="font-mono text-xs">
                  Revenue = Break-Even Units &times; Selling Price per Unit
                </p>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Warning if invalid */}
          {sellingPricePerUnit > 0 && contributionMargin <= 0 && (
            <div className="border border-red-300 bg-red-50 rounded-lg p-4 text-sm text-red-700">
              Your selling price must be greater than your variable cost per
              unit to reach a break-even point.
            </div>
          )}

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Break-Even Units
              </p>
              <p className="text-3xl font-bold">
                {isValid ? formatNumber(breakEvenUnits) : "--"}
              </p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                Break-Even Revenue
              </p>
              <p className="text-3xl font-bold">
                {isValid ? formatCurrency(breakEvenRevenue) : "--"}
              </p>
            </div>
          </div>

          {/* Contribution Margin */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Contribution Margin</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[var(--muted)]">Per Unit</p>
                <p
                  className={`text-xl font-bold ${
                    contributionMargin > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {formatCurrency(contributionMargin)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--muted)]">As % of Price</p>
                <p
                  className={`text-xl font-bold ${
                    contributionMarginPercent > 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {formatPercent(contributionMarginPercent)}
                </p>
              </div>
            </div>
            {sellingPricePerUnit > 0 && (
              <div className="mt-3">
                <div className="w-full h-4 rounded-full overflow-hidden flex bg-gray-100">
                  <div
                    className="h-full bg-blue-500 transition-all"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(
                          100,
                          (variableCostPerUnit / sellingPricePerUnit) * 100
                        )
                      )}%`,
                    }}
                  />
                  <div
                    className={`h-full transition-all ${
                      contributionMargin > 0 ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, contributionMarginPercent)
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 rounded bg-blue-500" />
                    Variable Cost
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block w-2 h-2 rounded bg-green-500" />
                    Contribution
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Break-Even Visualization */}
          {isValid && (
            <div className="border border-[var(--border)] rounded-lg p-6">
              <h3 className="font-medium mb-4">Break-Even Chart</h3>
              <div className="relative h-48">
                {/* Y axis labels */}
                <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-[var(--muted)] w-16">
                  <span>{formatCurrency(maxValue)}</span>
                  <span>{formatCurrency(maxValue / 2)}</span>
                  <span>$0</span>
                </div>
                {/* Chart area */}
                <div className="ml-16 h-full relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 bottom-6 flex flex-col justify-between">
                    <div className="border-b border-dashed border-gray-200" />
                    <div className="border-b border-dashed border-gray-200" />
                    <div className="border-b border-gray-300" />
                  </div>
                  {/* Revenue line */}
                  <svg
                    className="absolute inset-0 bottom-6 w-full h-[calc(100%-24px)]"
                    preserveAspectRatio="none"
                    viewBox={`0 0 ${chartPoints} 100`}
                  >
                    <polyline
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="0.8"
                      points={dataPoints
                        .map(
                          (d, i) =>
                            `${i},${100 - (d.totalRevenue / maxValue) * 100}`
                        )
                        .join(" ")}
                    />
                    <polyline
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="0.8"
                      points={dataPoints
                        .map(
                          (d, i) =>
                            `${i},${100 - (d.totalCost / maxValue) * 100}`
                        )
                        .join(" ")}
                    />
                    {/* Break-even point marker */}
                    {(() => {
                      const beX =
                        (breakEvenUnits / maxUnits) * chartPoints;
                      const beY =
                        100 - (breakEvenRevenue / maxValue) * 100;
                      return (
                        <circle
                          cx={beX}
                          cy={beY}
                          r="1.5"
                          fill="var(--accent)"
                          stroke="white"
                          strokeWidth="0.5"
                        />
                      );
                    })()}
                  </svg>
                  {/* X axis labels */}
                  <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-[var(--muted)]">
                    {dataPoints.map((d, i) => (
                      <span key={i}>{formatNumber(d.units)}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-center gap-6 mt-3 text-xs text-[var(--muted)]">
                <span className="flex items-center gap-1">
                  <span className="inline-block w-4 h-0.5 bg-green-500" />
                  Revenue
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-4 h-0.5 bg-red-500" />
                  Total Cost
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-3 h-3 rounded-full bg-[var(--accent)]" />
                  Break-Even
                </span>
              </div>
            </div>
          )}

          {/* Summary Table */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Fixed Costs</td>
                  <td className="py-2 text-right">{formatCurrency(fixedCosts)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Variable Cost / Unit</td>
                  <td className="py-2 text-right">
                    {formatCurrency(variableCostPerUnit)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Selling Price / Unit</td>
                  <td className="py-2 text-right">
                    {formatCurrency(sellingPricePerUnit)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Contribution Margin / Unit</td>
                  <td className="py-2 text-right">
                    {formatCurrency(contributionMargin)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)] font-bold">
                  <td className="py-2">Break-Even Units</td>
                  <td className="py-2 text-right">
                    {isValid ? formatNumber(breakEvenUnits) : "--"}
                  </td>
                </tr>
                <tr className="font-bold">
                  <td className="py-2">Break-Even Revenue</td>
                  <td className="py-2 text-right">
                    {isValid ? formatCurrency(breakEvenRevenue) : "--"}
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
          What Is a Break-Even Analysis?
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A break-even analysis tells you exactly how many units of a product or
          service you need to sell to cover all of your costs. At the break-even
          point, your total revenue equals your total costs, meaning you are
          neither making a profit nor incurring a loss. This is one of the most
          fundamental calculations for any business, whether you are launching a
          new product, evaluating pricing strategies, or preparing a business
          plan for investors.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Fixed Costs vs. Variable Costs
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Fixed costs remain the same regardless of how many units you produce
          or sell. These include rent, insurance, salaries, and equipment leases.
          Variable costs change with each unit produced and include raw
          materials, direct labor, packaging, and shipping. Understanding the
          distinction is essential because it determines your contribution margin
          and ultimately your break-even point. The higher your fixed costs, the
          more units you need to sell to break even.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Understanding Contribution Margin
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The contribution margin is the amount each unit sale contributes toward
          covering fixed costs and generating profit. It is calculated by
          subtracting the variable cost per unit from the selling price per unit.
          A higher contribution margin means you reach your break-even point
          faster. If your contribution margin is negative, meaning your variable
          cost exceeds your selling price, you will never break even and need to
          either raise prices or reduce variable costs.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          How to Use Break-Even Analysis in Business
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Use break-even analysis when launching a new product to determine the
          minimum sales volume needed. It helps you evaluate whether a business
          idea is financially viable, set realistic sales targets, and make
          informed decisions about pricing. Investors and lenders often ask for
          break-even analysis as part of a business plan because it demonstrates
          that you understand your cost structure and revenue requirements.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
