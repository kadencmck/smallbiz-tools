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

          {/* Compare Section */}
          <div className="border border-[var(--border)] rounded-lg p-5 bg-[var(--surface)]">
            <h3 className="font-semibold mb-3">What If You Charge...</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={compareRate}
                onChange={(e) => setCompareRate(Number(e.target.value) || 0)}
                className="w-24 border border-[var(--border)] rounded px-2 py-1.5 bg-white text-[var(--foreground)]"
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
    </div>
  );
}
