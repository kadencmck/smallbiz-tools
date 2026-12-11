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

let idCounter = 0;
function generateId() {
  idCounter++;
  return "emp-" + idCounter;
}

type DistributionMethod = "equal" | "hours" | "points";

interface Employee {
  id: string;
  name: string;
  role: string;
  hours: string;
  customPoints: string;
}

const DEFAULT_POINT_VALUES: Record<string, number> = {
  server: 100,
  bartender: 85,
  busser: 70,
  host: 50,
  kitchen: 30,
  barback: 50,
  runner: 60,
  other: 70,
};

const ROLE_OPTIONS = [
  { value: "server", label: "Server" },
  { value: "bartender", label: "Bartender" },
  { value: "busser", label: "Busser" },
  { value: "host", label: "Host" },
  { value: "kitchen", label: "Kitchen" },
  { value: "barback", label: "Barback" },
  { value: "runner", label: "Runner" },
  { value: "other", label: "Other" },
];

const INITIAL_EMPLOYEES: Employee[] = [
  { id: "emp-init-1", name: "", role: "server", hours: "", customPoints: "" },
  { id: "emp-init-2", name: "", role: "busser", hours: "", customPoints: "" },
];

export default function TipCalculator() {
  const [totalTips, setTotalTips] = useState<string>("");
  const [method, setMethod] = useState<DistributionMethod>("hours");
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [pointValues, setPointValues] = useState<Record<string, number>>({
    ...DEFAULT_POINT_VALUES,
  });
  const [showPointSettings, setShowPointSettings] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const tips = parseFloat(totalTips) || 0;

  function addEmployee() {
    setEmployees([
      ...employees,
      {
        id: generateId(),
        name: "",
        role: "server",
        hours: "",
        customPoints: "",
      },
    ]);
  }

  function removeEmployee(id: string) {
    if (employees.length <= 1) return;
    setEmployees(employees.filter((e) => e.id !== id));
  }

  function updateEmployee(id: string, field: keyof Employee, value: string) {
    setEmployees(
      employees.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  }

  function getPointsForEmployee(emp: Employee): number {
    if (emp.customPoints !== "") {
      return parseFloat(emp.customPoints) || 0;
    }
    return pointValues[emp.role] ?? 70;
  }

  function calculateDistribution(): {
    shares: { employee: Employee; share: number; perHour: number; points: number }[];
    totalDistributed: number;
    averagePerPerson: number;
    overallPerHour: number;
  } {
    if (tips <= 0 || employees.length === 0) {
      return {
        shares: [],
        totalDistributed: 0,
        averagePerPerson: 0,
        overallPerHour: 0,
      };
    }

    let shares: { employee: Employee; share: number; perHour: number; points: number }[] = [];

    if (method === "equal") {
      const perPerson = tips / employees.length;
      shares = employees.map((emp) => {
        const hrs = parseFloat(emp.hours) || 0;
        return {
          employee: emp,
          share: perPerson,
          perHour: hrs > 0 ? perPerson / hrs : 0,
          points: 0,
        };
      });
    } else if (method === "hours") {
      const totalHours = employees.reduce(
        (sum, emp) => sum + (parseFloat(emp.hours) || 0),
        0
      );
      shares = employees.map((emp) => {
        const hrs = parseFloat(emp.hours) || 0;
        const share = totalHours > 0 ? (hrs / totalHours) * tips : 0;
        return {
          employee: emp,
          share,
          perHour: hrs > 0 ? share / hrs : 0,
          points: 0,
        };
      });
    } else {
      // points-based: hours * point percentage
      const totalWeightedPoints = employees.reduce((sum, emp) => {
        const hrs = parseFloat(emp.hours) || 0;
        const pts = getPointsForEmployee(emp) / 100;
        return sum + hrs * pts;
      }, 0);
      shares = employees.map((emp) => {
        const hrs = parseFloat(emp.hours) || 0;
        const pts = getPointsForEmployee(emp);
        const weightedPoints = hrs * (pts / 100);
        const share =
          totalWeightedPoints > 0
            ? (weightedPoints / totalWeightedPoints) * tips
            : 0;
        return {
          employee: emp,
          share,
          perHour: hrs > 0 ? share / hrs : 0,
          points: pts,
        };
      });
    }

    const totalDistributed = shares.reduce((sum, s) => sum + s.share, 0);
    const averagePerPerson =
      employees.length > 0 ? totalDistributed / employees.length : 0;
    const totalHours = employees.reduce(
      (sum, emp) => sum + (parseFloat(emp.hours) || 0),
      0
    );
    const overallPerHour = totalHours > 0 ? totalDistributed / totalHours : 0;

    return { shares, totalDistributed, averagePerPerson, overallPerHour };
  }

  const { shares, totalDistributed, averagePerPerson, overallPerHour } =
    calculateDistribution();

  function handleCopy() {
    let text = "TIP DISTRIBUTION\n\n";
    text += `Total Tips: ${formatCurrency(tips)}\n`;
    text += `Method: ${method === "equal" ? "Equal Split" : method === "hours" ? "By Hours" : "Point-Based"}\n\n`;
    text += `${"Employee".padEnd(20)}${"Role".padEnd(14)}${"Hours".padStart(6)}${"Share".padStart(12)}${"$/Hr".padStart(10)}\n`;
    text += `${"-".repeat(62)}\n`;
    shares.forEach((s, i) => {
      const name = s.employee.name || `Employee ${i + 1}`;
      const role = ROLE_OPTIONS.find((r) => r.value === s.employee.role)?.label ?? s.employee.role;
      const hrs = parseFloat(s.employee.hours) || 0;
      text += `${name.padEnd(20)}${role.padEnd(14)}${(hrs > 0 ? hrs.toFixed(2) : "--").padStart(6)}${formatCurrency(s.share).padStart(12)}${(s.perHour > 0 ? formatCurrency(s.perHour) : "--").padStart(10)}\n`;
    });
    text += `${"-".repeat(62)}\n`;
    text += `Total: ${formatCurrency(totalDistributed)}  |  Avg: ${formatCurrency(averagePerPerson)}  |  $/Hr: ${overallPerHour > 0 ? formatCurrency(overallPerHour) : "--"}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }
  const hasResults = tips > 0 && employees.length > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Tip Pool / Tip Distribution Calculator
        </h1>
        <p className="text-[var(--muted)]">
          Calculate fair tip distributions for your restaurant or service
          business staff. Supports equal split, hours-based, and points-based
          methods. Free, no signup required.
        </p>
      </div>

      <div className="border border-[var(--border)] rounded-lg p-6 space-y-6">
        {/* Total Tips */}
        <div>
          <label className="text-sm font-medium mb-2 block">
            Total Tips Collected
          </label>
          <div className="flex items-center gap-2">
            <span className="text-lg text-[var(--muted)]">$</span>
            <input
              type="number"
              value={totalTips}
              onChange={(e) => setTotalTips(e.target.value)}
              placeholder="0.00"
              className="flex-1 border border-[var(--border)] rounded px-3 py-3 text-lg"
              min={0}
              step={0.01}
              inputMode="decimal"
            />
          </div>
          <p className="text-xs text-[var(--muted)] mt-1">
            Enter the total tip pool for the shift, day, or week
          </p>
        </div>

        {/* Distribution Method */}
        <div>
          <label className="text-sm font-medium mb-2 block">
            Distribution Method
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {[
              {
                key: "equal" as const,
                label: "Equal Split",
                desc: "Everyone gets the same amount",
              },
              {
                key: "hours" as const,
                label: "Hours-Based",
                desc: "Proportional to hours worked",
              },
              {
                key: "points" as const,
                label: "Points-Based",
                desc: "Weighted by role and hours",
              },
            ].map((m) => (
              <button
                key={m.key}
                onClick={() => setMethod(m.key)}
                className={`p-3 rounded text-left transition-colors ${
                  method === m.key
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="font-medium text-sm block">{m.label}</span>
                <span
                  className={`text-xs block mt-0.5 ${method === m.key ? "text-white/80" : "text-[var(--muted)]"}`}
                >
                  {m.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Points Configuration */}
        {method === "points" && (
          <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
            <button
              onClick={() => setShowPointSettings(!showPointSettings)}
              className="flex justify-between items-center w-full text-left"
            >
              <span className="text-sm font-medium">
                Role Point Values (% of full share)
              </span>
              <span className="text-[var(--muted)] text-sm">
                {showPointSettings ? "Hide" : "Customize"}
              </span>
            </button>
            {showPointSettings && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {ROLE_OPTIONS.map((role) => (
                  <div key={role.value}>
                    <label className="text-xs text-[var(--muted)] block mb-1">
                      {role.label}
                    </label>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={pointValues[role.value]}
                        onChange={(e) =>
                          setPointValues({
                            ...pointValues,
                            [role.value]: parseInt(e.target.value) || 0,
                          })
                        }
                        className="w-full border border-[var(--border)] rounded px-2 py-1.5 text-sm"
                        min={0}
                        max={200}
                      />
                      <span className="text-xs text-[var(--muted)]">%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!showPointSettings && (
              <div className="flex flex-wrap gap-2 mt-2">
                {ROLE_OPTIONS.map((role) => (
                  <span
                    key={role.value}
                    className="text-xs text-[var(--muted)]"
                  >
                    {role.label}: {pointValues[role.value]}%
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Employees */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-sm font-medium">Employees</label>
            <button
              onClick={addEmployee}
              className="text-sm text-[var(--accent)] hover:underline font-medium"
            >
              + Add Employee
            </button>
          </div>
          <div className="space-y-3">
            {employees.map((emp, idx) => (
              <div
                key={emp.id}
                className="border border-[var(--border)] rounded-lg p-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-3">
                    <label className="text-xs text-[var(--muted)] block mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={emp.name}
                      onChange={(e) =>
                        updateEmployee(emp.id, "name", e.target.value)
                      }
                      placeholder={`Employee ${idx + 1}`}
                      className="w-full border border-[var(--border)] rounded px-2 py-2 text-sm"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-xs text-[var(--muted)] block mb-1">
                      Role
                    </label>
                    <select
                      value={emp.role}
                      onChange={(e) =>
                        updateEmployee(emp.id, "role", e.target.value)
                      }
                      className="w-full border border-[var(--border)] rounded px-2 py-2 text-sm bg-transparent"
                    >
                      {ROLE_OPTIONS.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs text-[var(--muted)] block mb-1">
                      Hours Worked
                    </label>
                    <input
                      type="number"
                      value={emp.hours}
                      onChange={(e) =>
                        updateEmployee(emp.id, "hours", e.target.value)
                      }
                      placeholder="0"
                      className="w-full border border-[var(--border)] rounded px-2 py-2 text-sm"
                      min={0}
                      step={0.25}
                      inputMode="decimal"
                    />
                  </div>
                  {method === "points" && (
                    <div className="md:col-span-2">
                      <label className="text-xs text-[var(--muted)] block mb-1">
                        Custom Pts %
                      </label>
                      <input
                        type="number"
                        value={emp.customPoints}
                        onChange={(e) =>
                          updateEmployee(
                            emp.id,
                            "customPoints",
                            e.target.value
                          )
                        }
                        placeholder={String(pointValues[emp.role] ?? 70)}
                        className="w-full border border-[var(--border)] rounded px-2 py-2 text-sm"
                        min={0}
                        max={200}
                      />
                    </div>
                  )}
                  <div
                    className={
                      method === "points" ? "md:col-span-2" : "md:col-span-4"
                    }
                  >
                    <button
                      onClick={() => removeEmployee(emp.id)}
                      disabled={employees.length <= 1}
                      className="w-full md:w-auto px-3 py-2 text-sm text-[var(--muted)] hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        {hasResults && (
          <>
            <hr className="border-[var(--border)]" />

            {/* Distribution Table */}
            <div>
              <h3 className="text-sm font-medium mb-3">
                Tip Distribution Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border)]">
                      <th className="text-left py-2 text-[var(--muted)] font-medium">
                        Employee
                      </th>
                      <th className="text-left py-2 text-[var(--muted)] font-medium">
                        Role
                      </th>
                      <th className="text-right py-2 text-[var(--muted)] font-medium">
                        Hours
                      </th>
                      {method === "points" && (
                        <th className="text-right py-2 text-[var(--muted)] font-medium">
                          Points
                        </th>
                      )}
                      <th className="text-right py-2 text-[var(--muted)] font-medium">
                        Tip Share
                      </th>
                      <th className="text-right py-2 text-[var(--muted)] font-medium">
                        $/Hour
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {shares.map((s, i) => {
                      const displayName =
                        s.employee.name || `Employee ${i + 1}`;
                      const roleLabel =
                        ROLE_OPTIONS.find((r) => r.value === s.employee.role)
                          ?.label ?? s.employee.role;
                      const hrs = parseFloat(s.employee.hours) || 0;
                      return (
                        <tr
                          key={s.employee.id}
                          className="border-b border-[var(--border)]"
                        >
                          <td className="py-2 font-medium">{displayName}</td>
                          <td className="py-2 text-[var(--muted)]">
                            {roleLabel}
                          </td>
                          <td className="py-2 text-right">
                            {hrs > 0 ? hrs.toFixed(2) : "--"}
                          </td>
                          {method === "points" && (
                            <td className="py-2 text-right text-[var(--muted)]">
                              {s.points}%
                            </td>
                          )}
                          <td className="py-2 text-right font-medium">
                            {formatCurrency(s.share)}
                          </td>
                          <td className="py-2 text-right text-[var(--muted)]">
                            {s.perHour > 0
                              ? formatCurrency(s.perHour)
                              : "--"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-[var(--surface)] rounded-lg p-4 text-center">
                <p className="text-xs text-[var(--muted)] mb-1">
                  Total Distributed
                </p>
                <p className="text-xl font-bold text-[var(--accent)]">
                  {formatCurrency(totalDistributed)}
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded-lg p-4 text-center">
                <p className="text-xs text-[var(--muted)] mb-1">
                  Average Per Person
                </p>
                <p className="text-xl font-bold">
                  {formatCurrency(averagePerPerson)}
                </p>
              </div>
              <div className="bg-[var(--surface)] rounded-lg p-4 text-center">
                <p className="text-xs text-[var(--muted)] mb-1">
                  Tip Rate Per Hour
                </p>
                <p className="text-xl font-bold">
                  {overallPerHour > 0
                    ? formatCurrency(overallPerHour)
                    : "--"}
                </p>
              </div>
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
          </>
        )}
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How Tip Pooling Works: A Guide for Restaurant Owners
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Tip pooling is the practice of collecting all or a portion of tips
          earned during a shift and redistributing them among eligible
          employees. For restaurant and service business owners, tip pooling
          can promote teamwork, reduce pay disparities between front-of-house
          and back-of-house staff, and simplify payroll. Federal law under the
          Fair Labor Standards Act (FLSA) allows tip pooling as long as the
          employer does not retain any portion of the tips and only eligible
          employees participate. Managers and supervisors generally cannot
          participate in tip pools.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Common Tip Distribution Methods
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The three most common approaches are equal split, hours-based, and
          points-based distribution. An equal split divides the total pool
          evenly among all participating employees regardless of hours or role.
          Hours-based distribution allocates tips proportionally to each
          employee&apos;s hours worked, rewarding those who worked longer
          shifts. Points-based systems assign different point values to roles
          based on their level of customer interaction and responsibility,
          then factor in hours worked. For example, a server might receive
          100% of a point share while a busser receives 70%, reflecting the
          different levels of direct service involved.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Choosing the Right Method for Your Business
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The best distribution method depends on your restaurant&apos;s
          structure and culture. Equal splits work well for small teams where
          everyone contributes equally. Hours-based is the most transparent
          and easiest to explain to staff. Points-based systems offer the
          most flexibility and fairness when you have employees in different
          roles with different levels of customer-facing responsibility.
          Many restaurant owners use a points system because it balances
          rewarding servers who generate the tips with compensating support
          staff who make service possible. Whichever method you choose,
          document it in writing, share it with all employees, and apply
          it consistently.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">
          Tips &amp; Best Practices for Restaurant Owners
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: "Put Your Tip Policy in Writing",
              text: "Document your tip pooling method, eligible roles, and distribution schedule. Have every employee sign an acknowledgment. This protects you legally and prevents disputes.",
            },
            {
              title: "Managers Cannot Participate in Tip Pools",
              text: "Under federal law (FLSA), managers and supervisors are excluded from tip pools. Some states have additional restrictions. Check your state labor laws before setting up your pool.",
            },
            {
              title: "Track Hours Accurately for Fair Distribution",
              text: "If using hours-based or points-based distribution, accurate time tracking is essential. Use your POS system or a time clock app to avoid disputes over hours worked.",
            },
            {
              title: "Consider a Points System for Mixed Roles",
              text: "When your team includes servers, bussers, hosts, and bartenders, a points system ensures fair compensation. Servers who interact directly with guests earn a higher share while support staff still benefit.",
            },
            {
              title: "Distribute Tips Promptly and Consistently",
              text: "Pay out tips at the same time every shift or pay period. Consistency builds trust with your team. Many states require tips to be paid out by the next regular payday.",
            },
            {
              title: "Review and Adjust Point Values Periodically",
              text: "As your business evolves and roles change, revisit your point allocations. Gather feedback from staff to ensure the distribution feels fair and keeps morale high across all positions.",
            },
          ].map((tip, i) => (
            <div
              key={i}
              className="border border-[var(--border)] rounded-lg p-4"
            >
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
            {
              step: "Enter total tips collected",
              desc: "Input the total tip pool amount for the shift, day, or week. This is the full amount to be distributed among your team.",
            },
            {
              step: "Choose a distribution method",
              desc: "Select Equal Split for even distribution, Hours-Based to pay proportionally by time worked, or Points-Based to weight by role and hours.",
            },
            {
              step: "Add your employees",
              desc: "Enter each employee's name, select their role (Server, Bartender, Busser, Host, Kitchen, Barback, Runner, or Other), and input their hours worked for the period.",
            },
            {
              step: "Customize point values (optional)",
              desc: "In Points-Based mode, click Customize to adjust the default point percentages for each role. You can also override points per employee using the Custom Pts field.",
            },
            {
              step: "Review the breakdown table",
              desc: "Check the distribution table to see each employee's name, role, hours, point value (if applicable), tip share amount, and effective dollars per hour.",
            },
            {
              step: "Use summary cards to verify totals",
              desc: "The summary shows total distributed, average per person, and overall tip rate per hour. Confirm the total matches your tip pool before paying out.",
            },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">
                {i + 1}
              </span>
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
        <h2 className="text-2xl font-semibold mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {[
            {
              q: "Is tip pooling legal?",
              a: "Yes, tip pooling is legal under federal law (the Fair Labor Standards Act) as long as the employer does not keep any portion of the tips and only eligible employees participate. The 2018 amendments to the FLSA expanded tip pooling to include back-of-house employees like cooks and dishwashers, provided the employer pays the full minimum wage (not a tipped minimum wage) to all employees in the pool. However, state laws vary significantly, so check your state's specific regulations.",
            },
            {
              q: "Can managers participate in a tip pool?",
              a: "No. Under federal law, managers and supervisors are prohibited from participating in tip pools. This applies to anyone with authority to hire, fire, direct, or discipline employees. If a manager also performs tipped duties (like a working manager who serves tables), the law still generally excludes them. Violating this rule can result in lawsuits and penalties, so err on the side of caution and keep managers out of the pool entirely.",
            },
            {
              q: "What is the difference between tip pooling and tip sharing?",
              a: "Tip pooling collects all tips into a central pool and redistributes them according to a formula (like this calculator provides). Tip sharing is when individual servers voluntarily give a percentage of their tips to support staff like bussers or bartenders, often called a 'tip out.' Tip pooling is managed by the employer with a formal policy, while tip sharing is typically less structured. Both are legal, but tip pooling gives the owner more control over fair distribution.",
            },
            {
              q: "How do points-based tip systems work?",
              a: "In a points-based system, each role is assigned a point value that represents their share relative to others. For example, servers might get 100 points per hour (full share), bartenders 85, bussers 70, and hosts 50. Each employee's total points equal their point value multiplied by hours worked. Tips are then distributed proportionally based on each employee's total points divided by the total points of all employees. This method is considered the fairest because it accounts for both time worked and the nature of each role.",
            },
            {
              q: "How often should I distribute pooled tips?",
              a: "Most restaurants distribute pooled tips at the end of each shift or at the end of each day. Some distribute weekly, especially if tips are paid through payroll. Many states have laws requiring tips to be paid out promptly, often by the next regular payday. Daily distribution is preferred by most employees because they can take cash home each night, but weekly distribution through payroll makes record-keeping easier for tax purposes.",
            },
            {
              q: "Do I need to report pooled tips for tax purposes?",
              a: "Yes. All tips, whether pooled or not, are taxable income. As an employer, you are responsible for collecting employee tip reports and withholding income tax and FICA taxes on reported tips. Employees must report all tips to you by the 10th of the month following the month they received them. You should keep detailed records of your tip pooling calculations. Many POS systems can help automate this process and generate the reports you need for payroll and tax compliance.",
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 shrink-0 text-[var(--muted)]">
                  {openFaq === i ? "\u2212" : "+"}
                </span>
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

      <AffiliateLink
        href="https://squareup.com"
        label="Accept tips with Square"
        description="Square's POS system makes it easy to accept tips, split bills, and manage payments for your business."
      />
    </div>
  );
}
