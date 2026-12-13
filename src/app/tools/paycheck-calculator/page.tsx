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

// 2025 Federal tax brackets (single)
const singleBrackets = [
  { min: 0, max: 11925, rate: 0.10 },
  { min: 11925, max: 48475, rate: 0.12 },
  { min: 48475, max: 103350, rate: 0.22 },
  { min: 103350, max: 197300, rate: 0.24 },
  { min: 197300, max: 250525, rate: 0.32 },
  { min: 250525, max: 626350, rate: 0.35 },
  { min: 626350, max: Infinity, rate: 0.37 },
];

// 2025 Federal tax brackets (married filing jointly)
const marriedBrackets = [
  { min: 0, max: 23850, rate: 0.10 },
  { min: 23850, max: 96950, rate: 0.12 },
  { min: 96950, max: 206700, rate: 0.22 },
  { min: 206700, max: 394600, rate: 0.24 },
  { min: 394600, max: 501050, rate: 0.32 },
  { min: 501050, max: 751600, rate: 0.35 },
  { min: 751600, max: Infinity, rate: 0.37 },
];

function calcFederalTax(annualIncome: number, filingStatus: string, allowances: number): number {
  const standardDeduction = filingStatus === "married" ? 30000 : 15000;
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
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const periodsPerYear = payPeriodsPerYear[payFrequency] || 26;
  const annualGross = grossPay * periodsPerYear;

  // Federal tax (annual then per period)
  const annualFederalTax = calcFederalTax(annualGross, filingStatus, allowances);
  const federalTax = annualFederalTax / periodsPerYear;

  // State tax (simple percentage)
  const stateTax = grossPay * (stateTaxRate / 100);

  // Social Security: 6.2% up to $176,100 (2025)
  const ssWageCap = 176100;
  const ssPeriodCap = ssWageCap / periodsPerYear;
  const ssBase = Math.min(grossPay, ssPeriodCap);
  const socialSecurity = ssBase * 0.062;

  // Medicare: 1.45% (additional 0.9% over $200k not calculated per-period for simplicity)
  const medicare = grossPay * 0.0145;

  const totalDeductions = federalTax + stateTax + socialSecurity + medicare;
  const netPay = grossPay - totalDeductions;

  function handleCopy() {
    let text = "PAYCHECK ESTIMATE\n\n";
    text += `Pay Frequency: ${payFrequency}\n`;
    text += `Filing Status: ${filingStatus}\n`;
    text += `Allowances: ${allowances}\n\n`;
    text += `Gross Pay: ${formatCurrency(grossPay)}\n`;
    text += `Federal Income Tax: -${formatCurrency(federalTax)}\n`;
    text += `State Income Tax (${stateTaxRate}%): -${formatCurrency(stateTax)}\n`;
    text += `Social Security (6.2%): -${formatCurrency(socialSecurity)}\n`;
    text += `Medicare (1.45%): -${formatCurrency(medicare)}\n`;
    text += `Total Deductions: -${formatCurrency(totalDeductions)}\n`;
    text += `Net Pay: ${formatCurrency(netPay)}\n\n`;
    text += `Annual Gross: ${formatCurrency(annualGross)}\n`;
    text += `Annual Net: ${formatCurrency(netPay * periodsPerYear)}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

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

          {/* Copy / Print */}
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
          FICA taxes fund Social Security and Medicare. Social Security tax is 6.2% of your gross pay up to the annual wage base limit ($176,100 in 2025). Medicare tax is 1.45% with no income cap. Together, these taxes represent a significant portion of payroll deductions. Your employer also pays a matching amount for both taxes, making the total FICA contribution 15.3% of your wages.
        </p>
        <h3 className="text-lg font-semibold mb-2">State Income Tax</h3>
        <p className="text-[var(--muted)] mb-4">
          State income tax rates vary widely across the United States. Some states like Texas, Florida, Washington, and Nevada have no state income tax, while others like California and New York have rates exceeding 10%. This calculator uses a flat percentage for simplicity. Check your state&apos;s tax authority for exact rates and brackets that apply to your situation.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Check Your W-4 Allowances", text: "If you're getting large tax refunds, you're giving the government an interest-free loan. Increase your allowances on your W-4 to take home more each paycheck and invest the difference." },
            { title: "Max Out Your 401(k) Match", text: "If your employer matches 401(k) contributions, contribute at least enough to get the full match. It's literally free money -- a 100% instant return on your contribution up to the match limit." },
            { title: "Know Your Marginal vs. Effective Rate", text: "Your marginal tax rate (the rate on your last dollar earned) is higher than your effective rate (the average across all dollars). Don't let the marginal rate scare you away from earning more." },
            { title: "Pre-Tax Deductions Save More Than You Think", text: "Contributing to a 401(k) or HSA reduces your taxable income. A $500/month pre-tax 401(k) contribution might only reduce your take-home pay by $350 after tax savings." },
            { title: "Compare Biweekly vs. Semi-Monthly", text: "Biweekly pay (26 checks/year) gives you two extra paychecks vs. semi-monthly (24 checks/year). That difference matters for budgeting -- especially for rent and mortgage payments." },
            { title: "Account for State-Specific Rules", text: "Some states have no income tax (TX, FL, WA, NV, TN, WY, SD, NH, AK). Others have flat rates, while states like California have rates exceeding 13% for high earners." },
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
            { step: "Enter your gross pay and frequency", desc: "Input your gross (before-tax) pay amount and select how often you're paid: weekly, biweekly, semi-monthly, or monthly." },
            { step: "Select your filing status", desc: "Choose single or married filing jointly. This determines which federal tax brackets apply and affects your standard deduction amount." },
            { step: "Set your allowances and state tax rate", desc: "Enter the number of allowances from your W-4 and your state income tax rate. If your state has no income tax, leave the state rate at 0%." },
            { step: "Review your paycheck breakdown", desc: "The calculator shows federal tax, state tax, Social Security (6.2%), and Medicare (1.45%) deductions so you can see exactly where your gross pay goes." },
            { step: "Use the annual summary for planning", desc: "Check the annual totals to see your projected yearly take-home pay. Use this for budgeting, comparing job offers, or planning major financial decisions." },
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
              q: "What is the difference between gross pay and net pay?",
              a: "Gross pay is your total earnings before any deductions, while net pay (also called take-home pay) is what you actually receive after federal taxes, state taxes, Social Security, Medicare, and any other withholdings are subtracted. Your net pay is typically 25-35% less than your gross pay, depending on your tax bracket, filing status, and state of residence."
            },
            {
              q: "How much of my paycheck goes to taxes?",
              a: "The total tax burden on your paycheck typically ranges from 20% to 40% of gross pay, depending on your income level and state. Federal income tax uses progressive brackets (10-37%), Social Security takes 6.2% up to the wage base limit, Medicare takes 1.45%, and state income tax varies from 0% in states like Texas and Florida up to over 13% in California. This calculator breaks down each deduction so you can see exactly where your money goes."
            },
            {
              q: "Which states have no income tax?",
              a: "Nine states have no state income tax: Alaska, Florida, Nevada, New Hampshire (dividends and interest only), South Dakota, Tennessee, Texas, Washington, and Wyoming. Living in one of these states can significantly increase your take-home pay. Enter 0% for the state tax rate in this calculator if you live in a no-income-tax state."
            },
            {
              q: "What are FICA taxes and why are they deducted?",
              a: "FICA stands for the Federal Insurance Contributions Act and includes two taxes: Social Security (6.2% of gross pay up to $176,100 in 2025) and Medicare (1.45% with no cap). These taxes fund retirement benefits and healthcare for seniors and disabled individuals. Your employer matches your FICA contribution, so the total rate is actually 15.3% split equally between you and your employer."
            },
            {
              q: "How do allowances affect my paycheck?",
              a: "Allowances (now called withholding adjustments on the W-4 form) reduce the amount of federal income tax withheld from each paycheck. Each allowance reduces your taxable income by a set amount, resulting in a higher take-home pay per period. Claiming more allowances means less tax withheld but could result in owing money at tax time, while fewer allowances mean more withholding but potentially a larger refund."
            },
            {
              q: "How do I calculate my annual salary from a biweekly paycheck?",
              a: "To convert a biweekly paycheck to an annual salary, multiply your gross pay by 26 (the number of biweekly pay periods in a year). For weekly pay, multiply by 52. For semi-monthly pay, multiply by 24. For monthly pay, multiply by 12. This calculator automatically shows your annual summary based on your selected pay frequency so you can see the full yearly picture."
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
