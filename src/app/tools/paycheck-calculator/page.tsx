"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n) || n === 0) return "0.00%";
  return n.toFixed(2) + "%";
}

// 2024 Federal tax brackets (single)
const singleBrackets = [
  { min: 0, max: 11600, rate: 0.10 },
  { min: 11600, max: 47150, rate: 0.12 },
  { min: 47150, max: 100525, rate: 0.22 },
  { min: 100525, max: 191950, rate: 0.24 },
  { min: 191950, max: 243725, rate: 0.32 },
  { min: 243725, max: 609350, rate: 0.35 },
  { min: 609350, max: Infinity, rate: 0.37 },
];

// 2024 Federal tax brackets (married filing jointly)
const marriedBrackets = [
  { min: 0, max: 23200, rate: 0.10 },
  { min: 23200, max: 94300, rate: 0.12 },
  { min: 94300, max: 201050, rate: 0.22 },
  { min: 201050, max: 383900, rate: 0.24 },
  { min: 383900, max: 487450, rate: 0.32 },
  { min: 487450, max: 731200, rate: 0.35 },
  { min: 731200, max: Infinity, rate: 0.37 },
];

function calcFederalTax(annualIncome: number, filingStatus: string, allowances: number): number {
  const standardDeduction = filingStatus === "married" ? 29200 : 14600;
  const allowanceDeduction = allowances * 4300;
  const taxableIncome = Math.max(0, annualIncome - standardDeduction - allowanceDeduction);

  const brackets = filingStatus === "married" ? marriedBrackets : singleBrackets;
  let tax = 0;

  for (const bracket of brackets) {
    if (taxableIncome <= bracket.min) break;
    const taxableInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
    tax += taxableInBracket * bracket.rate;
  }

  return tax;
}

const payPeriodsPerYear: Record<string, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
};

