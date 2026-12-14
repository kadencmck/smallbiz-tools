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

export default function HourlyToSalaryCalculator() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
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

  function handleCopy() {
    let text = "HOURLY TO SALARY CONVERSION\n\n";
    text += `Mode: ${mode === "hourly" ? "Hourly to Salary" : "Salary to Hourly"}\n`;
    text += `${mode === "hourly" ? "Hourly Rate" : "Annual Salary"}: ${mode === "hourly" ? formatCurrency(effectiveHourly) : formatCurrency(effectiveAnnual)}\n`;
    text += `Hours/Week: ${hpw}\n`;
    text += `Weeks/Year: ${wpy}\n\n`;
    text += `PAY PERIOD BREAKDOWN\n`;
    text += `Annual: ${formatCurrency(effectiveAnnual)}\n`;
    text += `Monthly: ${formatCurrency(monthly)}\n`;
    text += `Biweekly: ${formatCurrency(biweekly)}\n`;
    text += `Weekly: ${formatCurrency(weekly)}\n`;
    text += `Daily (avg): ${formatCurrency(dailyCalc)}\n`;
    text += `Hourly: ${formatCurrency(effectiveHourly)}\n`;
    if (otHours > 0 && effectiveHourly > 0) {
      text += `\nOVERTIME\n`;
      text += `OT Hours/Week: ${otHours}\n`;
      text += `OT Rate (${otMultiplier}x): ${formatCurrency(otHourlyRate)}/hr\n`;
      text += `OT Annual Pay: ${formatCurrency(otAnnualPay)}\n`;
      text += `Total With OT: ${formatCurrency(totalWithOT)}\n`;
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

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

      {/* Copy / Print */}
      <div className="flex gap-3 no-print mt-6 mb-6 max-w-6xl mx-auto">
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

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Account for Unpaid Time Off", text: "If you're hourly and don't get paid time off, reduce weeks per year from 52 to account for vacation and sick days. Two weeks off means your real annual income is based on 50 weeks." },
            { title: "Include Benefits in Your Comparison", text: "A $50K salary with health insurance, 401k match, and PTO can be worth $65K+ in total compensation. When comparing hourly vs. salary offers, factor in the full package." },
            { title: "Know Your Overtime Rights", text: "Under the FLSA, non-exempt hourly workers earn 1.5x their regular rate after 40 hours/week. Some states (like California) also require overtime after 8 hours in a single day." },
            { title: "Use Actual Hours, Not Standard", text: "If you regularly work 45 hours but only get paid for 40, your effective hourly rate is lower than your stated salary suggests. Enter your actual hours for an honest picture." },
            { title: "Consider Seasonal Variations", text: "Some jobs have busy seasons with heavy overtime and slow seasons with reduced hours. Calculate your annual income using your average hours across the full year for accuracy." },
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
            { step: "Choose your conversion direction", desc: "Select whether you're converting from an hourly rate to an annual salary, or from a salary to an hourly equivalent." },
            { step: "Enter your rate or salary", desc: "Input your current hourly wage or annual salary. Use your base rate before overtime." },
            { step: "Adjust hours and weeks", desc: "Set your typical hours per week and weeks worked per year. The defaults (40 hours, 52 weeks) represent a standard full-time schedule." },
            { step: "Add overtime if applicable", desc: "If you regularly work overtime, enter your weekly overtime hours and multiplier (typically 1.5x). This shows the significant impact OT has on your true annual earnings." },
            { step: "Review all pay periods", desc: "The results show your earnings broken down by hour, day, week, biweekly, monthly, and annually -- useful for budgeting or comparing job offers with different pay frequencies." },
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
            q: "How do I convert hourly pay to annual salary?",
            a: "Multiply your hourly rate by the number of hours you work per week, then multiply by the number of weeks you work per year. For a standard full-time schedule of 40 hours per week and 52 weeks per year, the formula is: hourly rate x 2,080 = annual salary. For example, $25 per hour x 2,080 hours = $52,000 per year."
          },
          {
            q: "How do I convert annual salary to hourly rate?",
            a: "Divide your annual salary by the total number of working hours in a year. For a standard full-time schedule, divide by 2,080 (40 hours x 52 weeks). For example, a $60,000 salary divided by 2,080 hours equals approximately $28.85 per hour. Adjust the hours and weeks if your schedule differs from the standard."
          },
          {
            q: "How is overtime pay calculated?",
            a: "Under the Fair Labor Standards Act (FLSA), non-exempt employees must receive at least 1.5 times their regular hourly rate for hours worked beyond 40 in a workweek. Some states like California also require daily overtime for hours beyond 8 in a single day, and double time for hours beyond 12. This calculator lets you factor in overtime hours and different multipliers to see the total impact on your annual earnings."
          },
          {
            q: "Should I account for unpaid time off when converting?",
            a: "Yes, if you are an hourly worker who does not receive paid time off, you should reduce the weeks-per-year figure to reflect actual working weeks. For example, if you take two weeks of unpaid vacation, use 50 weeks instead of 52. Salaried employees typically receive paid vacation, so the full 52 weeks applies. This calculator lets you customize both hours per week and weeks per year for accurate results."
          },
          {
            q: "What is the federal minimum wage as an annual salary?",
            a: "The federal minimum wage of $7.25 per hour equals $15,080 per year for a full-time worker at 40 hours per week, 52 weeks per year. However, many states and cities have higher minimum wages. For example, California's $16.00 minimum wage equals $33,280 annually, and Washington state's $16.28 equals $33,862. Always check your local minimum wage laws for the most current rates."
          },
          {
            q: "Is salary or hourly pay better?",
            a: "Both have advantages depending on your situation. Salaried positions often include benefits like health insurance, retirement contributions, and paid leave, but may require working beyond 40 hours without extra pay. Hourly positions provide overtime pay and schedule predictability, but may lack benefits. Compare total compensation including benefits, not just the base pay number, when evaluating job offers."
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

      <AffiliateLink
        href="https://gusto.com"
        label="Automate payroll with Gusto"
        description="Gusto handles salary calculations, tax withholding, and direct deposit for your team."
      />
    </div>
  );
}
