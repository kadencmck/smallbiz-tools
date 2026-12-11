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
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [fixedCosts, setFixedCosts] = useState<number>(0);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState<number>(0);
  const [sellingPricePerUnit, setSellingPricePerUnit] = useState<number>(0);
  const [copied, setCopied] = useState(false);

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

  function handleCopy() {
    let text = "BREAK-EVEN ANALYSIS\n\n";
    text += `Fixed Costs: ${formatCurrency(fixedCosts)}\n`;
    text += `Variable Cost / Unit: ${formatCurrency(variableCostPerUnit)}\n`;
    text += `Selling Price / Unit: ${formatCurrency(sellingPricePerUnit)}\n`;
    text += `Contribution Margin / Unit: ${formatCurrency(contributionMargin)}\n`;
    text += `Contribution Margin %: ${formatPercent(contributionMarginPercent)}\n\n`;
    text += `Break-Even Units: ${isValid ? formatNumber(breakEvenUnits) : "N/A"}\n`;
    text += `Break-Even Revenue: ${isValid ? formatCurrency(breakEvenRevenue) : "N/A"}\n`;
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

          {/* Copy & Print */}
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
            { title: "Include All Fixed Costs", text: "Don't forget rent, insurance, loan payments, salaries, and software subscriptions. Underestimating fixed costs pushes your real break-even point further out." },
            { title: "Use Weighted Average Pricing", text: "If you sell multiple products, calculate a weighted average selling price and variable cost based on your expected sales mix for a more accurate result." },
            { title: "Recalculate Quarterly", text: "Costs change over time. Review your break-even analysis at least every quarter so you catch rising supplier costs or rent increases before they hurt margins." },
            { title: "Build in a Safety Margin", text: "Aim to exceed your break-even point by at least 20-30%. This buffer protects you from unexpected expenses or slow sales months." },
            { title: "Watch Your Contribution Margin", text: "A higher contribution margin means you break even faster. Focus on reducing variable costs or increasing prices to widen this margin." },
            { title: "Use It for Pricing Decisions", text: "Before launching a new product, run a break-even analysis at different price points to find the sweet spot between volume and profitability." },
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
            { step: "Enter your fixed costs", desc: "Add up all monthly or annual costs that stay the same regardless of sales volume: rent, salaries, insurance, loan payments, and subscriptions." },
            { step: "Enter your variable cost per unit", desc: "Calculate how much it costs to produce or acquire one unit of your product, including materials, packaging, shipping, and transaction fees." },
            { step: "Enter your selling price per unit", desc: "Use your actual or planned retail price. If you have multiple products, use a weighted average based on expected sales mix." },
            { step: "Review your break-even point", desc: "The calculator shows how many units you need to sell and the revenue required to cover all costs. The chart visualizes where revenue crosses total costs." },
            { step: "Test different scenarios", desc: "Adjust your inputs to see how price changes, cost reductions, or increased fixed costs affect your break-even point. Use this to make pricing and budgeting decisions." },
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
            q: "What is a break-even point?",
            a: "The break-even point is the number of units you must sell for your total revenue to equal your total costs, meaning you have zero profit and zero loss. It is calculated by dividing your fixed costs by the contribution margin per unit (selling price minus variable cost per unit). Knowing your break-even point helps you set realistic sales targets and evaluate whether a business idea is financially viable."
          },
          {
            q: "What are fixed costs vs. variable costs?",
            a: "Fixed costs remain the same regardless of how many units you sell, such as rent, insurance, salaries, and equipment leases. Variable costs change with each unit produced or sold, including raw materials, packaging, shipping, and direct labor. Understanding the distinction is critical for break-even analysis because only the contribution margin (revenue minus variable costs) goes toward covering fixed costs."
          },
          {
            q: "How do I lower my break-even point?",
            a: "You can lower your break-even point by reducing fixed costs (negotiating lower rent, cutting unnecessary subscriptions), reducing variable costs per unit (finding cheaper suppliers, improving production efficiency), or increasing your selling price. Each of these strategies increases your contribution margin or reduces the total costs that need to be covered before you become profitable."
          },
          {
            q: "What is contribution margin and why does it matter?",
            a: "Contribution margin is the amount each unit sale contributes toward covering your fixed costs and generating profit. It is calculated as selling price per unit minus variable cost per unit. A higher contribution margin means you need to sell fewer units to break even. If your contribution margin is negative, you lose money on every sale and can never break even without changing your pricing or cost structure."
          },
          {
            q: "Can I use break-even analysis for a service business?",
            a: "Yes, break-even analysis works for service businesses too. Your fixed costs would include office rent, software subscriptions, and salaried employees. Your variable cost per unit would be the direct cost of delivering one unit of service, such as hourly contractor pay or materials. The selling price is what you charge per service unit. The calculator will show you how many jobs, hours, or clients you need to cover your costs."
          },
          {
            q: "How is break-even analysis used in a business plan?",
            a: "Investors and lenders frequently request break-even analysis because it demonstrates that you understand your cost structure and revenue requirements. In a business plan, the break-even point shows the minimum sales volume needed for viability, helps justify your pricing strategy, and provides a benchmark for financial projections. It is one of the most fundamental financial metrics for any startup or new product launch."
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

      <AffiliateLink
        href="https://quickbooks.intuit.com"
        label="Track your real break-even with QuickBooks"
        description="QuickBooks automatically tracks revenue, expenses, and profitability so you always know where you stand."
      />
    </div>
  );
}