export default function PaycheckCalculator() {
  const [grossPay, setGrossPay] = useState<number>(5000);
  const [payFrequency, setPayFrequency] = useState("biweekly");
  const [filingStatus, setFilingStatus] = useState("single");
  const [allowances, setAllowances] = useState<number>(0);
  const [stateTaxRate, setStateTaxRate] = useState<number>(5);

  const periodsPerYear = payPeriodsPerYear[payFrequency] || 26;
  const annualGross = grossPay * periodsPerYear;

  // Federal tax (annual then per period)
  const annualFederalTax = calcFederalTax(annualGross, filingStatus, allowances);
  const federalTax = annualFederalTax / periodsPerYear;

  // State tax (simple percentage)
  const stateTax = grossPay * (stateTaxRate / 100);

  // Social Security: 6.2% up to $168,600 (2024)
  const ssWageCap = 168600;
  const ssPeriodCap = ssWageCap / periodsPerYear;
  const ssBase = Math.min(grossPay, ssPeriodCap);
  const socialSecurity = ssBase * 0.062;

  // Medicare: 1.45% (additional 0.9% over $200k not calculated per-period for simplicity)
  const medicare = grossPay * 0.0145;

  const totalDeductions = federalTax + stateTax + socialSecurity + medicare;
  const netPay = grossPay - totalDeductions;

  const deductions = [
    { label: "Federal Income Tax", amount: federalTax, color: "bg-blue-500" },
    { label: "State Income Tax", amount: stateTax, color: "bg-purple-500" },
    { label: "Social Security (6.2%)", amount: socialSecurity, color: "bg-orange-500" },
    { label: "Medicare (1.45%)", amount: medicare, color: "bg-teal-500" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Paycheck Calculator</h1>
        <p className="text-[var(--muted)]">
          Estimate your take-home pay after federal tax, state tax, Social Security, and Medicare deductions. Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Gross Pay Per Period</legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={grossPay || ""}
                onChange={(e) => setGrossPay(Number(e.target.value))}
                placeholder="5000"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={100}
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Pay Frequency</legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "weekly", label: "Weekly" },
                { value: "biweekly", label: "Biweekly" },
                { value: "semimonthly", label: "Semi-Monthly" },
                { value: "monthly", label: "Monthly" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPayFrequency(opt.value)}
                  className={`px-3 py-2 rounded text-sm transition-colors ${
                    payFrequency === opt.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Filing Status</legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "single", label: "Single" },
                { value: "married", label: "Married" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFilingStatus(opt.value)}
                  className={`px-3 py-2 rounded text-sm transition-colors ${
                    filingStatus === opt.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Allowances / Exemptions</legend>
            <input
              type="number"
              value={allowances}
              onChange={(e) => setAllowances(Number(e.target.value))}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              min={0}
              max={10}
              step={1}
            />
            <p className="text-xs text-[var(--muted)] mt-1">
              More allowances = less tax withheld. Most people claim 0-2.
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">State Tax Rate (%)</legend>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={stateTaxRate}
                onChange={(e) => setStateTaxRate(Number(e.target.value))}
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                max={15}
                step={0.1}
              />
              <span className="text-[var(--muted)]">%</span>
            </div>
            <p className="text-xs text-[var(--muted)] mt-1">
              Enter 0 for states with no income tax (TX, FL, WA, etc.)
            </p>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Net pay highlight */}
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <div className="text-center">
              <p className="text-sm text-[var(--muted)] mb-1">Estimated Take-Home Pay</p>
              <p className={`text-4xl font-bold ${netPay >= 0 ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(netPay)}
              </p>
              <p className="text-sm text-[var(--muted)] mt-1">
                per {payFrequency === "biweekly" ? "pay period" : payFrequency === "semimonthly" ? "pay period" : payFrequency}
              </p>
            </div>
          </div>

          {/* Deduction breakdown */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-4">Deduction Breakdown</h3>

            {/* Visual bar */}
            <div className="w-full h-6 rounded-full overflow-hidden flex mb-4">
              {grossPay > 0 && (
                <>
                  {deductions.map((d, i) => (
                    <div
                      key={i}
                      className={`${d.color} h-full`}
                      style={{ width: `${(d.amount / grossPay) * 100}%` }}
                      title={d.label}
                    />
                  ))}
                  <div
                    className="bg-green-500 h-full"
                    style={{ width: `${(netPay / grossPay) * 100}%` }}
                    title="Take-home pay"
                  />
                </>
              )}
            </div>

            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 font-medium">Gross Pay</td>
                  <td className="py-3 text-right">{formatCurrency(grossPay)}</td>
                  <td className="py-3 text-right text-[var(--muted)] w-20">100%</td>
                </tr>
                {deductions.map((d, i) => (
                  <tr key={i} className="border-b border-[var(--border)]">
                    <td className="py-3 text-[var(--muted)] flex items-center gap-2">
                      <span className={`inline-block w-3 h-3 rounded-sm ${d.color}`} />
                      {d.label}
                    </td>
                    <td className="py-3 text-right text-red-500">
                      -{formatCurrency(d.amount)}
                    </td>
                    <td className="py-3 text-right text-[var(--muted)]">
                      {grossPay > 0 ? formatPercent((d.amount / grossPay) * 100) : "0.00%"}
                    </td>
                  </tr>
                ))}
                <tr className="font-bold text-base">
                  <td className="py-3 flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-sm bg-green-500" />
                    Net Pay
                  </td>
                  <td className={`py-3 text-right ${netPay >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {formatCurrency(netPay)}
                  </td>
                  <td className="py-3 text-right text-[var(--muted)]">
                    {grossPay > 0 ? formatPercent((netPay / grossPay) * 100) : "0.00%"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Annual summary */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Annual Summary</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Annual Gross Pay</td>
                  <td className="py-2 text-right">{formatCurrency(annualGross)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Annual Federal Tax</td>
                  <td className="py-2 text-right text-red-500">-{formatCurrency(annualFederalTax)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Annual State Tax</td>
                  <td className="py-2 text-right text-red-500">-{formatCurrency(stateTax * periodsPerYear)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Annual Social Security</td>
                  <td className="py-2 text-right text-red-500">-{formatCurrency(socialSecurity * periodsPerYear)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 text-[var(--muted)]">Annual Medicare</td>
                  <td className="py-2 text-right text-red-500">-{formatCurrency(medicare * periodsPerYear)}</td>
                </tr>
                <tr className="font-bold">
                  <td className="py-2">Annual Net Pay</td>
                  <td className={`py-2 text-right ${netPay >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {formatCurrency(netPay * periodsPerYear)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="#"
        label="Automate payroll with Gusto — first month free"
        description="Gusto handles payroll, taxes, and benefits so you can focus on running your business."
        sponsored
      />

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
        <p className="text-xs text-[var(--muted)]">
          <strong>Disclaimer:</strong> This calculator provides estimates for informational purposes only. Actual paycheck amounts may vary based on pre-tax deductions (401k, health insurance), local taxes, and other factors. Consult a tax professional for accurate withholding calculations.
        </p>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Your Paycheck
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Your paycheck is more than just a number. Understanding the difference between gross pay and net pay, and knowing what deductions are taken from each paycheck, is essential for personal financial planning. This calculator helps you estimate your take-home pay by accounting for the major federal and state tax deductions that apply to most workers in the United States.
        </p>
        <h3 className="text-lg font-semibold mb-2">Federal Income Tax</h3>
        <p className="text-[var(--muted)] mb-4">
          Federal income tax is calculated using a progressive bracket system. This means that only the income within each bracket is taxed at that bracket&apos;s rate, not your entire income. Your filing status (single or married filing jointly) determines which bracket thresholds apply to you. The standard deduction is subtracted from your gross income before tax brackets are applied, reducing your taxable income significantly.
        </p>
        <h3 className="text-lg font-semibold mb-2">FICA Taxes: Social Security and Medicare</h3>
        <p className="text-[var(--muted)] mb-4">
          FICA taxes fund Social Security and Medicare. Social Security tax is 6.2% of your gross pay up to the annual wage base limit ($168,600 in 2024). Medicare tax is 1.45% with no income cap. Together, these taxes represent a significant portion of payroll deductions. Your employer also pays a matching amount for both taxes, making the total FICA contribution 15.3% of your wages.
        </p>
        <h3 className="text-lg font-semibold mb-2">State Income Tax</h3>
        <p className="text-[var(--muted)] mb-4">
          State income tax rates vary widely across the United States. Some states like Texas, Florida, Washington, and Nevada have no state income tax, while others like California and New York have rates exceeding 10%. This calculator uses a flat percentage for simplicity. Check your state&apos;s tax authority for exact rates and brackets that apply to your situation.
        </p>
      </section>
    </div>
  );
}
