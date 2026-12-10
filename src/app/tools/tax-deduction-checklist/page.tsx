"use client";

import { useState, useMemo } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type BusinessType = "sole-proprietor" | "llc" | "s-corp" | "freelancer" | "home-based";

interface DeductionItem {
  id: string;
  label: string;
  hint: string;
  checked: boolean;
  amount: number;
}

interface DeductionCategory {
  name: string;
  icon: string;
  items: DeductionItem[];
}

const MILEAGE_RATE = 0.67; // 2024 IRS standard mileage rate

function buildCategories(): DeductionCategory[] {
  return [
    {
      name: "Home Office",
      icon: "🏠",
      items: [
        { id: "ho-simplified", label: "Simplified method ($5/sq ft, max 300 sq ft)", hint: "Up to $1,500 deduction", checked: false, amount: 0 },
        { id: "ho-mortgage", label: "Mortgage interest / rent (business %)", hint: "Percentage of home used for business", checked: false, amount: 0 },
        { id: "ho-utilities", label: "Utilities (electric, gas, water - business %)", hint: "Proportional to office square footage", checked: false, amount: 0 },
        { id: "ho-internet", label: "Internet service (business %)", hint: "Percentage used for business purposes", checked: false, amount: 0 },
        { id: "ho-insurance", label: "Homeowner's/renter's insurance (business %)", hint: "Proportional allocation", checked: false, amount: 0 },
        { id: "ho-repairs", label: "Home office repairs & maintenance", hint: "Only for dedicated office space", checked: false, amount: 0 },
        { id: "ho-depreciation", label: "Depreciation of home office portion", hint: "Consult a CPA for proper calculation", checked: false, amount: 0 },
      ],
    },
    {
      name: "Vehicle Expenses",
      icon: "🚗",
      items: [
        { id: "ve-mileage", label: `Standard mileage deduction (${MILEAGE_RATE}/mile)`, hint: "Track all business miles driven", checked: false, amount: 0 },
        { id: "ve-gas", label: "Gas & fuel (actual expense method)", hint: "Only if NOT using standard mileage", checked: false, amount: 0 },
        { id: "ve-insurance", label: "Auto insurance (business %)", hint: "Actual expense method only", checked: false, amount: 0 },
        { id: "ve-repairs", label: "Vehicle repairs & maintenance", hint: "Business portion only", checked: false, amount: 0 },
        { id: "ve-lease", label: "Vehicle lease payments (business %)", hint: "Proportional to business use", checked: false, amount: 0 },
        { id: "ve-parking", label: "Parking fees & tolls (business)", hint: "Keep all receipts", checked: false, amount: 0 },
      ],
    },
    {
      name: "Business Expenses",
      icon: "💼",
      items: [
        { id: "be-supplies", label: "Office supplies & materials", hint: "Paper, ink, pens, postage, etc.", checked: false, amount: 0 },
        { id: "be-software", label: "Software & subscriptions", hint: "SaaS tools, cloud storage, apps", checked: false, amount: 0 },
        { id: "be-equipment", label: "Equipment & computers", hint: "May need to depreciate items over $2,500", checked: false, amount: 0 },
        { id: "be-phone", label: "Business phone / cell phone (business %)", hint: "Percentage used for business", checked: false, amount: 0 },
        { id: "be-insurance", label: "Business insurance", hint: "Liability, E&O, professional insurance", checked: false, amount: 0 },
        { id: "be-licenses", label: "Business licenses & permits", hint: "State and local licensing fees", checked: false, amount: 0 },
        { id: "be-bank", label: "Bank fees & merchant processing fees", hint: "Business account fees, Stripe/PayPal fees", checked: false, amount: 0 },
        { id: "be-shipping", label: "Shipping & postage", hint: "Business-related shipping costs", checked: false, amount: 0 },
      ],
    },
    {
      name: "Professional Services",
      icon: "👔",
      items: [
        { id: "ps-accounting", label: "Accounting & bookkeeping", hint: "CPA fees, QuickBooks, tax prep", checked: false, amount: 0 },
        { id: "ps-legal", label: "Legal fees", hint: "Business-related legal services", checked: false, amount: 0 },
        { id: "ps-consulting", label: "Consulting & coaching", hint: "Business consulting services", checked: false, amount: 0 },
        { id: "ps-contractors", label: "Contract labor / subcontractors", hint: "1099 payments to others", checked: false, amount: 0 },
      ],
    },
    {
      name: "Marketing & Advertising",
      icon: "📢",
      items: [
        { id: "ma-ads", label: "Online advertising (Google, Facebook, etc.)", hint: "PPC, social media ads", checked: false, amount: 0 },
        { id: "ma-website", label: "Website hosting & domain", hint: "Hosting, domain renewal, SSL", checked: false, amount: 0 },
        { id: "ma-design", label: "Graphic design & branding", hint: "Logo, brand materials", checked: false, amount: 0 },
        { id: "ma-cards", label: "Business cards & print materials", hint: "Cards, brochures, flyers", checked: false, amount: 0 },
        { id: "ma-email", label: "Email marketing tools", hint: "Mailchimp, ConvertKit, etc.", checked: false, amount: 0 },
        { id: "ma-seo", label: "SEO & content marketing", hint: "SEO tools, content creation services", checked: false, amount: 0 },
      ],
    },
    {
      name: "Travel & Meals",
      icon: "✈️",
      items: [
        { id: "tm-flights", label: "Business travel - flights", hint: "Must be primarily for business", checked: false, amount: 0 },
        { id: "tm-hotels", label: "Business travel - lodging", hint: "Hotels and accommodation", checked: false, amount: 0 },
        { id: "tm-meals", label: "Business meals (50% deductible)", hint: "Only 50% is deductible; must be business-related", checked: false, amount: 0 },
        { id: "tm-transport", label: "Ground transportation", hint: "Uber, taxi, rental cars for business", checked: false, amount: 0 },
        { id: "tm-tips", label: "Tips related to business travel", hint: "Hotel, restaurant, driver tips", checked: false, amount: 0 },
      ],
    },
    {
      name: "Education & Development",
      icon: "📚",
      items: [
        { id: "ed-courses", label: "Online courses & training", hint: "Must relate to current business", checked: false, amount: 0 },
        { id: "ed-books", label: "Business books & publications", hint: "Books, magazines, journals", checked: false, amount: 0 },
        { id: "ed-conferences", label: "Conferences & trade shows", hint: "Registration, travel, materials", checked: false, amount: 0 },
        { id: "ed-certs", label: "Professional certifications", hint: "Exam fees, renewal fees", checked: false, amount: 0 },
        { id: "ed-memberships", label: "Professional association dues", hint: "Industry org memberships", checked: false, amount: 0 },
      ],
    },
    {
      name: "Employee-Related",
      icon: "👥",
      items: [
        { id: "em-wages", label: "Employee wages & salaries", hint: "W-2 employee compensation", checked: false, amount: 0 },
        { id: "em-payroll", label: "Payroll taxes (employer portion)", hint: "FICA, FUTA, state unemployment", checked: false, amount: 0 },
        { id: "em-benefits", label: "Employee benefits", hint: "Health insurance, retirement contributions", checked: false, amount: 0 },
        { id: "em-workers-comp", label: "Workers' compensation insurance", hint: "Required in most states", checked: false, amount: 0 },
        { id: "em-retirement", label: "Retirement plan contributions (SEP, SIMPLE)", hint: "Employer contributions", checked: false, amount: 0 },
        { id: "em-health", label: "Self-employed health insurance", hint: "Deducted on Form 1040, line 17", checked: false, amount: 0 },
      ],
    },
  ];
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

const taxFaqs = [
  {
    q: "What are the most commonly missed small business tax deductions?",
    a: "The most frequently overlooked deductions include business use of your personal cell phone, home internet expenses, bank and credit card processing fees, professional development courses, business-related subscriptions, and mileage for business driving. Many small business owners also miss the self-employed health insurance deduction and retirement plan contributions to SEP-IRAs or SIMPLE IRAs.",
  },
  {
    q: "Can I claim the home office deduction if I work from home part-time?",
    a: "Yes, but the space must be used regularly and exclusively for business. It does not need to be a separate room, but the area must be your principal place of business or a place where you regularly meet clients. You cannot claim the deduction for a space that doubles as a guest bedroom or family room. The simplified method allows up to $1,500 per year for qualifying home offices.",
  },
  {
    q: "Should I use the standard mileage rate or actual expenses for my vehicle?",
    a: "The standard mileage rate (67 cents per mile for 2024) is simpler and works well for most small business owners. The actual expense method can yield a larger deduction if you have a newer or more expensive vehicle, but it requires tracking every vehicle-related cost. You must choose the standard mileage method in the first year you use the vehicle for business, and either way you need a contemporaneous mileage log.",
  },
  {
    q: "How do I know if an expense qualifies as a business deduction?",
    a: "To qualify as a deductible business expense, the cost must be both ordinary (common in your industry) and necessary (helpful and appropriate for your business). The expense must be directly related to your trade or business activity. Personal expenses are never deductible, but expenses with both personal and business use can be partially deducted based on the business-use percentage.",
  },
  {
    q: "Do I need to keep receipts for all my business deductions?",
    a: "Yes, the IRS requires documentation for all claimed deductions. Keep receipts, bank statements, invoices, and mileage logs that support each expense. For deductions under $75, a written record (such as a bank statement) is generally sufficient, but receipts are always preferable. Digital copies and photos of receipts are acceptable. Store records for at least three years after filing.",
  },
  {
    q: "What is the self-employment tax and can I deduct it?",
    a: "Self-employment tax covers Social Security and Medicare contributions for people who work for themselves, currently at a combined rate of 15.3%. As a self-employed individual, you pay both the employer and employee portions. However, you can deduct the employer-equivalent portion (half of your self-employment tax) on your Form 1040, reducing your adjusted gross income.",
  },
];

export default function TaxDeductionChecklist() {
  const [businessType, setBusinessType] = useState<BusinessType>("sole-proprietor");
  const [categories, setCategories] = useState<DeductionCategory[]>(buildCategories);
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set(["Home Office"]));
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function toggleExpand(catName: string) {
    setExpandedCats((prev) => {
      const next = new Set(prev);
      if (next.has(catName)) next.delete(catName);
      else next.add(catName);
      return next;
    });
  }

  function toggleItem(catIndex: number, itemIndex: number) {
    setCategories((prev) => {
      const next = [...prev];
      const cat = { ...next[catIndex], items: [...next[catIndex].items] };
      cat.items[itemIndex] = { ...cat.items[itemIndex], checked: !cat.items[itemIndex].checked };
      next[catIndex] = cat;
      return next;
    });
  }

  function updateAmount(catIndex: number, itemIndex: number, value: string) {
    const num = parseFloat(value) || 0;
    setCategories((prev) => {
      const next = [...prev];
      const cat = { ...next[catIndex], items: [...next[catIndex].items] };
      cat.items[itemIndex] = { ...cat.items[itemIndex], amount: num };
      next[catIndex] = cat;
      return next;
    });
  }

  const summary = useMemo(() => {
    let total = 0;
    let checkedCount = 0;
    const catTotals: { name: string; total: number }[] = [];

    for (const cat of categories) {
      let catTotal = 0;
      for (const item of cat.items) {
        if (item.checked && item.amount > 0) {
          // Business meals are only 50% deductible
          const deductible = item.id === "tm-meals" ? item.amount * 0.5 : item.amount;
          catTotal += deductible;
          checkedCount++;
        }
      }
      if (catTotal > 0) catTotals.push({ name: cat.name, total: catTotal });
      total += catTotal;
    }

    return {
      total,
      checkedCount,
      catTotals,
      savings22: total * 0.22,
      savings32: total * 0.32,
      savingsSE: total * 0.153, // self-employment tax savings estimate
    };
  }, [categories]);

  function handlePrint() {
    window.print();
  }

  const businessTypeLabels: Record<BusinessType, string> = {
    "sole-proprietor": "Sole Proprietor",
    llc: "LLC",
    "s-corp": "S-Corp",
    freelancer: "Freelancer",
    "home-based": "Home-Based Business",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Tax Deduction Checklist</h1>
      <p className="text-[var(--muted)] mb-6">
        Track your small business tax deductions and estimate your tax savings.
        Check items that apply and enter amounts.
      </p>

      {/* Business Type Selector */}
      <div className="mb-6">
        <label className="text-sm font-medium block mb-2">Business Type</label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(businessTypeLabels) as BusinessType[]).map((bt) => (
            <button
              key={bt}
              onClick={() => setBusinessType(bt)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                businessType === bt
                  ? "bg-[var(--accent)] text-white"
                  : "border border-[var(--border)] hover:bg-[var(--surface)]"
              }`}
            >
              {businessTypeLabels[bt]}
            </button>
          ))}
        </div>
      </div>

      {/* Running Total Banner */}
      <div className="sticky top-0 z-10 bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4 mb-6 no-print">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--muted)]">Total Deductions</p>
            <p className="text-2xl font-bold">{formatCurrency(summary.total)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-[var(--muted)]">Estimated Tax Savings</p>
            <p className="text-sm">
              At 22% bracket: <span className="font-semibold text-green-600">{formatCurrency(summary.savings22)}</span>
            </p>
            <p className="text-sm">
              At 32% bracket: <span className="font-semibold text-green-600">{formatCurrency(summary.savings32)}</span>
            </p>
          </div>
          <button
            onClick={handlePrint}
            className="bg-[var(--accent)] text-white px-4 py-2 rounded font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm"
          >
            Print / Export
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {categories.map((cat, catIndex) => {
          const isExpanded = expandedCats.has(cat.name);
          const catChecked = cat.items.filter((i) => i.checked).length;
          const catTotal = cat.items.reduce((sum, i) => {
            if (!i.checked || i.amount <= 0) return sum;
            return sum + (i.id === "tm-meals" ? i.amount * 0.5 : i.amount);
          }, 0);

          return (
            <div
              key={cat.name}
              className="border border-[var(--border)] rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleExpand(cat.name)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-[var(--surface)] transition-colors text-left"
              >
                <span className="flex items-center gap-2">
                  <span>{cat.icon}</span>
                  <span className="font-medium">{cat.name}</span>
                  {catChecked > 0 && (
                    <span className="text-xs bg-[var(--accent)] text-white px-2 py-0.5 rounded-full">
                      {catChecked} selected
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-3">
                  {catTotal > 0 && (
                    <span className="text-sm font-medium text-green-600">
                      {formatCurrency(catTotal)}
                    </span>
                  )}
                  <span className="text-[var(--muted)]">{isExpanded ? "−" : "+"}</span>
                </span>
              </button>

              {isExpanded && (
                <div className="border-t border-[var(--border)] px-4 py-2 space-y-2">
                  {cat.items.map((item, itemIndex) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 py-2 px-2 rounded ${
                        item.checked ? "bg-green-50" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleItem(catIndex, itemIndex)}
                        className="accent-[var(--accent)] w-4 h-4 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-[var(--muted)]">{item.hint}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <span className="text-sm text-[var(--muted)]">$</span>
                        <input
                          type="number"
                          value={item.amount || ""}
                          onChange={(e) => updateAmount(catIndex, itemIndex, e.target.value)}
                          placeholder="0"
                          min={0}
                          className="w-24 border border-[var(--border)] rounded px-2 py-1 text-sm text-right"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-8 border border-[var(--border)] rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Deduction Summary</h2>
        <p className="text-sm text-[var(--muted)] mb-4">
          Business type: <span className="font-medium text-[var(--foreground)]">{businessTypeLabels[businessType]}</span>
        </p>

        {summary.catTotals.length > 0 ? (
          <>
            <div className="space-y-2 mb-4">
              {summary.catTotals.map((ct) => (
                <div key={ct.name} className="flex justify-between text-sm">
                  <span>{ct.name}</span>
                  <span className="font-medium">{formatCurrency(ct.total)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--border)] pt-4 space-y-2">
              <div className="flex justify-between font-semibold text-lg">
                <span>Total Deductions</span>
                <span>{formatCurrency(summary.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated savings at 22% tax bracket</span>
                <span className="font-medium text-green-600">{formatCurrency(summary.savings22)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated savings at 32% tax bracket</span>
                <span className="font-medium text-green-600">{formatCurrency(summary.savings32)}</span>
              </div>
              {(businessType === "sole-proprietor" || businessType === "freelancer" || businessType === "home-based") && (
                <div className="flex justify-between text-sm">
                  <span>Estimated self-employment tax savings (15.3%)</span>
                  <span className="font-medium text-green-600">{formatCurrency(summary.savingsSE)}</span>
                </div>
              )}
            </div>
          </>
        ) : (
          <p className="text-[var(--muted)] text-sm">
            No deductions selected yet. Check items above and enter amounts to see your summary.
          </p>
        )}
      </div>

      {/* Disclaimer */}
      <div className="mt-6 border border-amber-300 bg-amber-50 rounded-lg p-4 no-print">
        <p className="text-sm text-amber-800 font-medium mb-1">Disclaimer</p>
        <p className="text-xs text-amber-700">
          This checklist is for informational and planning purposes only and does
          not constitute tax advice. Tax laws change frequently and deduction
          eligibility depends on your specific circumstances. Always consult a
          qualified tax professional or CPA before claiming deductions on your tax
          return. The estimated savings shown are approximations only.
        </p>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          Maximizing Small Business Tax Deductions
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Tax deductions are one of the most powerful tools available to small business
          owners for reducing their tax liability. Every dollar you can legitimately
          deduct is a dollar that is not subject to income tax, which means significant
          savings over the course of a year. The key to maximizing deductions is
          maintaining excellent records throughout the year rather than scrambling at tax
          time. This means keeping receipts, logging mileage, tracking business expenses
          separately from personal ones, and understanding which categories of spending
          qualify as deductible business expenses under current IRS rules.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Home Office Deduction
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The home office deduction is available to self-employed individuals who use a
          portion of their home regularly and exclusively for business. You have two
          options: the simplified method, which allows you to deduct $5 per square foot
          of your home office up to 300 square feet ($1,500 maximum), or the regular
          method, which requires calculating the actual percentage of your home used for
          business and applying that percentage to your mortgage interest, rent, utilities,
          insurance, and depreciation. The simplified method is easier but may result in a
          smaller deduction if you have a large dedicated office space.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Vehicle and Mileage Deductions
        </h3>
        <p className="text-[var(--muted)] mb-4">
          If you use your personal vehicle for business purposes, you can deduct those
          costs using either the standard mileage rate (67 cents per mile for 2024) or
          the actual expense method. The standard mileage rate is simpler and covers gas,
          depreciation, insurance, and maintenance in a single per-mile rate. The actual
          expense method requires tracking every vehicle-related cost and applying your
          business-use percentage. You cannot switch between methods for the same vehicle
          after the first year, so choose carefully. Either way, you must keep a
          contemporaneous mileage log documenting each business trip.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Common Overlooked Deductions
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Many small business owners miss deductions they are entitled to claim. Commonly
          overlooked deductions include business use of your cell phone, professional
          development courses and books, bank and credit card processing fees, business
          insurance premiums, retirement plan contributions (SEP-IRA contributions can be
          up to 25% of net self-employment income), and the self-employed health insurance
          deduction. If you hire contractors and pay them $600 or more, those payments are
          fully deductible as business expenses. Keeping organized records and using a
          checklist like this one can help ensure you do not leave money on the table.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Track Expenses in Real Time", text: "Don't wait until tax season to categorize expenses. Use an app or spreadsheet throughout the year. Reconstructing a year of spending in April leads to missed deductions." },
            { title: "Separate Home Office Space", text: "The IRS home office deduction requires a dedicated space used \"regularly and exclusively\" for business. A desk in your bedroom qualifies; your kitchen table does not." },
            { title: "Keep Mileage Logs", text: "If you drive for business, log every trip with date, destination, purpose, and miles. The IRS standard mileage rate is simpler than tracking actual vehicle costs for most people." },
            { title: "Don't Overlook Health Insurance Premiums", text: "Self-employed individuals can deduct 100% of health, dental, and vision insurance premiums for themselves and their families. This is an above-the-line deduction." },
            { title: "Save Receipts for Everything Over $75", text: "The IRS requires receipts for individual expenses over $75. For smaller amounts, bank or credit card statements are generally sufficient documentation." },
            { title: "Consider a Retirement Plan Contribution", text: "SEP-IRAs let you deduct up to 25% of net self-employment income (max $69,000 in 2024). Solo 401(k)s offer even more flexibility. These reduce your taxable income significantly." },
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
            { step: "Select your business type", desc: "Choose sole proprietor, LLC, S-Corp, or freelancer. Different entity types qualify for different deductions." },
            { step: "Review each deduction category", desc: "Go through each category: home office, vehicle, travel, meals, insurance, education, supplies, and more. Check off deductions that apply to you." },
            { step: "Enter estimated amounts", desc: "For each applicable deduction, enter your estimated annual spending. The tool will total your potential deductions." },
            { step: "See your potential tax savings", desc: "The tool estimates how much you could save based on your total deductions and approximate tax bracket." },
            { step: "Export your checklist", desc: "Download the completed checklist to share with your accountant or use as a reference when filing your tax return." },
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
          {taxFaqs.map((faq, i) => (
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
        href="https://quickbooks.intuit.com/self-employed/"
        label="Track Deductions Automatically with QuickBooks Self-Employed"
        description="Connect your bank accounts and automatically categorize business expenses. Maximize your deductions with smart expense tracking and mileage logging."
        sponsored
      />
    </div>
  );
}
