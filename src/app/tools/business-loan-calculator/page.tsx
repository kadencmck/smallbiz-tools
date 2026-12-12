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
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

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

  const handleCopy = () => {
    const text = [
      "Business Loan Summary",
      `Loan Amount: ${formatCurrency(amount)}`,
      `Interest Rate: ${rate}%`,
      `Loan Term: ${totalMonths} months${totalMonths >= 12 ? ` (${(totalMonths / 12).toFixed(1)} years)` : ""}`,
      `Monthly Payment: ${formatCurrency(monthlyPayment)}`,
      `Total Interest: ${formatCurrency(totalInterest)}`,
      `Total Cost: ${formatCurrency(totalCost)}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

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

          <div className="flex gap-3 mt-8 no-print">
            <button onClick={handleCopy} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
              {copied ? "Copied!" : "Copy Results"}
            </button>
            <button onClick={handlePrint} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
              Print
            </button>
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

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Compare Total Interest, Not Just Rates", text: "A lower rate with a longer term can cost more in total interest than a higher rate with a shorter term. Always look at the total cost of the loan, not just the monthly payment." },
            { title: "Factor in All Fees", text: "Origination fees, closing costs, and annual fees add to your true borrowing cost. Add these to the loan amount or compare the APR (which includes fees) rather than the stated interest rate." },
            { title: "Match Loan Term to Asset Life", text: "Don't take a 10-year loan for equipment that lasts 5 years. You'll be paying for something that no longer generates revenue. Align repayment with the useful life of what you're financing." },
            { title: "Check Your Debt Service Coverage Ratio", text: "Lenders want to see that your business income is at least 1.25x your total debt payments. Calculate this before applying to gauge your approval odds." },
            { title: "Consider Prepayment Penalties", text: "Some business loans charge penalties for early repayment. If you plan to pay off the loan ahead of schedule, choose a lender that allows penalty-free prepayment." },
            { title: "Shop Multiple Lenders", text: "SBA loans, online lenders, credit unions, and traditional banks all offer different rates and terms. Getting quotes from at least three lenders can save you thousands." },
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
            { step: "Enter the loan amount", desc: "Input the total amount you need to borrow. Include any fees that will be rolled into the loan principal." },
            { step: "Set the interest rate", desc: "Enter the annual interest rate offered by your lender. If you're comparing options, run the calculator once for each rate." },
            { step: "Choose the loan term", desc: "Select the repayment period in years. Shorter terms mean higher monthly payments but less total interest paid." },
            { step: "Review the amortization schedule", desc: "The table shows how each payment splits between principal and interest over time. Early payments are mostly interest; later payments are mostly principal." },
            { step: "Compare scenarios", desc: "Adjust the amount, rate, or term to see how changes affect your monthly payment and total interest. Use this to negotiate better terms with your lender." },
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
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "How is a business loan monthly payment calculated?",
              a: "Monthly payments are calculated using the standard amortization formula: M = P[r(1+r)^n] / [(1+r)^n - 1], where P is the principal, r is the monthly interest rate, and n is the total number of payments. This formula produces fixed monthly payments that gradually shift from mostly interest to mostly principal over the life of the loan. Our calculator handles this math instantly so you can compare different loan scenarios."
            },
            {
              q: "What is a good interest rate for a small business loan?",
              a: "Interest rates for small business loans typically range from 5% to 30% depending on the loan type and your qualifications. SBA loans offer some of the lowest rates at 5-10%, while traditional bank loans range from 6-13%. Online lenders may charge 8-30% for faster approval and looser requirements. Your credit score, business revenue, time in business, and collateral all influence the rate you qualify for."
            },
            {
              q: "What is an amortization schedule?",
              a: "An amortization schedule is a table showing every payment over the life of a loan, broken down into principal and interest portions. In the early months, a larger share of each payment goes toward interest, while the principal portion increases over time. Reviewing your amortization schedule helps you understand exactly how much interest you will pay and when your loan balance reaches specific milestones."
            },
            {
              q: "Should I choose a shorter or longer loan term?",
              a: "Shorter loan terms mean higher monthly payments but significantly less total interest paid over the life of the loan. Longer terms lower your monthly payment, making cash flow easier to manage, but you will pay more in total interest. The best choice depends on your business cash flow and how much you can comfortably afford each month without straining operations."
            },
            {
              q: "Can I pay off a business loan early to save on interest?",
              a: "Yes, making extra principal payments can dramatically reduce total interest costs and shorten your loan term. However, some lenders charge prepayment penalties, especially in the first few years of the loan. Before making extra payments, check your loan agreement for any prepayment fees and calculate whether the interest savings outweigh the penalty costs."
            },
            {
              q: "What types of business loans are available for small businesses?",
              a: "Small businesses can access several loan types including SBA loans (government-backed, low rates, long terms), traditional bank term loans, business lines of credit (flexible borrowing up to a limit), equipment financing (using equipment as collateral), invoice factoring (advancing money against unpaid invoices), and merchant cash advances. Each has different qualification requirements, rates, and repayment structures suited to different business needs."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 shrink-0 text-[var(--muted)]">{openFaq === i ? "\u2212" : "+"}</span>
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
