"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const FULL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

const PRESET_SHIFTS = [
  { label: "9:00 AM - 5:00 PM", start: "09:00", end: "17:00" },
  { label: "8:00 AM - 4:00 PM", start: "08:00", end: "16:00" },
  { label: "6:00 AM - 2:00 PM", start: "06:00", end: "14:00" },
  { label: "2:00 PM - 10:00 PM", start: "14:00", end: "22:00" },
  { label: "10:00 PM - 6:00 AM", start: "22:00", end: "06:00" },
  { label: "7:00 AM - 3:00 PM", start: "07:00", end: "15:00" },
  { label: "3:00 PM - 11:00 PM", start: "15:00", end: "23:00" },
  { label: "OFF", start: "", end: "" },
];

type Shift = {
  start: string; // "HH:MM" 24h or ""
  end: string;   // "HH:MM" 24h or ""
  isOff: boolean;
};

type Employee = {
  id: string;
  name: string;
  shifts: Record<string, Shift>; // key is day index "0"-"6"
};

let idCounter = 0;
function generateId(): string {
  idCounter++;
  return "emp-" + idCounter;
}

function emptyShift(): Shift {
  return { start: "", end: "", isOff: false };
}

function createEmployee(name: string): Employee {
  const shifts: Record<string, Shift> = {};
  for (let i = 0; i < 7; i++) {
    shifts[String(i)] = emptyShift();
  }
  return { id: generateId(), name, shifts };
}

