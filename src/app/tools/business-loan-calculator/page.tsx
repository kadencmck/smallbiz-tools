"use client";

import { useState, useEffect, useMemo } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

interface AmortizationRow {
  month: number;
  date: string;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

function getAmortizationSchedule(
  loanAmount: number,
  annualRate: number,
  totalMonths: number,
  startYear: number,
  startMonth: number
): AmortizationRow[] {
  if (loanAmount <= 0 || totalMonths <= 0) return [];

  const monthlyRate = annualRate / 100 / 12;
  let monthlyPayment: number;

  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / totalMonths;
  } else {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);
  }

  const schedule: AmortizationRow[] = [];
  let balance = loanAmount;

  for (let i = 1; i <= totalMonths; i++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = Math.min(monthlyPayment - interestPayment, balance);
    balance = Math.max(balance - principalPayment, 0);

    const dateMonth = ((startMonth - 1 + i) % 12) + 1;
    const dateYear = startYear + Math.floor((startMonth - 1 + i) / 12);

    schedule.push({
      month: i,
      date: `${dateYear}-${String(dateMonth).padStart(2, "0")}`,
      payment: i === totalMonths ? principalPayment + interestPayment : monthlyPayment,
      principal: principalPayment,
      interest: interestPayment,
      balance,
    });
  }

  return schedule;
}

