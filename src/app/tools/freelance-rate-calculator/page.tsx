"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  if (!isFinite(n) || isNaN(n)) return "$0.00";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
}

function formatWhole(n: number) {
  if (!isFinite(n) || isNaN(n)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function FreelanceRateCalculator() {
  const [desiredIncome, setDesiredIncome] = useState<number>(80000);
  const [annualExpenses, setAnnualExpenses] = useState<number>(12000);
  const [vacationDays, setVacationDays] = useState<number>(15);
  const [sickDays, setSickDays] = useState<number>(5);
  const [nonBillableHours, setNonBillableHours] = useState<number>(10);
  const [taxRate, setTaxRate] = useState<number>(30);
  const [compareRate, setCompareRate] = useState<number>(75);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Calculations
  const totalWeeksPerYear = 52;
  const workDaysPerWeek = 5;
  const totalWorkDays = totalWeeksPerYear * workDaysPerWeek; // 260
  const daysOff = vacationDays + sickDays;
  const billableDays = totalWorkDays - daysOff;
  const billableWeeks = billableDays / workDaysPerWeek;

  const hoursPerWeek = 40;
  const billableHoursPerWeek = Math.max(hoursPerWeek - nonBillableHours, 1);
  const totalBillableHours = billableWeeks * billableHoursPerWeek;

  const totalCosts = desiredIncome + annualExpenses;
  const taxGrossUp = totalCosts / (1 - taxRate / 100);
  const totalNeeded = taxGrossUp;

  const hourlyRate = totalBillableHours > 0 ? totalNeeded / totalBillableHours : 0;
  const dailyRate = hourlyRate * billableHoursPerWeek / 1; // per day
  const dailyRateActual = billableDays > 0 ? totalNeeded / billableDays : 0;
  const weeklyRate = hourlyRate * billableHoursPerWeek;
  const monthlyRetainer = totalNeeded / 12;

  // Comparison: "If you charge $X/hr"
  const compareAnnualGross = compareRate * totalBillableHours;
  const compareTaxes = compareAnnualGross * (taxRate / 100);
  const compareAfterTax = compareAnnualGross - compareTaxes;
  const compareTakeHome = compareAfterTax - annualExpenses;
  const compareMonthleTakeHome = compareTakeHome / 12;

  function handleCopy() {
    let text = "FREELANCE RATE ESTIMATE\n\n";
    text += `Desired Take-Home: ${formatWhole(desiredIncome)}\n`;
    text += `Business Expenses: ${formatWhole(annualExpenses)}\n`;
    text += `Tax Rate: ${taxRate}%\n`;
    text += `Vacation Days: ${vacationDays}\n`;
    text += `Sick Days: ${sickDays}\n`;
    text += `Non-Billable Hours/Week: ${nonBillableHours}\n\n`;
    text += `Minimum Hourly Rate: ${formatCurrency(hourlyRate)}\n`;
    text += `Daily Rate: ${formatWhole(dailyRateActual)}\n`;
    text += `Weekly Rate: ${formatWhole(weeklyRate)}\n`;
    text += `Monthly Retainer: ${formatWhole(monthlyRetainer)}\n\n`;
    text += `Total Revenue Needed: ${formatWhole(totalNeeded)}\n`;
    text += `Billable Hours/Year: ${Math.round(totalBillableHours)}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  // Scenario rates
  const scenarios = [50, 75, 100, 125, 150, 200];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Freelance Rate Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate the hourly rate you need to charge to meet your income goals. Factor in
          expenses, taxes, time off, and non-billable work to find your true minimum rate.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-5">
          <fieldset className="border border-[var(--border)] rounded-lg p-4 space-y-4">
            <legend className="text-sm font-medium px-2">Income & Expenses</legend>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Desired Annual Take-Home Income
              </label>
              <div className="flex items-center gap-1">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={desiredIncome}
                  onChange={(e) => setDesiredIncome(Number(e.target.value) || 0)}
                  className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Annual Business Expenses (software, insurance, equipment, etc.)
              </label>
              <div className="flex items-center gap-1">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={annualExpenses}
                  onChange={(e) => setAnnualExpenses(Number(e.target.value) || 0)}
                  className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Estimated Tax Rate (%)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={10}
                  max={50}
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm font-medium w-12 text-right">{taxRate}%</span>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4 space-y-4">
            <legend className="text-sm font-medium px-2">Time Off & Availability</legend>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Vacation Days Per Year
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={vacationDays}
                onChange={(e) => setVacationDays(Number(e.target.value) || 0)}
                className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Sick / Personal Days Per Year
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={sickDays}
                onChange={(e) => setSickDays(Number(e.target.value) || 0)}
                className="w-full border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--surface)] text-[var(--foreground)]"
              />
            </div>

            <div>
              <label className="block text-xs text-[var(--muted)] mb-1">
                Non-Billable Hours Per Week (admin, marketing, bookkeeping)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={nonBillableHours}
                  onChange={(e) => setNonBillableHours(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm font-medium w-12 text-right">{nonBillableHours}h</span>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {/* Primary Rate Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--accent)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] mb-1">Minimum Hourly Rate</p>
              <p className="text-2xl font-bold text-[var(--accent)]">{formatCurrency(hourlyRate)}</p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] mb-1">Daily Rate</p>
              <p className="text-2xl font-bold">{formatWhole(dailyRateActual)}</p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] mb-1">Weekly Rate</p>
              <p className="text-2xl font-bold">{formatWhole(weeklyRate)}</p>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
              <p className="text-xs text-[var(--muted)] mb-1">Monthly Retainer</p>
              <p className="text-2xl font-bold">{formatWhole(monthlyRetainer)}</p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
            <h3 className="font-semibold mb-3">Rate Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Desired take-home income</span>
                <span>{formatWhole(desiredIncome)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">+ Business expenses</span>
                <span>{formatWhole(annualExpenses)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border)] pt-2">
                <span className="text-[var(--muted)]">= Pre-tax needed</span>
                <span>{formatWhole(totalCosts)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">+ Taxes ({taxRate}% gross-up)</span>
                <span>{formatWhole(taxGrossUp - totalCosts)}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-[var(--border)] pt-2">
                <span>Total annual revenue needed</span>
                <span>{formatWhole(totalNeeded)}</span>
              </div>
              <div className="border-t border-[var(--border)] pt-2 mt-2 space-y-1">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Billable days/year</span>
                  <span>{billableDays} days</span>
                </div>
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Billable hours/week</span>
                  <span>{billableHoursPerWeek} hours</span>
                </div>
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Total billable hours/year</span>
                  <span>{Math.round(totalBillableHours)} hours</span>
                </div>
              </div>
            </div>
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

          {/* Compare Section */}
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
            <h3 className="font-semibold mb-3">What If You Charge...</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={compareRate}
                onChange={(e) => setCompareRate(Number(e.target.value) || 0)}
                className="w-24 border border-[var(--border)] rounded px-2 py-1.5 bg-[var(--background)] text-[var(--foreground)]"
              />
              <span className="text-sm text-[var(--muted)]">per hour</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Annual gross revenue</span>
                <span>{formatWhole(compareAnnualGross)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">- Taxes ({taxRate}%)</span>
                <span className="text-red-600">-{formatWhole(compareTaxes)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">- Business expenses</span>
                <span className="text-red-600">-{formatWhole(annualExpenses)}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-[var(--border)] pt-2">
                <span>Annual take-home</span>
                <span className={compareTakeHome >= 0 ? "text-green-600" : "text-red-600"}>
                  {formatWhole(compareTakeHome)}
                </span>
              </div>
              <div className="flex justify-between text-[var(--muted)]">
                <span>Monthly take-home</span>
                <span>{formatWhole(compareMonthleTakeHome)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Table */}
      <div className="border border-[var(--border)] rounded-lg overflow-x-auto mt-8 mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--surface)] border-b border-[var(--border)]">
              <th className="text-left px-4 py-3 font-medium">Hourly Rate</th>
              <th className="text-right px-4 py-3 font-medium">Annual Gross</th>
              <th className="text-right px-4 py-3 font-medium">After Taxes</th>
              <th className="text-right px-4 py-3 font-medium">After Expenses</th>
              <th className="text-right px-4 py-3 font-medium">Monthly Take-Home</th>
              <th className="text-center px-4 py-3 font-medium">Meets Goal?</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((rate) => {
              const gross = rate * totalBillableHours;
              const tax = gross * (taxRate / 100);
              const afterTax = gross - tax;
              const takeHome = afterTax - annualExpenses;
              const monthly = takeHome / 12;
              const meetsGoal = takeHome >= desiredIncome;
              return (
                <tr key={rate} className={`border-b border-[var(--border)] ${rate === Math.round(hourlyRate) ? "bg-[var(--surface)]" : ""}`}>
                  <td className="px-4 py-3 font-medium">${rate}/hr</td>
                  <td className="text-right px-4 py-3">{formatWhole(gross)}</td>
                  <td className="text-right px-4 py-3">{formatWhole(afterTax)}</td>
                  <td className="text-right px-4 py-3">{formatWhole(takeHome)}</td>
                  <td className="text-right px-4 py-3">{formatWhole(monthly)}</td>
                  <td className="text-center px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${meetsGoal ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {meetsGoal ? "Yes" : "No"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.freshbooks.com"
        label="Track Your Freelance Income with FreshBooks"
        description="FreshBooks makes invoicing, time tracking, and expense management effortless for freelancers. Automatically track billable hours and get paid faster."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-12 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          How to Price Your Freelance Services
        </h2>
        <p>
          Setting the right freelance rate is one of the most important decisions you will make
          as an independent professional. Charge too little and you will burn out working long
          hours for inadequate pay. Charge too much and you may struggle to find clients. The key
          is calculating a rate that covers all your costs, pays your taxes, and leaves you with
          the take-home income you need to live the life you want.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Why Your Freelance Rate Must Be Higher Than a Salary
        </h3>
        <p>
          Many new freelancers make the mistake of converting their old salary to an hourly rate
          and calling it a day. This dramatically undervalues their work. As a freelancer, you pay
          both the employee and employer portions of self-employment taxes (15.3% for Social
          Security and Medicare alone). You also cover your own health insurance, retirement
          contributions, software, equipment, and all other business expenses. Additionally, not
          every hour you work is billable - you spend significant time on marketing, admin,
          invoicing, and business development.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Factors That Affect Your Rate
        </h3>
        <p>
          Your rate depends on several factors beyond just your expenses. Industry and
          specialization matter enormously - a specialized data engineer commands higher rates than
          a generalist virtual assistant. Your experience level, portfolio quality, and reputation
          all influence what clients will pay. Geographic location plays a role too, though remote
          work is narrowing these gaps. Market demand for your skills, the complexity of projects
          you take on, and whether you work with agencies or direct clients all factor in.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Hourly vs. Project-Based vs. Retainer Pricing
        </h3>
        <p>
          While hourly billing is the most common starting point, many experienced freelancers
          transition to project-based or value-based pricing. Project pricing gives clients cost
          certainty and rewards you for efficiency. Retainer agreements provide predictable monthly
          income. Consider offering all three options to clients: an hourly rate for ad-hoc work,
          project quotes for defined deliverables, and monthly retainers for ongoing support. As
          you gain experience, you will discover which pricing model works best for your services
          and clientele.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Don't Forget Self-Employment Tax", text: "As a freelancer, you pay both the employer and employee portions of Social Security and Medicare (15.3% on top of income tax). The tax rate field should reflect your combined federal, state, and self-employment tax burden." },
            { title: "Track Non-Billable Hours Honestly", text: "Admin, invoicing, marketing, emails, and client calls are real work you can't bill for. Most freelancers spend 30-40% of their time on non-billable tasks. Underestimating this is the #1 reason freelancers underprice." },
            { title: "Build in Health Insurance Costs", text: "If you're leaving a full-time job, add $400-800/month per person for health insurance premiums to your annual expenses. This alone can add $15-25/hour to your required rate." },
            { title: "Raise Rates for New Clients First", text: "Test higher rates with new prospects before raising prices on existing clients. If new clients accept without pushback, your rate was too low." },
            { title: "Quote Projects, Not Hours When Possible", text: "Project-based pricing decouples your income from your time. As you get faster and more skilled, your effective hourly rate naturally increases without awkward rate negotiations." },
            { title: "Review Your Rate Every 6 Months", text: "Expenses, demand, and your skill level all change. Recalculate your minimum rate twice a year. If your utilization is above 80%, you can likely charge more." },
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
            { step: "Enter your desired annual income", desc: "This is your take-home target -- what you want to earn after taxes and business expenses. Think of it as equivalent to the salary you'd want from a full-time job." },
            { step: "Add your annual business expenses", desc: "Include software subscriptions, equipment, coworking space, professional development, accounting fees, insurance, and any other costs of running your freelance business." },
            { step: "Set your time off and non-billable hours", desc: "Be realistic about vacation days, sick days, and the hours each week spent on admin, marketing, and business development that you can't bill to clients." },
            { step: "Enter your effective tax rate", desc: "Include federal income tax, state income tax, and self-employment tax (15.3%). For most US freelancers, a combined rate of 30-40% is typical." },
            { step: "Review and compare your rate", desc: "The calculator shows your minimum hourly rate. Compare it to market rates in your field. If the number seems high, you may need to increase billable hours, reduce expenses, or adjust income expectations." },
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
              q: "How do I calculate my freelance hourly rate?",
              a: "Start with your desired annual take-home income, then add your business expenses like software, insurance, and equipment. Gross that total up to account for self-employment taxes (typically 25-35%). Finally, divide by your total billable hours per year, which accounts for vacation, sick days, and non-billable admin time. This gives you the minimum hourly rate you need to charge to meet your income goals."
            },
            {
              q: "Why is my freelance rate so much higher than my old salary hourly equivalent?",
              a: "As a freelancer, you cover costs that an employer previously paid: the employer portion of payroll taxes (7.65%), health insurance, retirement contributions, paid time off, equipment, software, and office space. You also spend significant time on non-billable work like marketing, invoicing, and admin. All of these costs must be built into your rate, which is why freelance rates are typically 40-60% higher than the equivalent salary hourly rate."
            },
            {
              q: "Should I charge hourly or per-project rates?",
              a: "Both have advantages. Hourly rates are simple and work well for ongoing or unpredictable work. Project-based rates give clients cost certainty and reward you for working efficiently. Many experienced freelancers use project pricing because it decouples income from hours worked. Consider starting with hourly rates while you build experience estimating projects, then transition to project pricing as you better understand how long work takes."
            },
            {
              q: "What taxes do freelancers need to pay?",
              a: "Freelancers pay self-employment tax of 15.3% (covering Social Security and Medicare), plus federal and state income taxes. The combined effective tax rate typically falls between 25% and 40% depending on your income level and state. You must make quarterly estimated tax payments to the IRS to avoid penalties. Set aside 25-35% of every payment you receive in a separate savings account for taxes."
            },
            {
              q: "How many billable hours can I realistically work per week?",
              a: "Most freelancers find that 25 to 30 hours per week is a realistic billable target when working full-time. The remaining 10 to 15 hours go to essential non-billable activities: finding new clients, sending proposals, invoicing, bookkeeping, email communication, professional development, and administrative tasks. New freelancers often overestimate billable hours, leading to rates that are too low."
            },
            {
              q: "When should I raise my freelance rates?",
              a: "Raise your rates when you are consistently booked three or more months out, when you have developed specialized expertise, when your costs increase, or at least once per year to keep pace with inflation. Apply new rates to new clients immediately and give existing clients 30 to 60 days notice. If no one ever pushes back on your pricing, your rates are likely too low."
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