function formatTime24to12(time24: string): string {
  if (!time24) return "";
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const m = mStr || "00";
  const ampm = h >= 12 ? "PM" : "AM";
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${m} ${ampm}`;
}

function calculateShiftHours(shift: Shift): number {
  if (shift.isOff || !shift.start || !shift.end) return 0;
  const [sh, sm] = shift.start.split(":").map(Number);
  const [eh, em] = shift.end.split(":").map(Number);
  let startMin = sh * 60 + sm;
  let endMin = eh * 60 + em;
  // Handle overnight shifts
  if (endMin <= startMin) {
    endMin += 24 * 60;
  }
  return (endMin - startMin) / 60;
}

function getEmployeeTotalHours(emp: Employee): number {
  let total = 0;
  for (let i = 0; i < 7; i++) {
    total += calculateShiftHours(emp.shifts[String(i)]);
  }
  return total;
}

function getShiftDisplay(shift: Shift): string {
  if (shift.isOff) return "OFF";
  if (!shift.start || !shift.end) return "";
  return `${formatTime24to12(shift.start)} - ${formatTime24to12(shift.end)}`;
}

function getMonday(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}

function formatDateHeader(mondayStr: string, dayIndex: number): string {
  if (!mondayStr) return DAYS[dayIndex];
  const d = new Date(mondayStr + "T00:00:00");
  d.setDate(d.getDate() + dayIndex);
  const month = d.getMonth() + 1;
  const date = d.getDate();
  return `${DAYS[dayIndex]} ${month}/${date}`;
}

const scheduleFaqs = [
  {
    q: "How many hours can an employee work per week before overtime applies?",
    a: "Under the federal Fair Labor Standards Act (FLSA), non-exempt employees are entitled to overtime pay at 1.5 times their regular rate for any hours worked over 40 in a workweek. Some states have additional daily overtime rules. For example, California requires overtime after 8 hours in a single day and double time after 12 hours. Always check both federal and state labor laws for your location.",
  },
  {
    q: "Am I required to give employees a break during their shift?",
    a: "Federal law does not require meal or rest breaks, but most states have their own requirements. Many states mandate a 30-minute unpaid meal break for shifts over 5 or 6 hours, and some require 10-minute paid rest breaks for every 4 hours worked. Check your state labor department website for specific break requirements that apply to your business.",
  },
  {
    q: "How far in advance should I post the employee schedule?",
    a: "Best practice is to post schedules at least 2 weeks in advance so employees can plan their personal lives. Some cities and states have predictive scheduling laws that require 7 to 14 days advance notice, with penalties for last-minute changes. Industries like retail and food service are most commonly affected by these laws. Even without legal requirements, consistent advance scheduling reduces no-shows and improves morale.",
  },
  {
    q: "What is the best way to handle shift swaps between employees?",
    a: "Establish a clear shift swap policy in your employee handbook. Require all swaps to be approved by a manager before they take effect. This protects you from liability issues such as overtime violations or minor labor law conflicts. Many businesses use a written swap request form or a shared communication channel. Always update the official schedule after approving a swap.",
  },
  {
    q: "How do I schedule employees fairly to avoid favoritism complaints?",
    a: "Rotate desirable and undesirable shifts (weekends, holidays, closing shifts) evenly among qualified staff. Use a consistent system such as seniority-based rotation or a round-robin approach. Document your scheduling criteria so employees understand how decisions are made. Transparency is the best defense against favoritism claims. Allow employees to state preferences, but make final decisions based on business needs and fair distribution.",
  },
  {
    q: "Can I require employees to be on call without paying them?",
    a: "It depends on how restricted the employee is during on-call time. If an employee must stay at or near the workplace and cannot use the time for personal activities, that time is generally considered compensable work time under the FLSA. If the employee is free to go about their normal activities and simply needs to be reachable, on-call time is typically not compensable. State laws may vary, so consult your state labor department or an employment attorney for guidance.",
  },
];

export default function EmployeeScheduleMaker() {
  const [businessName, setBusinessName] = useState("");
  const [weekOf, setWeekOf] = useState("");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [newEmpName, setNewEmpName] = useState("");
  const [editingCell, setEditingCell] = useState<{ empId: string; dayIdx: number } | null>(null);
  const [cellStart, setCellStart] = useState("");
  const [cellEnd, setCellEnd] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const scheduleRef = useRef<HTMLDivElement>(null);

  // Initialize date on client only
  useEffect(() => {
    const today = new Date();
    const monday = getMonday(today.toISOString().split("T")[0]);
    setWeekOf(monday);
  }, []);

  const handleWeekChange = useCallback((dateStr: string) => {
    const monday = getMonday(dateStr);
    setWeekOf(monday);
  }, []);

  const addEmployee = useCallback(() => {
    const trimmed = newEmpName.trim();
    if (!trimmed) return;
    setEmployees((prev) => [...prev, createEmployee(trimmed)]);
    setNewEmpName("");
  }, [newEmpName]);

  const removeEmployee = useCallback((id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    if (editingCell?.empId === id) setEditingCell(null);
  }, [editingCell]);

  const openCellEditor = useCallback((empId: string, dayIdx: number) => {
    const emp = employees.find((e) => e.id === empId);
    if (!emp) return;
    const shift = emp.shifts[String(dayIdx)];
    setCellStart(shift.isOff ? "" : shift.start);
    setCellEnd(shift.isOff ? "" : shift.end);
    setEditingCell({ empId, dayIdx });
  }, [employees]);

  const applyShift = useCallback((start: string, end: string, isOff: boolean) => {
    if (!editingCell) return;
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== editingCell.empId) return emp;
        const newShifts = { ...emp.shifts };
        newShifts[String(editingCell.dayIdx)] = { start: isOff ? "" : start, end: isOff ? "" : end, isOff };
        return { ...emp, shifts: newShifts };
      })
    );
    setEditingCell(null);
  }, [editingCell]);

  const applyPreset = useCallback((preset: typeof PRESET_SHIFTS[number]) => {
    if (preset.label === "OFF") {
      applyShift("", "", true);
    } else {
      applyShift(preset.start, preset.end, false);
    }
  }, [applyShift]);

  const quickFillAll = useCallback((mode: "fullweek" | "weekdays" | "clear") => {
    setEmployees((prev) =>
      prev.map((emp) => {
        const newShifts: Record<string, Shift> = {};
        for (let i = 0; i < 7; i++) {
          if (mode === "clear") {
            newShifts[String(i)] = emptyShift();
          } else if (mode === "fullweek") {
            newShifts[String(i)] = { start: "09:00", end: "17:00", isOff: false };
          } else if (mode === "weekdays") {
            if (i < 5) {
              newShifts[String(i)] = { start: "09:00", end: "17:00", isOff: false };
            } else {
              newShifts[String(i)] = { start: "", end: "", isOff: true };
            }
          }
        }
        return { ...emp, shifts: newShifts };
      })
    );
  }, []);

  const handlePrint = useCallback(() => {
    const el = scheduleRef.current;
    if (!el) return;
    const printWin = window.open("", "_blank");
    if (!printWin) return;
    printWin.document.write(`
      <!DOCTYPE html>
      <html><head><title>Schedule - ${businessName || "Employee Schedule"}</title>
      <style>
        body { margin: 20px; font-family: system-ui, -apple-system, sans-serif; }
        h2 { margin: 0 0 4px; }
        p { margin: 0 0 16px; color: #666; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th, td { border: 1px solid #ccc; padding: 6px 8px; text-align: center; }
        th { background: #f5f5f5; font-weight: 600; }
        td:first-child, th:first-child { text-align: left; font-weight: 600; }
        .off { color: #999; font-style: italic; }
        .summary-row td { background: #f9f9f9; font-weight: 600; }
        @media print { body { margin: 10px; } }
      </style>
      </head><body>
        ${el.querySelector(".print-content")?.innerHTML || el.innerHTML}
      </body></html>
    `);
    printWin.document.close();
    printWin.focus();
    printWin.print();
  }, [businessName]);

  const handleCopy = useCallback(() => {
    if (employees.length === 0) return;
    const header = businessName ? `${businessName} - ` : "";
    const weekLabel = weekOf ? `Week of ${weekOf}` : "Weekly Schedule";
    let text = `${header}${weekLabel}\n\n`;

    const colWidths = [16, ...DAYS.map(() => 22)];
    const divider = colWidths.map((w) => "-".repeat(w)).join("+") + "\n";

    // Header row
    text += "Employee".padEnd(colWidths[0]);
    DAYS.forEach((d, i) => {
      const label = weekOf ? formatDateHeader(weekOf, i) : d;
      text += "|" + label.padEnd(colWidths[i + 1]);
    });
    text += "|Hours\n" + divider;

    // Employee rows
    employees.forEach((emp) => {
      text += emp.name.padEnd(colWidths[0]);
      for (let i = 0; i < 7; i++) {
        const display = getShiftDisplay(emp.shifts[String(i)]) || "-";
        text += "|" + display.padEnd(colWidths[i + 1]);
      }
      text += "|" + getEmployeeTotalHours(emp).toFixed(1) + "\n";
    });

    text += divider;

    // Headcount row
    text += "Headcount".padEnd(colWidths[0]);
    let totalWeeklyHours = 0;
    for (let i = 0; i < 7; i++) {
      let count = 0;
      employees.forEach((emp) => {
        const shift = emp.shifts[String(i)];
        if (!shift.isOff && shift.start && shift.end) count++;
      });
      text += "|" + String(count).padEnd(colWidths[i + 1]);
    }
    employees.forEach((emp) => { totalWeeklyHours += getEmployeeTotalHours(emp); });
    text += "|" + totalWeeklyHours.toFixed(1) + "\n";

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [employees, businessName, weekOf]);

  // Compute summary stats
  const dayCounts: number[] = [];
  const dayHours: number[] = [];
  let totalWeeklyHours = 0;
  for (let i = 0; i < 7; i++) {
    let count = 0;
    let hours = 0;
    employees.forEach((emp) => {
      const shift = emp.shifts[String(i)];
      if (!shift.isOff && shift.start && shift.end) {
        count++;
        hours += calculateShiftHours(shift);
      }
    });
    dayCounts.push(count);
    dayHours.push(hours);
  }
  employees.forEach((emp) => { totalWeeklyHours += getEmployeeTotalHours(emp); });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Employee Schedule Maker</h1>
        <p className="text-[var(--muted)]">
          Build a weekly employee work schedule. Add employees, assign shifts for each day, and see total hours at a glance. Print or copy when done.
        </p>
      </div>

      {/* Top Controls */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm text-[var(--muted)] mb-1 block">Business Name (optional)</label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Acme Coffee Shop"
            className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm text-[var(--muted)] mb-1 block">Week Starting (Monday)</label>
          <input
            type="date"
            value={weekOf}
            onChange={(e) => handleWeekChange(e.target.value)}
            className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Add Employee */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newEmpName}
          onChange={(e) => setNewEmpName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") addEmployee(); }}
          placeholder="Employee name"
          className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
        />
        <button
          onClick={addEmployee}
          className="px-4 py-2 bg-[var(--accent)] text-white rounded hover:bg-[var(--accent-hover)] transition-colors text-sm font-medium"
        >
          Add Employee
        </button>
      </div>

      {/* Quick Fill Presets */}
      {employees.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-sm text-[var(--muted)] self-center mr-1">Quick fill all:</span>
          <button
            onClick={() => quickFillAll("fullweek")}
            className="px-3 py-1.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
          >
            Full Week 9-5
          </button>
          <button
            onClick={() => quickFillAll("weekdays")}
            className="px-3 py-1.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
          >
            Weekdays Only
          </button>
          <button
            onClick={() => quickFillAll("clear")}
            className="px-3 py-1.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Schedule Grid */}
      <div ref={scheduleRef} className="mb-6">
        <div className="print-content">
          {businessName && <h2 style={{ margin: "0 0 4px" }}>{businessName}</h2>}
          {weekOf && <p style={{ margin: "0 0 12px", color: "#666" }}>Week of {weekOf}</p>}

          {employees.length === 0 ? (
            <div className="border border-[var(--border)] rounded-lg p-12 text-center text-[var(--muted)]">
              <p className="text-lg mb-2">No employees added yet</p>
              <p className="text-sm">Enter a name above and click &quot;Add Employee&quot; to start building your schedule.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm" style={{ minWidth: 800 }}>
                <thead>
                  <tr>
                    <th
                      className="border border-[var(--border)] px-3 py-2 text-left font-semibold"
                      style={{ background: "var(--surface)", minWidth: 140 }}
                    >
                      Employee
                    </th>
                    {DAYS.map((day, i) => (
                      <th
                        key={day}
                        className="border border-[var(--border)] px-2 py-2 text-center font-semibold"
                        style={{ background: "var(--surface)", minWidth: 110 }}
                      >
                        {weekOf ? formatDateHeader(weekOf, i) : day}
                      </th>
                    ))}
                    <th
                      className="border border-[var(--border)] px-2 py-2 text-center font-semibold"
                      style={{ background: "var(--surface)", minWidth: 70 }}
                    >
                      Hours
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => {
                    const empHours = getEmployeeTotalHours(emp);
                    return (
                      <tr key={emp.id}>
                        <td className="border border-[var(--border)] px-3 py-2 font-medium">
                          <div className="flex items-center justify-between gap-2">
                            <span>{emp.name}</span>
                            <button
                              onClick={() => removeEmployee(emp.id)}
                              className="text-[var(--muted)] hover:text-red-500 transition-colors text-lg leading-none flex-shrink-0 no-print"
                              title="Remove employee"
                            >
                              &times;
                            </button>
                          </div>
                        </td>
                        {DAYS.map((_, dayIdx) => {
                          const shift = emp.shifts[String(dayIdx)];
                          const display = getShiftDisplay(shift);
                          const isEditing = editingCell?.empId === emp.id && editingCell?.dayIdx === dayIdx;
                          return (
                            <td
                              key={dayIdx}
                              className="border border-[var(--border)] px-1 py-1 text-center relative"
                              style={{ verticalAlign: "top" }}
                            >
                              {isEditing ? (
                                <div
                                  className="p-2 space-y-2"
                                  style={{ background: "var(--surface)", borderRadius: 4, minWidth: 160 }}
                                >
                                  <div className="text-xs font-medium text-left mb-1">{FULL_DAYS[dayIdx]}</div>
                                  <div className="grid grid-cols-2 gap-1">
                                    <div>
                                      <label className="text-xs text-[var(--muted)] block">Start</label>
                                      <input
                                        type="time"
                                        value={cellStart}
                                        onChange={(e) => setCellStart(e.target.value)}
                                        className="w-full border border-[var(--border)] rounded px-1 py-0.5 text-xs"
                                      />
                                    </div>
                                    <div>
                                      <label className="text-xs text-[var(--muted)] block">End</label>
                                      <input
                                        type="time"
                                        value={cellEnd}
                                        onChange={(e) => setCellEnd(e.target.value)}
                                        className="w-full border border-[var(--border)] rounded px-1 py-0.5 text-xs"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex gap-1">
                                    <button
                                      onClick={() => applyShift(cellStart, cellEnd, false)}
                                      className="flex-1 px-2 py-1 bg-[var(--accent)] text-white rounded text-xs hover:bg-[var(--accent-hover)] transition-colors"
                                    >
                                      Set
                                    </button>
                                    <button
                                      onClick={() => applyShift("", "", true)}
                                      className="px-2 py-1 border border-[var(--border)] rounded text-xs hover:bg-[var(--surface)] transition-colors"
                                    >
                                      OFF
                                    </button>
                                    <button
                                      onClick={() => setEditingCell(null)}
                                      className="px-2 py-1 border border-[var(--border)] rounded text-xs hover:bg-[var(--surface)] transition-colors"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                  <div className="border-t border-[var(--border)] pt-1">
                                    <div className="text-xs text-[var(--muted)] mb-1">Presets:</div>
                                    <div className="flex flex-wrap gap-1">
                                      {PRESET_SHIFTS.map((p) => (
                                        <button
                                          key={p.label}
                                          onClick={() => applyPreset(p)}
                                          className="px-1.5 py-0.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--accent)] hover:text-white transition-colors"
                                        >
                                          {p.label}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  onClick={() => openCellEditor(emp.id, dayIdx)}
                                  className="w-full h-full min-h-[40px] flex items-center justify-center px-1 py-1 rounded hover:bg-[var(--surface)] transition-colors text-xs no-print-hover"
                                  title={`Set shift for ${emp.name} on ${FULL_DAYS[dayIdx]}`}
                                >
                                  {display ? (
                                    <span style={{ color: shift.isOff ? "var(--muted)" : "var(--foreground)", fontStyle: shift.isOff ? "italic" : "normal" }}>
                                      {display}
                                    </span>
                                  ) : (
                                    <span style={{ color: "var(--muted)" }}>+</span>
                                  )}
                                </button>
                              )}
                            </td>
                          );
                        })}
                        <td
                          className="border border-[var(--border)] px-2 py-2 text-center font-semibold"
                          style={{ background: empHours > 40 ? "#fef2f2" : undefined, color: empHours > 40 ? "#dc2626" : undefined }}
                        >
                          {empHours > 0 ? empHours.toFixed(1) : "-"}
                          {empHours > 40 && <div className="text-xs font-normal">OT</div>}
                        </td>
                      </tr>
                    );
                  })}

                  {/* Summary Row: Headcount */}
                  <tr>
                    <td
                      className="border border-[var(--border)] px-3 py-2 font-semibold"
                      style={{ background: "var(--surface)" }}
                    >
                      Headcount
                    </td>
                    {DAYS.map((_, i) => (
                      <td
                        key={i}
                        className="border border-[var(--border)] px-2 py-2 text-center font-semibold"
                        style={{ background: "var(--surface)" }}
                      >
                        {dayCounts[i]}
                      </td>
                    ))}
                    <td
                      className="border border-[var(--border)] px-2 py-2 text-center font-bold"
                      style={{ background: "var(--surface)" }}
                    >
                      {totalWeeklyHours > 0 ? totalWeeklyHours.toFixed(1) : "-"}
                    </td>
                  </tr>

                  {/* Summary Row: Day Hours */}
                  <tr>
                    <td
                      className="border border-[var(--border)] px-3 py-2 font-semibold text-sm"
                      style={{ background: "var(--surface)" }}
                    >
                      Day Hours
                    </td>
                    {DAYS.map((_, i) => (
                      <td
                        key={i}
                        className="border border-[var(--border)] px-2 py-2 text-center text-sm"
                        style={{ background: "var(--surface)" }}
                      >
                        {dayHours[i] > 0 ? dayHours[i].toFixed(1) : "-"}
                      </td>
                    ))}
                    <td
                      className="border border-[var(--border)] px-2 py-2 text-center"
                      style={{ background: "var(--surface)" }}
                    >
                      Total
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      {employees.length > 0 && (
        <div className="flex gap-3 mb-8">
          <button
            onClick={handlePrint}
            className="flex-1 px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
          >
            Print Schedule
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-3 border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
          >
            {copied ? "Copied!" : "Copy as Text"}
          </button>
        </div>
      )}

      <AdPlaceholder size="rectangle" />

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Free Employee Schedule Maker for Small Businesses
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Creating a clear, organized employee schedule is one of the most important operational tasks for any small business. Whether you manage a retail store, restaurant, medical office, or service business, having a reliable weekly schedule prevents understaffing, reduces overtime costs, and keeps your team informed and accountable. This free employee schedule maker lets you build a complete weekly work schedule in minutes without any sign-up or software to install.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why a Visual Schedule Grid Matters</h3>
        <p className="text-[var(--muted)] mb-4">
          A visual grid format with employees as rows and days as columns is the most intuitive way to plan and communicate a work schedule. Everyone can see at a glance who is working, when their shift starts and ends, and which days they have off. The headcount row shows daily staffing levels, making it easy to spot days that are over or understaffed. The total hours column helps you monitor overtime risk before it becomes a payroll surprise.
        </p>
        <h3 className="text-lg font-semibold mb-2">Managing Overtime and Labor Costs</h3>
        <p className="text-[var(--muted)] mb-4">
          Overtime pay at 1.5 times the regular rate can quickly erode profit margins. This schedule maker automatically calculates weekly hours per employee and flags anyone over 40 hours. By catching overtime before the week starts, you can reassign shifts and keep labor costs under control. For businesses in states with daily overtime rules, pay attention to individual shift lengths as well.
        </p>
        <h3 className="text-lg font-semibold mb-2">Tips for Overnight and Split Shifts</h3>
        <p className="text-[var(--muted)] mb-4">
          If your business runs overnight shifts such as 10:00 PM to 6:00 AM, this tool handles that automatically. When the end time is earlier than the start time, it calculates the hours correctly by assuming the shift crosses midnight. For split shifts, enter each portion as a separate entry or combine the total hours manually. Always ensure split shift policies comply with your state labor laws, as some states require a split shift premium.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Post Schedules Early", text: "Give employees at least two weeks notice for upcoming schedules. Predictable scheduling improves morale, reduces no-shows, and may be legally required in your city or state." },
            { title: "Track Overtime Proactively", text: "Review total hours per employee before finalizing the schedule. It is cheaper to redistribute shifts than to pay overtime. This tool highlights employees over 40 hours in red." },
            { title: "Build in Coverage Buffers", text: "Schedule one or two extra staff during your busiest periods. If someone calls out sick, you have backup without scrambling. Use the headcount row to verify daily staffing levels." },
            { title: "Rotate Undesirable Shifts", text: "Weekend, holiday, and closing shifts should be rotated fairly among all qualified employees. A transparent rotation system prevents favoritism complaints and builds team trust." },
            { title: "Document Your Scheduling Policy", text: "Include scheduling rules in your employee handbook: how far in advance schedules are posted, the process for shift swaps, and consequences for no-shows. Clear policies reduce disputes." },
            { title: "Use Consistent Shift Patterns", text: "Standardized shift times like 9-5, 6-2, and 2-10 simplify scheduling and make handoffs smoother. The preset shift buttons in this tool are designed around common patterns used across industries." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Set the week and business name", desc: "Choose the week start date using the date picker. The tool automatically snaps to Monday. Optionally enter your business name, which appears on the printed schedule." },
            { step: "Add your employees", desc: "Type each employee name and click Add Employee or press Enter. Add as many employees as you need. Remove anyone with the X button on their row." },
            { step: "Assign shifts for each day", desc: "Click any cell in the schedule grid to open the shift editor. Enter custom start and end times, pick a preset shift like 9-5 or 6-2, or mark the day as OFF." },
            { step: "Review hours and headcount", desc: "Check the Hours column for each employee's total weekly hours. The Headcount row shows how many people are scheduled each day. Employees over 40 hours are flagged in red." },
            { step: "Print or copy the schedule", desc: "Click Print Schedule to open a clean printable version. Click Copy as Text to paste the schedule into an email, message, or document." },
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
          {scheduleFaqs.map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--surface)] transition-colors"
              >
                <span className="font-medium text-sm pr-4">{faq.q}</span>
                <span className="text-[var(--muted)] flex-shrink-0">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)]">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.canva.com"
        label="Design a full logo with Canva"
        description="Take your text logo further with Canva's drag-and-drop design tools, icons, and brand kit."
      />
    </div>
  );
}