export default function BusinessLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<string>("");
  const [interestRate, setInterestRate] = useState<string>("");
  const [termValue, setTermValue] = useState<string>("");
  const [termUnit, setTermUnit] = useState<"years" | "months">("years");
  const [startDate, setStartDate] = useState<string>("");
  const [showFullSchedule, setShowFullSchedule] = useState(false);

  // Set start date in useEffect to avoid SSR mismatch
  useEffect(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    setStartDate(`${y}-${m}`);
  }, []);

  const amount = parseFloat(loanAmount) || 0;
  const rate = parseFloat(interestRate) || 0;
  const term = parseFloat(termValue) || 0;
  const totalMonths = termUnit === "years" ? Math.round(term * 12) : Math.round(term);

  const startYear = startDate ? parseInt(startDate.split("-")[0]) : 2026;
  const startMonth = startDate ? parseInt(startDate.split("-")[1]) : 1;

  const schedule = useMemo(
    () =>
      getAmortizationSchedule(amount, rate, totalMonths, startYear, startMonth),
    [amount, rate, totalMonths, startYear, startMonth]
  );

  const monthlyRate = rate / 100 / 12;
  let monthlyPayment = 0;
  if (amount > 0 && totalMonths > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = amount / totalMonths;
    } else {
      monthlyPayment =
        (amount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }
  }

  const totalCost = monthlyPayment * totalMonths;
  const totalInterest = totalCost - amount;

  const principalPercent = totalCost > 0 ? (amount / totalCost) * 100 : 0;
  const interestPercent = totalCost > 0 ? (totalInterest / totalCost) * 100 : 0;

  const displaySchedule = showFullSchedule ? schedule : schedule.slice(0, 12);

  // Yearly summaries
  const yearlySummaries = useMemo(() => {
    const years: Record<string, { principal: number; interest: number; payment: number }> = {};
    for (const row of schedule) {
      const year = row.date.split("-")[0];
      if (!years[year]) {
        years[year] = { principal: 0, interest: 0, payment: 0 };
      }
      years[year].principal += row.principal;
      years[year].interest += row.interest;
      years[year].payment += row.payment;
    }
    return Object.entries(years);
  }, [schedule]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Loan Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate monthly payments, total interest, and view amortization
          schedules for business loans. Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Loan Amount</legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="e.g. 50000"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={1000}
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              Annual Interest Rate
            </legend>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="e.g. 7.5"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                max={100}
                step={0.1}
              />
              <span className="text-[var(--muted)]">%</span>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Loan Term</legend>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={termValue}
                onChange={(e) => setTermValue(e.target.value)}
                placeholder={termUnit === "years" ? "e.g. 5" : "e.g. 60"}
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={1}
                step={1}
              />
              <select
                value={termUnit}
                onChange={(e) =>
                  setTermUnit(e.target.value as "years" | "months")
                }
                className="border border-[var(--border)] rounded px-3 py-2 text-sm"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Start Date</legend>
            <input
              type="month"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <h3 className="font-medium mb-1">Monthly Payment</h3>
            <p className="text-3xl font-bold text-green-600">
              {formatCurrency(monthlyPayment)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--border)] rounded-lg p-4">
              <p className="text-xs text-[var(--muted)]">Total Interest</p>
              <p className="text-xl font-bold text-red-600">
                {formatCurrency(totalInterest)}
              </p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-4">
              <p className="text-xs text-[var(--muted)]">Total Cost</p>
              <p className="text-xl font-bold">
                {formatCurrency(totalCost)}
              </p>
            </div>
          </div>

          {/* Principal vs Interest Visual */}
          {amount > 0 && totalMonths > 0 && (
            <div className="border border-[var(--border)] rounded-lg p-6">
              <h3 className="font-medium mb-3">Principal vs. Interest</h3>
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-blue-500" />
                  <span className="text-sm">
                    Principal: {formatCurrency(amount)} ({principalPercent.toFixed(1)}%)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-red-400" />
                  <span className="text-sm">
                    Interest: {formatCurrency(totalInterest)} ({interestPercent.toFixed(1)}%)
                  </span>
                </div>
              </div>
              <div className="w-full h-8 rounded-full overflow-hidden flex">
                <div
                  className="bg-blue-500 h-full transition-all"
                  style={{ width: `${principalPercent}%` }}
                />
                <div
                  className="bg-red-400 h-full transition-all"
                  style={{ width: `${interestPercent}%` }}
                />
              </div>

              {/* Yearly breakdown bars */}
              {yearlySummaries.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium mb-2 text-[var(--muted)]">
                    Annual Payment Breakdown
                  </h4>
                  <div className="space-y-2">
                    {yearlySummaries.map(([year, data]) => {
                      const pPct = data.payment > 0 ? (data.principal / data.payment) * 100 : 0;
                      return (
                        <div key={year}>
                          <div className="flex justify-between text-xs text-[var(--muted)] mb-0.5">
                            <span>{year}</span>
                            <span>{formatCurrency(data.payment)}</span>
                          </div>
                          <div className="w-full h-3 rounded-full overflow-hidden flex bg-red-400">
                            <div
                              className="bg-blue-500 h-full transition-all"
                              style={{ width: `${pPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Summary */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Loan Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Loan Amount</td>
                  <td className="py-2 text-right">{formatCurrency(amount)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Interest Rate</td>
                  <td className="py-2 text-right">{rate}%</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Loan Term</td>
                  <td className="py-2 text-right">
                    {totalMonths} months{" "}
                    {totalMonths >= 12 && `(${(totalMonths / 12).toFixed(1)} years)`}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Monthly Payment</td>
                  <td className="py-2 text-right font-medium">
                    {formatCurrency(monthlyPayment)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Total Interest</td>
                  <td className="py-2 text-right text-red-600">
                    {formatCurrency(totalInterest)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2 font-bold">Total Cost</td>
                  <td className="py-2 text-right font-bold">
                    {formatCurrency(totalCost)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Amortization Schedule */}
      {schedule.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Amortization Schedule</h2>
          <div className="border border-[var(--border)] rounded-lg overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--surface)] border-b border-[var(--border)]">
                  <th className="py-3 px-4 text-left text-[var(--muted)]">#</th>
                  <th className="py-3 px-4 text-left text-[var(--muted)]">Date</th>
                  <th className="py-3 px-4 text-right text-[var(--muted)]">Payment</th>
                  <th className="py-3 px-4 text-right text-[var(--muted)]">Principal</th>
                  <th className="py-3 px-4 text-right text-[var(--muted)]">Interest</th>
                  <th className="py-3 px-4 text-right text-[var(--muted)]">Balance</th>
                </tr>
              </thead>
              <tbody>
                {displaySchedule.map((row) => (
                  <tr
                    key={row.month}
                    className="border-b border-[var(--border)]"
                  >
                    <td className="py-2 px-4">{row.month}</td>
                    <td className="py-2 px-4">{row.date}</td>
                    <td className="py-2 px-4 text-right">
                      {formatCurrency(row.payment)}
                    </td>
                    <td className="py-2 px-4 text-right text-blue-600">
                      {formatCurrency(row.principal)}
                    </td>
                    <td className="py-2 px-4 text-right text-red-600">
                      {formatCurrency(row.interest)}
                    </td>
                    <td className="py-2 px-4 text-right">
                      {formatCurrency(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {schedule.length > 12 && (
            <button
              onClick={() => setShowFullSchedule(!showFullSchedule)}
              className="mt-3 px-4 py-2 text-sm border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
            >
              {showFullSchedule
                ? "Show First 12 Months Only"
                : `Show All ${schedule.length} Months`}
            </button>
          )}
        </div>
      )}

      <AdPlaceholder size="banner" />

      <AffiliateLink
        href="#"
        label="Compare business loan rates"
        description="See personalized loan offers from top lenders. Check rates without affecting your credit score."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Business Loan Amortization
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A business loan amortization schedule shows exactly how each monthly
          payment is split between principal and interest over the life of the
          loan. In the early months, a larger portion of each payment goes
          toward interest, while the principal portion gradually increases over
          time. Understanding this breakdown is crucial for financial planning
          and helps business owners make informed decisions about borrowing.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          How Monthly Payments Are Calculated
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Monthly loan payments are calculated using a standard amortization
          formula: M = P[r(1+r)^n] / [(1+r)^n - 1], where M is the monthly
          payment, P is the principal loan amount, r is the monthly interest
          rate (annual rate divided by 12), and n is the total number of
          monthly payments. This formula ensures equal payments throughout the
          loan term while gradually shifting the balance from interest to
          principal repayment.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Types of Business Loans
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Small businesses have access to several types of loans. SBA loans,
          backed by the Small Business Administration, typically offer the
          lowest interest rates (5-10%) and longest terms (up to 25 years).
          Traditional bank loans offer competitive rates but require strong
          credit and collateral. Online lenders provide faster approval but
          often charge higher rates (8-30%). Equipment financing uses the
          purchased equipment as collateral and may offer favorable terms.
          Lines of credit provide flexible borrowing up to a set limit, with
          interest charged only on the amount used.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Tips for Reducing Your Loan Cost
        </h3>
        <p className="text-[var(--muted)] mb-4">
          To minimize total interest paid on a business loan, consider making
          extra principal payments when cash flow allows, as even small
          additional payments can significantly reduce total interest. Shop
          around and compare offers from multiple lenders. Improve your credit
          score before applying to qualify for lower rates. Choose the shortest
          term you can comfortably afford, since longer terms mean more total
          interest even with lower monthly payments. Finally, consider
          refinancing if rates drop significantly below your current rate,
          though be sure to account for any prepayment penalties or origination
          fees on the new loan.
        </p>
      </section>
    </div>
  );
}
