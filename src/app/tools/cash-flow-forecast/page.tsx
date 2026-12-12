"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatCurrency(n: number) {
  if (!isFinite(n)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

interface MonthData {
  extraIncome: number;
  extraExpense: number;
}

export default function CashFlowForecast() {
  const [startingBalance, setStartingBalance] = useState<number>(10000);
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(5000);
  const [monthlyExpenses, setMonthlyExpenses] = useState<number>(4000);
  const [monthData, setMonthData] = useState<MonthData[]>(
    Array.from({ length: 12 }, () => ({ extraIncome: 0, extraExpense: 0 }))
  );
  const [expandedMonth, setExpandedMonth] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const updateMonth = (index: number, field: keyof MonthData, value: number) => {
    setMonthData((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  // Calculate forecast
  const forecast: { beginBalance: number; totalIncome: number; totalExpenses: number; netCashFlow: number; endBalance: number }[] = [];
  let runningBalance = startingBalance;
  for (let i = 0; i < 12; i++) {
    const beginBalance = runningBalance;
    const totalIncome = monthlyRevenue + monthData[i].extraIncome;
    const totalExpenses = monthlyExpenses + monthData[i].extraExpense;
    const netCashFlow = totalIncome - totalExpenses;
    const endBalance = beginBalance + netCashFlow;
    forecast.push({ beginBalance, totalIncome, totalExpenses, netCashFlow, endBalance });
    runningBalance = endBalance;
  }

  // Cash runway calculation
  const avgMonthlyBurn = monthlyExpenses - monthlyRevenue;
  let cashRunway: number | null = null;
  if (avgMonthlyBurn > 0 && startingBalance > 0) {
    cashRunway = Math.floor(startingBalance / avgMonthlyBurn);
  }

  // Find first negative month
  const firstNegativeMonth = forecast.findIndex((m) => m.endBalance < 0);

  // Chart: max absolute value for scaling
  const allEndBalances = forecast.map((m) => m.endBalance);
  const maxAbsBalance = Math.max(
    Math.abs(Math.max(...allEndBalances)),
    Math.abs(Math.min(...allEndBalances)),
    1
  );

  // Summary stats
  const totalIncome12 = forecast.reduce((s, m) => s + m.totalIncome, 0);
  const totalExpenses12 = forecast.reduce((s, m) => s + m.totalExpenses, 0);
  const netProfit12 = totalIncome12 - totalExpenses12;
  const positiveMonths = forecast.filter((m) => m.netCashFlow >= 0).length;

  const handleCopy = () => {
    const lines = [
      "Cash Flow Forecast",
      "==================",
      `Starting Balance: ${formatCurrency(startingBalance)}`,
      `Monthly Revenue: ${formatCurrency(monthlyRevenue)}`,
      `Monthly Expenses: ${formatCurrency(monthlyExpenses)}`,
      `12-Month Net Cash Flow: ${formatCurrency(netProfit12)}`,
      `Ending Balance: ${formatCurrency(forecast[11].endBalance)}`,
      `Cash Runway: ${cashRunway !== null ? `${cashRunway} month${cashRunway !== 1 ? "s" : ""}` : avgMonthlyBurn <= 0 ? "Sustainable" : "N/A"}`,
      "",
      "Month | Begin | Income | Expenses | Net | End",
      "------|-------|--------|----------|-----|----",
    ];
    forecast.forEach((m, i) => {
      lines.push(
        `${MONTH_NAMES[i]}   | ${formatCurrency(m.beginBalance)} | ${formatCurrency(m.totalIncome)} | ${formatCurrency(m.totalExpenses)} | ${formatCurrency(m.netCashFlow)} | ${formatCurrency(m.endBalance)}`
      );
    });
    const text = lines.join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Cash Flow Forecast Tool</h1>
        <p className="text-[var(--muted)]">
          Project your cash flow for the next 12 months. Enter your baseline numbers and
          add one-time items per month to see exactly when cash runs low.
        </p>
      </div>

      {/* Inputs */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="border border-[var(--border)] rounded-lg p-4">
          <label className="block text-xs text-[var(--muted)] mb-1">Starting Cash Balance</label>
          <div className="flex items-center gap-1">
            <span className="text-[var(--muted)]">$</span>
            <input
              type="number"
              value={startingBalance}
              onChange={(e) => setStartingBalance(Number(e.target.value) || 0)}
              className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
            />
          </div>
        </div>
        <div className="border border-[var(--border)] rounded-lg p-4">
          <label className="block text-xs text-[var(--muted)] mb-1">Monthly Recurring Revenue</label>
          <div className="flex items-center gap-1">
            <span className="text-[var(--muted)]">$</span>
            <input
              type="number"
              value={monthlyRevenue}
              onChange={(e) => setMonthlyRevenue(Number(e.target.value) || 0)}
              className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
            />
          </div>
        </div>
        <div className="border border-[var(--border)] rounded-lg p-4">
          <label className="block text-xs text-[var(--muted)] mb-1">Monthly Recurring Expenses</label>
          <div className="flex items-center gap-1">
            <span className="text-[var(--muted)]">$</span>
            <input
              type="number"
              value={monthlyExpenses}
              onChange={(e) => setMonthlyExpenses(Number(e.target.value) || 0)}
              className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-4 gap-4 mb-8">
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
          <p className="text-xs text-[var(--muted)] mb-1">12-Month Net Cash Flow</p>
          <p className={`text-xl font-bold ${netProfit12 >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(netProfit12)}
          </p>
        </div>
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
          <p className="text-xs text-[var(--muted)] mb-1">Ending Balance (Month 12)</p>
          <p className={`text-xl font-bold ${forecast[11].endBalance >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(forecast[11].endBalance)}
          </p>
        </div>
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
          <p className="text-xs text-[var(--muted)] mb-1">Positive Cash Flow Months</p>
          <p className="text-xl font-bold">{positiveMonths} / 12</p>
        </div>
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
          <p className="text-xs text-[var(--muted)] mb-1">Cash Runway</p>
          <p className={`text-xl font-bold ${cashRunway !== null && cashRunway < 6 ? "text-red-600" : ""}`}>
            {cashRunway !== null
              ? `${cashRunway} month${cashRunway !== 1 ? "s" : ""}`
              : avgMonthlyBurn <= 0
              ? "Sustainable"
              : "N/A"}
          </p>
        </div>
      </div>

      {firstNegativeMonth !== -1 && (
        <div className="border border-red-300 bg-red-50 rounded-lg p-4 mb-8 text-red-800 text-sm">
          Warning: Your cash balance goes negative in Month {firstNegativeMonth + 1} ({MONTH_NAMES[firstNegativeMonth]}). Consider reducing expenses or increasing revenue before then.
        </div>
      )}

      {/* Visual Bar Chart */}
      <div className="border border-[var(--border)] rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Cash Balance by Month</h2>
        <div className="flex items-end gap-2 h-48">
          {forecast.map((m, i) => {
            const isPositive = m.endBalance >= 0;
            const heightPercent = Math.min(Math.abs(m.endBalance) / maxAbsBalance * 100, 100);
            return (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full relative">
                {isPositive ? (
                  <div className="w-full flex flex-col items-center justify-end flex-1">
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: `${heightPercent}%`,
                        backgroundColor: m.endBalance >= startingBalance ? "#22c55e" : "#86efac",
                        minHeight: heightPercent > 0 ? "2px" : "0",
                      }}
                    />
                  </div>
                ) : (
                  <div className="w-full flex flex-col items-center justify-start flex-1">
                    <div
                      className="w-full rounded-b"
                      style={{
                        height: `${heightPercent}%`,
                        backgroundColor: "#ef4444",
                        minHeight: "2px",
                      }}
                    />
                  </div>
                )}
                <span className="text-[10px] text-[var(--muted)] mt-1">{MONTH_NAMES[i]}</span>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between text-xs text-[var(--muted)] mt-2">
          <span>Green = positive balance</span>
          <span>Red = negative balance</span>
        </div>
      </div>

      {/* Monthly Table */}
      <div className="border border-[var(--border)] rounded-lg overflow-x-auto mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--surface)] border-b border-[var(--border)]">
              <th className="text-left px-4 py-3 font-medium">Month</th>
              <th className="text-right px-4 py-3 font-medium">Begin Balance</th>
              <th className="text-right px-4 py-3 font-medium">Income</th>
              <th className="text-right px-4 py-3 font-medium">Expenses</th>
              <th className="text-right px-4 py-3 font-medium">Net Cash Flow</th>
              <th className="text-right px-4 py-3 font-medium">End Balance</th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {forecast.map((m, i) => (
              <>
                <tr
                  key={`row-${i}`}
                  className={`border-b border-[var(--border)] cursor-pointer hover:bg-[var(--surface)] ${
                    m.endBalance < 0 ? "bg-red-50/50" : ""
                  }`}
                  onClick={() => setExpandedMonth(expandedMonth === i ? null : i)}
                >
                  <td className="px-4 py-3 font-medium">{MONTH_NAMES[i]}</td>
                  <td className="text-right px-4 py-3">{formatCurrency(m.beginBalance)}</td>
                  <td className="text-right px-4 py-3 text-green-600">{formatCurrency(m.totalIncome)}</td>
                  <td className="text-right px-4 py-3 text-red-600">{formatCurrency(m.totalExpenses)}</td>
                  <td className={`text-right px-4 py-3 font-medium ${m.netCashFlow >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {formatCurrency(m.netCashFlow)}
                  </td>
                  <td className={`text-right px-4 py-3 font-bold ${m.endBalance >= 0 ? "" : "text-red-600"}`}>
                    {formatCurrency(m.endBalance)}
                  </td>
                  <td className="px-4 py-3 text-[var(--muted)]">
                    {expandedMonth === i ? "\u25B2" : "\u25BC"}
                  </td>
                </tr>
                {expandedMonth === i && (
                  <tr key={`detail-${i}`} className="bg-[var(--surface)]">
                    <td colSpan={7} className="px-4 py-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-[var(--muted)] mb-1">
                            One-Time Additional Income
                          </label>
                          <div className="flex items-center gap-1">
                            <span className="text-[var(--muted)]">$</span>
                            <input
                              type="number"
                              value={monthData[i].extraIncome}
                              onChange={(e) =>
                                updateMonth(i, "extraIncome", Number(e.target.value) || 0)
                              }
                              onClick={(e) => e.stopPropagation()}
                              className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--background)] text-[var(--foreground)]"
                              placeholder="e.g., 2000 for a one-time project"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-[var(--muted)] mb-1">
                            One-Time Additional Expense
                          </label>
                          <div className="flex items-center gap-1">
                            <span className="text-[var(--muted)]">$</span>
                            <input
                              type="number"
                              value={monthData[i].extraExpense}
                              onChange={(e) =>
                                updateMonth(i, "extraExpense", Number(e.target.value) || 0)
                              }
                              onClick={(e) => e.stopPropagation()}
                              className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--background)] text-[var(--foreground)]"
                              placeholder="e.g., 5000 for equipment"
                            />
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-[var(--surface)] font-bold">
              <td className="px-4 py-3">Total</td>
              <td className="text-right px-4 py-3"></td>
              <td className="text-right px-4 py-3 text-green-600">{formatCurrency(totalIncome12)}</td>
              <td className="text-right px-4 py-3 text-red-600">{formatCurrency(totalExpenses12)}</td>
              <td className={`text-right px-4 py-3 ${netProfit12 >= 0 ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(netProfit12)}
              </td>
              <td className={`text-right px-4 py-3 ${forecast[11].endBalance >= 0 ? "" : "text-red-600"}`}>
                {formatCurrency(forecast[11].endBalance)}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex gap-3 mb-8 no-print">
        <button onClick={handleCopy} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
          {copied ? "Copied!" : "Copy Forecast"}
        </button>
        <button onClick={handlePrint} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
          Print
        </button>
      </div>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.quickbooks.com"
        label="Automate Your Cash Flow Tracking with QuickBooks"
        description="QuickBooks automatically tracks income and expenses, generates cash flow statements, and forecasts future cash positions. Used by millions of small businesses."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-12 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          Cash Flow Management for Small Businesses
        </h2>
        <p>
          Cash flow is the lifeblood of every small business. Even profitable companies can
          fail if they run out of cash at the wrong time. A cash flow forecast helps you
          anticipate shortfalls before they happen, giving you time to secure financing,
          negotiate payment terms, or adjust spending. This tool projects your cash position
          for 12 months based on your recurring revenue and expenses, plus any one-time items.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Understanding Cash Runway
        </h3>
        <p>
          Cash runway tells you how many months your business can survive at its current burn
          rate before running out of money. If your monthly expenses exceed your monthly
          revenue, the difference is your burn rate. Dividing your current cash balance by
          your monthly burn gives you your runway. Most financial advisors recommend maintaining
          at least 3-6 months of runway as a safety buffer. If your runway is shorter than that,
          it is time to either reduce expenses or increase revenue.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Common Cash Flow Mistakes
        </h3>
        <p>
          One of the biggest mistakes small business owners make is confusing profit with cash
          flow. You can be profitable on paper but cash-poor if your customers pay late while
          your bills are due now. Other common pitfalls include failing to account for seasonal
          fluctuations, underestimating tax obligations, over-investing in inventory, and not
          building a cash reserve for emergencies. Regular cash flow forecasting helps you
          avoid these traps by giving you a clear picture of your financial future.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Tips for Improving Cash Flow
        </h3>
        <p>
          Invoice promptly and follow up on late payments. Negotiate longer payment terms with
          suppliers. Offer early payment discounts to customers. Keep a lean inventory and use
          just-in-time ordering when possible. Consider a business line of credit as a safety
          net before you need it. Review subscriptions and recurring costs quarterly to
          eliminate waste. Most importantly, review your cash flow forecast monthly and update
          it as conditions change.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Be Conservative With Revenue Estimates", text: "It's better to be pleasantly surprised than caught short. Use your worst-case revenue scenario for planning and treat anything above that as a bonus." },
            { title: "Account for Payment Delays", text: "If you invoice clients, your cash arrives 30-60 days after the work. Enter revenue in the month you expect to receive payment, not when you send the invoice." },
            { title: "Flag Seasonal Swings", text: "Use the monthly adjustments to model slow seasons. Retail businesses might see 40% of revenue in Q4, while B2B services often dip in December and August." },
            { title: "Maintain a 3-Month Cash Reserve", text: "Your forecast should show at least 3 months of expenses in reserve at all times. If the ending balance dips below that, it's time to cut costs or secure a credit line." },
            { title: "Update Monthly With Actuals", text: "Replace projected numbers with real figures as each month closes. This keeps your remaining forecast accurate and helps you spot trends early." },
            { title: "Include Tax Payments", text: "Quarterly estimated taxes are a major cash outflow that many small businesses forget. Add them as extra expenses in the months they're due (April, June, September, January)." },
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
            { step: "Enter your starting balance", desc: "Input how much cash your business has in the bank right now. This is your starting point for the 12-month projection." },
            { step: "Set your baseline monthly revenue and expenses", desc: "Enter your typical monthly income and recurring expenses. These numbers repeat across all 12 months as your baseline." },
            { step: "Add monthly adjustments", desc: "Click on any month to add extra income (seasonal bumps, one-time payments) or extra expenses (tax payments, equipment purchases, annual renewals)." },
            { step: "Review the forecast table", desc: "Watch how your ending balance changes month to month. Red numbers indicate months where you'll be cash-negative and need to plan ahead." },
            { step: "Adjust and plan", desc: "Experiment with different scenarios. What if revenue drops 20%? What if you delay a large purchase by two months? Use the forecast to make confident decisions." },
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
        <div className="space-y-3">
          {[
            {
              q: "What is a cash flow forecast and why is it important?",
              a: "A cash flow forecast is a projection of your business's expected cash inflows and outflows over a future period, typically 12 months. It is important because it helps you anticipate when your business might run short on cash, giving you time to arrange financing, adjust spending, or accelerate collections. Even profitable businesses can fail if they run out of cash at the wrong time."
            },
            {
              q: "What is the difference between cash flow and profit?",
              a: "Profit is the difference between revenue earned and expenses incurred over a period, calculated on an accrual basis. Cash flow tracks the actual movement of money in and out of your bank account. You can be profitable on paper but cash-poor if customers pay late while your bills are due now. Cash flow focuses on timing, which is why it is critical for day-to-day business survival."
            },
            {
              q: "What is cash runway and how do I calculate it?",
              a: "Cash runway is the number of months your business can continue operating before running out of cash at its current burn rate. Calculate it by dividing your current cash balance by your monthly net cash burn (expenses minus revenue). For example, if you have $30,000 in the bank and burn $5,000 more than you earn each month, your runway is six months. Most advisors recommend maintaining at least three to six months of runway."
            },
            {
              q: "How do I improve my business cash flow?",
              a: "Start by invoicing promptly and following up on overdue payments. Negotiate longer payment terms with suppliers while shortening terms for your customers. Offer early payment discounts to incentivize faster customer payments. Reduce unnecessary subscriptions and recurring costs. Build a cash reserve during strong months to cover lean periods. Consider a business line of credit as a safety net before you actually need it."
            },
            {
              q: "How often should I update my cash flow forecast?",
              a: "Review and update your cash flow forecast at least monthly, and more frequently during periods of rapid growth or financial stress. Update it whenever you sign a large contract, lose a major client, or plan a significant purchase. The forecast is only useful if it reflects your current situation. Many successful business owners review their cash position weekly and update the forecast as conditions change."
            },
            {
              q: "What are common cash flow mistakes small businesses make?",
              a: "The most common mistakes include failing to separate profit from cash flow, not accounting for seasonal revenue fluctuations, underestimating tax obligations and setting aside too little for quarterly payments, over-investing in inventory, extending overly generous payment terms to customers, and not maintaining a cash reserve for emergencies. Regular forecasting helps you avoid all of these traps."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
