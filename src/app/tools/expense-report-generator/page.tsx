"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const CATEGORIES = [
  "Travel",
  "Meals",
  "Lodging",
  "Transportation",
  "Office Supplies",
  "Other",
] as const;

interface ExpenseItem {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: string;
}

let nextId = 1;

export default function ExpenseReportGenerator() {
  const [employeeName, setEmployeeName] = useState("");
  const [department, setDepartment] = useState("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const [purpose, setPurpose] = useState("");
  const [items, setItems] = useState<ExpenseItem[]>([
    { id: nextId++, date: "", description: "", category: "Travel", amount: "" },
  ]);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const firstDay = `${yyyy}-${mm}-01`;
    const dd = String(today.getDate()).padStart(2, "0");
    setPeriodStart(firstDay);
    setPeriodEnd(`${yyyy}-${mm}-${dd}`);
  }, []);

  function addItem() {
    setItems([
      ...items,
      { id: nextId++, date: "", description: "", category: "Travel", amount: "" },
    ]);
  }

  function removeItem(id: number) {
    if (items.length <= 1) return;
    setItems(items.filter((item) => item.id !== id));
  }

  function updateItem(id: number, field: keyof ExpenseItem, value: string) {
    setItems(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  const total = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

  const categoryTotals = items.reduce<Record<string, number>>((acc, item) => {
    const amt = parseFloat(item.amount) || 0;
    if (amt > 0) {
      acc[item.category] = (acc[item.category] || 0) + amt;
    }
    return acc;
  }, {});

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  function formatDate(dateStr: string): string {
    if (!dateStr) return "";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  function handlePrint() {
    window.print();
  }

  function handleCopy() {
    const emp = employeeName || "[Employee Name]";
    const dept = department || "[Department]";
    let text = `EXPENSE REPORT\n\n`;
    text += `Employee: ${emp}\nDepartment: ${dept}\n`;
    text += `Period: ${formatDate(periodStart) || "[Start]"} - ${formatDate(periodEnd) || "[End]"}\n`;
    if (purpose) text += `Purpose: ${purpose}\n`;
    text += `\n${"Date".padEnd(14)}${"Description".padEnd(30)}${"Category".padEnd(18)}${"Amount".padStart(10)}\n`;
    text += `${"-".repeat(72)}\n`;
    items.forEach((item) => {
      const d = formatDate(item.date) || "[Date]";
      const desc = item.description || "[Description]";
      const cat = item.category;
      const amt = formatCurrency(parseFloat(item.amount) || 0);
      text += `${d.padEnd(14)}${desc.padEnd(30)}${cat.padEnd(18)}${amt.padStart(10)}\n`;
    });
    text += `${"-".repeat(72)}\n`;
    text += `${"TOTAL".padEnd(62)}${formatCurrency(total).padStart(10)}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Expense Report Generator</h1>
        <p className="text-[var(--muted)]">
          Create a professional expense report with categorized line items. Add expenses,
          track totals by category, and print or save as PDF.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Report Info</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Employee Name</label>
                <input
                  type="text"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  placeholder="e.g. Jane Smith"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. Sales"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--muted)]">Period Start</label>
                  <input
                    type="date"
                    value={periodStart}
                    onChange={(e) => setPeriodStart(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">Period End</label>
                  <input
                    type="date"
                    value={periodEnd}
                    onChange={(e) => setPeriodEnd(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Purpose / Trip Description</label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Q4 Sales Conference in Chicago"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Expenses</legend>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={item.id} className="border border-[var(--border)] rounded p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-[var(--muted)]">
                      Expense #{index + 1}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      disabled={items.length <= 1}
                      className="text-xs text-red-400 hover:text-red-600 disabled:opacity-30"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-[var(--muted)]">Date</label>
                      <input
                        type="date"
                        value={item.date}
                        onChange={(e) => updateItem(item.id, "date", e.target.value)}
                        className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--muted)]">Category</label>
                      <select
                        value={item.category}
                        onChange={(e) => updateItem(item.id, "category", e.target.value)}
                        className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[var(--muted)]">Description</label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, "description", e.target.value)}
                      placeholder="e.g. Flight to Chicago O'Hare"
                      className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--muted)]">Amount</label>
                    <div className="flex items-center gap-1">
                      <span className="text-[var(--muted)] text-sm">$</span>
                      <input
                        type="number"
                        value={item.amount}
                        onChange={(e) => updateItem(item.id, "amount", e.target.value)}
                        placeholder="0.00"
                        min={0}
                        step={0.01}
                        className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={addItem}
                className="text-sm text-[var(--accent)] hover:underline"
              >
                + Add Expense
              </button>
              <div className="text-right font-semibold text-lg border-t border-[var(--border)] pt-3">
                Total: {formatCurrency(total)}
              </div>
            </div>
          </fieldset>

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              {copied ? "Copied!" : "Copy to Clipboard"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2 no-print">Report Preview</h2>
            <div className="border border-[var(--border)] rounded-lg p-8 bg-white text-black max-h-[80vh] overflow-y-auto print-area">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold uppercase tracking-wide">Expense Report</h2>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div>
                  <p><span className="text-gray-500">Employee:</span> {employeeName || "[Employee Name]"}</p>
                  <p><span className="text-gray-500">Department:</span> {department || "[Department]"}</p>
                </div>
                <div className="text-right">
                  <p><span className="text-gray-500">Period:</span> {formatDate(periodStart) || "[Start]"} - {formatDate(periodEnd) || "[End]"}</p>
                  {purpose && <p><span className="text-gray-500">Purpose:</span> {purpose}</p>}
                </div>
              </div>

              <table className="w-full text-sm mb-6">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-2">Date</th>
                    <th className="text-left py-2">Description</th>
                    <th className="text-left py-2">Category</th>
                    <th className="text-right py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-200">
                      <td className="py-2 whitespace-nowrap">{formatDate(item.date) || "--"}</td>
                      <td className="py-2">{item.description || "[Description]"}</td>
                      <td className="py-2">{item.category}</td>
                      <td className="text-right py-2">{formatCurrency(parseFloat(item.amount) || 0)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-300">
                    <td colSpan={3} className="py-3 font-bold">Total</td>
                    <td className="text-right py-3 font-bold text-lg">{formatCurrency(total)}</td>
                  </tr>
                </tfoot>
              </table>

              {Object.keys(categoryTotals).length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">Summary by Category</h4>
                  <div className="space-y-1 text-sm">
                    {Object.entries(categoryTotals)
                      .sort(([, a], [, b]) => b - a)
                      .map(([cat, amt]) => (
                        <div key={cat} className="flex justify-between">
                          <span>{cat}</span>
                          <span>{formatCurrency(amt)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-gray-300 grid grid-cols-2 gap-8 text-sm">
                <div>
                  <p className="text-gray-500 mb-6">Employee Signature:</p>
                  <p className="border-b border-gray-400 mb-1">&nbsp;</p>
                  <p className="text-xs text-gray-500">Signature &amp; Date</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-6">Manager Approval:</p>
                  <p className="border-b border-gray-400 mb-1">&nbsp;</p>
                  <p className="text-xs text-gray-500">Signature &amp; Date</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          Expense Tracking for Small Businesses
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Expense tracking is a critical part of running a small business. Whether you have
          employees traveling for sales meetings, purchasing office supplies, or attending
          conferences, maintaining accurate records of business expenses is essential for tax
          deductions, budgeting, and financial reporting. A standardized expense report makes it
          easy to capture, categorize, and approve business expenses.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Use Expense Reports?</h3>
        <p className="text-[var(--muted)] mb-4">
          Expense reports serve multiple purposes for small businesses. They create a paper trail
          for tax deductions, helping you maximize deductible business expenses at tax time. They
          give managers visibility into spending patterns, making it easier to control costs and
          set budgets. They also streamline the reimbursement process for employees, reducing
          confusion and delays. Even if you are a solo business owner, tracking expenses in a
          structured format makes bookkeeping significantly easier.
        </p>
        <h3 className="text-lg font-semibold mb-2">Common Expense Categories</h3>
        <p className="text-[var(--muted)] mb-4">
          Most business expenses fall into a few standard categories. Travel expenses include
          flights, trains, and car rentals. Meals covers food and beverages during business
          activities such as client dinners or working lunches. Lodging accounts for hotel stays
          during business trips. Transportation includes taxis, rideshares, parking, and tolls.
          Office supplies covers pens, paper, printer ink, and other consumables. Categorizing
          expenses properly ensures accurate financial records and simplifies tax preparation.
        </p>
        <h3 className="text-lg font-semibold mb-2">Best Practices for Expense Management</h3>
        <p className="text-[var(--muted)] mb-4">
          Submit expense reports promptly while details are still fresh. Always keep receipts as
          documentation, since the IRS requires receipts for expenses over $75. Set clear company
          policies about what qualifies as a reimbursable expense and any spending limits. Review
          expense reports regularly to spot trends or unusual charges. Consider establishing a
          per-diem rate for meals and lodging to simplify the process for frequent travelers.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Submit Reports Weekly", text: "Don't let receipts pile up for months. Weekly or bi-weekly submission means fewer lost receipts, faster reimbursement, and more accurate bookkeeping." },
            { title: "Photograph Receipts Immediately", text: "Snap a photo of every receipt the moment you get it. Paper receipts fade and get lost. A timestamped photo on your phone is an acceptable backup for most audits." },
            { title: "Categorize Expenses Correctly", text: "Use IRS categories (travel, meals, supplies, etc.) consistently. Miscategorized expenses trigger audit flags and make tax prep more expensive." },
            { title: "Note the Business Purpose", text: "For every expense, write a brief note: who you met, what was discussed, and the business reason. The IRS requires this for meals and entertainment deductions." },
            { title: "Separate Personal and Business Charges", text: "Use a dedicated business credit card for all work expenses. Mixing personal and business charges on one card creates accounting headaches and audit risk." },
            { title: "Know Your Company's Per Diem Rates", text: "If your company uses per diem, the GSA publishes rates by city. Claiming above these rates without receipts will get your report rejected." },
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
            { step: "Enter employee and report details", desc: "Fill in your name, department, the reporting period, and a brief purpose for the expenses (e.g., \"Q4 client meetings\")." },
            { step: "Add each expense line item", desc: "For each expense, enter the date, category, vendor name, description, and amount. Add as many line items as needed." },
            { step: "Attach receipt references", desc: "Note the receipt number or attachment reference for each expense. This creates a clear audit trail." },
            { step: "Review totals by category", desc: "The tool automatically subtotals expenses by category so you and your approver can quickly see where money was spent." },
            { step: "Export and submit", desc: "Download the completed expense report as a PDF and submit it to your manager or accounting department for approval." },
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
              q: "What is an expense report and why do I need one?",
              a: "An expense report is a document that itemizes business-related costs incurred by an employee or business owner over a specific period. You need expense reports to track spending, support tax deductions, process employee reimbursements, and maintain accurate financial records. They are essential for IRS compliance and help businesses understand where money is being spent."
            },
            {
              q: "What expenses can I include on a business expense report?",
              a: "Common deductible business expenses include travel costs like flights and car rentals, meals during business activities, hotel stays, conference registration fees, office supplies, software subscriptions, mileage for business driving, and client entertainment. The key requirement is that the expense must be ordinary and necessary for your business. Always keep receipts as documentation."
            },
            {
              q: "Do I need to keep receipts for all business expenses?",
              a: "The IRS requires receipts for individual expenses over $75. However, best practice is to keep receipts for all business expenses regardless of amount. Digital photos of receipts are acceptable. For meals and entertainment, also record the business purpose, who attended, and the business relationship. Maintaining thorough records protects you in case of an audit."
            },
            {
              q: "How often should I submit expense reports?",
              a: "Most businesses process expense reports on a monthly or bi-weekly basis. Submit reports promptly while details are fresh and receipts are easy to locate. For business trips, submit your report within one week of returning. Timely submission ensures accurate bookkeeping, faster reimbursements, and prevents the common problem of lost or forgotten receipts."
            },
            {
              q: "How do I categorize business expenses correctly?",
              a: "Use standard categories that align with IRS Schedule C deduction categories: travel, meals, lodging, transportation, office supplies, advertising, professional services, insurance, and utilities. Consistent categorization makes tax preparation much easier and helps you identify spending patterns. If an expense could fit multiple categories, choose the most specific one."
            },
            {
              q: "Can I use this expense report for tax purposes?",
              a: "This expense report generator creates organized documentation that supports your tax record-keeping. While the report itself is not a tax form, it provides the structured records your accountant or tax software needs to properly categorize and deduct business expenses. Pair your expense reports with saved receipts for complete documentation that satisfies IRS requirements."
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

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.expensify.com"
        label="Automate Expense Tracking with Expensify"
        description="Snap photos of receipts and Expensify automatically categorizes and submits expense reports. Perfect for growing teams."
        sponsored
      />
    </div>
  );
}
