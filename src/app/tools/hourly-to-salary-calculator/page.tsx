"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function HourlyToSalaryCalculator() {
  const [mode, setMode] = useState<"hourly" | "salary">("hourly");
  const [hourlyRate, setHourlyRate] = useState<string>("");
  const [annualSalary, setAnnualSalary] = useState<string>("");
  const [hoursPerWeek, setHoursPerWeek] = useState<string>("40");
  const [weeksPerYear, setWeeksPerYear] = useState<string>("52");

  // Overtime
  const [overtimeHours, setOvertimeHours] = useState<string>("");
  const [overtimeMultiplier, setOvertimeMultiplier] = useState<string>("1.5");

  const hpw = parseFloat(hoursPerWeek) || 40;
  const wpy = parseFloat(weeksPerYear) || 52;
  const totalAnnualHours = hpw * wpy;

  let effectiveHourly = 0;
  let effectiveAnnual = 0;

  if (mode === "hourly") {
    effectiveHourly = parseFloat(hourlyRate) || 0;
    effectiveAnnual = effectiveHourly * totalAnnualHours;
  } else {
    effectiveAnnual = parseFloat(annualSalary) || 0;
    effectiveHourly = totalAnnualHours > 0 ? effectiveAnnual / totalAnnualHours : 0;
  }

  const monthly = effectiveAnnual / 12;
  const biweekly = effectiveAnnual / 26;
  const weekly = effectiveAnnual / wpy;
  const daily = hpw > 0 ? weekly / (hpw > 40 ? 5 : hpw / 8) : 0;
  const workDaysPerWeek = hpw > 0 ? Math.min(hpw / 8, 7) : 5;
  const dailyCalc = effectiveHourly * (hpw / workDaysPerWeek);

  // Overtime calculations
  const otHours = parseFloat(overtimeHours) || 0;
  const otMultiplier = parseFloat(overtimeMultiplier) || 1.5;
  const otHourlyRate = effectiveHourly * otMultiplier;
  const otWeeklyPay = otHours * otHourlyRate;
  const otAnnualPay = otWeeklyPay * wpy;
  const totalWithOT = effectiveAnnual + otAnnualPay;

  const breakdowns = [
    { label: "Annual", value: effectiveAnnual },
    { label: "Monthly", value: monthly },
    { label: "Biweekly", value: biweekly },
    { label: "Weekly", value: weekly },
    { label: "Daily (avg)", value: dailyCalc },
    { label: "Hourly", value: effectiveHourly },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Hourly to Salary Calculator
        </h1>
        <p className="text-[var(--muted)]">
          Convert between hourly wages and annual salary. See breakdowns by
          period and calculate overtime pay. Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          {/* Mode Toggle */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Convert From</legend>
            <div className="flex gap-2">
              <button
                onClick={() => setMode("hourly")}
                className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
                  mode === "hourly"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                Hourly Rate
              </button>
              <button
                onClick={() => setMode("salary")}
                className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
                  mode === "salary"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                Annual Salary
              </button>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              {mode === "hourly" ? "Hourly Rate" : "Annual Salary"}
            </legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={mode === "hourly" ? hourlyRate : annualSalary}
                onChange={(e) =>
                  mode === "hourly"
                    ? setHourlyRate(e.target.value)
                    : setAnnualSalary(e.target.value)
                }
                placeholder={
                  mode === "hourly" ? "e.g. 25.00" : "e.g. 52000"
                }
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={0.01}
              />
              {mode === "hourly" && (
                <span className="text-[var(--muted)] text-sm">/hr</span>
              )}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Work Schedule</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Hours Per Week
                </label>
                <input
                  type="number"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={1}
                  max={168}
                  step={0.5}
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Weeks Per Year
                </label>
                <input
                  type="number"
                  value={weeksPerYear}
                  onChange={(e) => setWeeksPerYear(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={1}
                  max={52}
                  step={1}
                />
              </div>
            </div>
          </fieldset>

          {/* Overtime Section */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              Overtime Calculator
            </legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Overtime Hours Per Week
                </label>
                <input
                  type="number"
                  value={overtimeHours}
                  onChange={(e) => setOvertimeHours(e.target.value)}
                  placeholder="0"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  max={80}
                  step={0.5}
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Overtime Multiplier
                </label>
                <select
                  value={overtimeMultiplier}
                  onChange={(e) => setOvertimeMultiplier(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option value="1.5">1.5x (Time and a Half)</option>
                  <option value="2">2x (Double Time)</option>
                  <option value="2.5">2.5x</option>
                  <option value="3">3x (Triple Time)</option>
                </select>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Main conversion */}
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <h3 className="font-medium mb-1">
              {mode === "hourly" ? "Annual Salary Equivalent" : "Hourly Rate Equivalent"}
            </h3>
            <p className="text-3xl font-bold text-green-600 mb-1">
              {mode === "hourly"
                ? formatCurrency(effectiveAnnual)
                : `${formatCurrency(effectiveHourly)}/hr`}
            </p>
            <p className="text-xs text-[var(--muted)]">
              Based on {hpw} hrs/week, {wpy} weeks/year ({totalAnnualHours.toLocaleString()} total hours)
            </p>
          </div>

          {/* Pay Period Breakdown */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Pay Period Breakdown</h3>
            <table className="w-full text-sm">
              <tbody>
                {breakdowns.map((item, i) => (
                  <tr
                    key={item.label}
                    className={
                      i < breakdowns.length - 1
                        ? "border-b border-[var(--border)]"
                        : ""
                    }
                  >
                    <td className="py-3 text-[var(--muted)]">{item.label}</td>
                    <td className="py-3 text-right font-medium">
                      {formatCurrency(item.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Overtime Results */}
          {otHours > 0 && effectiveHourly > 0 && (
            <div className="border border-[var(--border)] rounded-lg p-6">
              <h3 className="font-medium mb-3">Overtime Breakdown</h3>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-2 text-[var(--muted)]">Regular Rate</td>
                    <td className="py-2 text-right">
                      {formatCurrency(effectiveHourly)}/hr
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-2 text-[var(--muted)]">
                      OT Rate ({otMultiplier}x)
                    </td>
                    <td className="py-2 text-right">
                      {formatCurrency(otHourlyRate)}/hr
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-2 text-[var(--muted)]">
                      OT Pay Per Week ({otHours} hrs)
                    </td>
                    <td className="py-2 text-right">
                      {formatCurrency(otWeeklyPay)}
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-2 text-[var(--muted)]">
                      OT Pay Per Year
                    </td>
                    <td className="py-2 text-right">
                      {formatCurrency(otAnnualPay)}
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-2 text-[var(--muted)]">
                      Regular Annual Pay
                    </td>
                    <td className="py-2 text-right">
                      {formatCurrency(effectiveAnnual)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 font-bold">Total With Overtime</td>
                    <td className="py-2 text-right font-bold text-green-600 text-lg">
                      {formatCurrency(totalWithOT)}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Visual bar */}
              <div className="mt-4">
                <div className="flex text-xs text-[var(--muted)] mb-1 justify-between">
                  <span>Regular ({((effectiveAnnual / totalWithOT) * 100).toFixed(0)}%)</span>
                  <span>Overtime ({((otAnnualPay / totalWithOT) * 100).toFixed(0)}%)</span>
                </div>
                <div className="w-full h-4 rounded-full overflow-hidden flex">
                  <div
                    className="bg-blue-500 h-full"
                    style={{
                      width: `${(effectiveAnnual / totalWithOT) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-orange-500 h-full"
                    style={{
                      width: `${(otAnnualPay / totalWithOT) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Comparison table */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Quick Comparison</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="py-2 text-left text-[var(--muted)]">Hourly</th>
                  <th className="py-2 text-right text-[var(--muted)]">Annual ({hpw}h/wk)</th>
                </tr>
              </thead>
              <tbody>
                {[10, 15, 20, 25, 30, 40, 50, 75, 100].map((rate) => (
                  <tr
                    key={rate}
                    className={`border-b border-[var(--border)] ${
                      Math.abs(rate - effectiveHourly) < 0.5
                        ? "bg-[var(--accent)] bg-opacity-10 font-medium"
                        : ""
                    }`}
                  >
                    <td className="py-2">{formatCurrency(rate)}/hr</td>
                    <td className="py-2 text-right">
                      {formatCurrency(rate * totalAnnualHours)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdPlaceholder size="rectangle" />

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Convert Hourly Wages to Annual Salary
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Converting between hourly pay and annual salary is essential for
          comparing job offers, budgeting, and understanding your true earning
          potential. The basic formula is simple: multiply your hourly rate by
          the number of hours you work per week, then multiply by the number of
          weeks you work per year. For a standard full-time employee working 40
          hours per week, 52 weeks per year, the total annual hours are 2,080.
          So an hourly rate of $25 equals an annual salary of $52,000.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Accounting for Paid Time Off
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Salaried employees typically receive paid vacation and holidays, while
          hourly workers may not. If you are an hourly worker who takes two
          weeks of unpaid vacation, your effective working weeks drop to 50,
          which reduces your annual earnings. When comparing an hourly job to a
          salaried position, adjust the weeks-per-year figure to reflect actual
          working weeks. This calculator lets you customize both hours per week
          and weeks per year for accurate comparisons.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Understanding Overtime Pay
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Under the Fair Labor Standards Act (FLSA), non-exempt employees in the
          United States must be paid at least 1.5 times their regular hourly
          rate for any hours worked beyond 40 in a workweek. Some states, like
          California, also require daily overtime for hours beyond 8 in a single
          day, and double time for hours beyond 12. Overtime can significantly
          increase total compensation. For example, an employee earning $20 per
          hour who works 10 hours of overtime per week at time-and-a-half earns
          an additional $300 per week, or $15,600 per year, bringing their total
          from $41,600 to $57,200.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Salary vs. Hourly: Which Is Better?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Both payment structures have advantages. Salaried positions often come
          with benefits like health insurance, retirement plans, and paid leave.
          Hourly positions offer overtime pay and more predictable schedules.
          Understanding the full compensation picture, including benefits,
          overtime eligibility, and actual hours worked, is crucial for making
          informed career decisions.
        </p>
      </section>
    </div>
  );
}
