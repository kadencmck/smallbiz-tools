"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type TabMode = "form" | "calculator";

const w9Faqs = [
  {
    q: "Who needs to fill out a W-9 form?",
    a: "Any U.S. person (including individuals, sole proprietors, LLCs, partnerships, and corporations) who receives payments for services as an independent contractor or freelancer needs to provide a completed W-9 to the paying entity. You will also need to fill out a W-9 when opening a bank account, applying for a mortgage, or engaging in real estate transactions.",
  },
  {
    q: "Is it safe to fill out a W-9 form online?",
    a: "The official IRS W-9 PDF embedded on this page is a fillable form that runs entirely in your browser. Your data is never transmitted to any server, stored in any database, or shared with any third party. Once you download or print the completed form, treat it as sensitive information since it contains your taxpayer identification number.",
  },
  {
    q: "What is the difference between an SSN and an EIN on a W-9?",
    a: "A Social Security Number (SSN) is used by individuals and sole proprietors. An Employer Identification Number (EIN) is used by businesses with employees, corporations, partnerships, and multi-member LLCs. If you are a sole proprietor without employees, you can use either your SSN or an EIN. Many freelancers obtain an EIN to avoid giving out their SSN on W-9 forms.",
  },
  {
    q: "What happens if I do not provide a W-9 when requested?",
    a: "If you fail to provide a completed W-9 to a requesting party, they are required to withhold 24% of your payments for federal backup withholding and remit it to the IRS. This backup withholding reduces your take-home pay significantly. You can claim the withheld amount as a credit on your tax return, but it ties up your cash flow in the meantime.",
  },
  {
    q: "Does filling out a W-9 mean I owe taxes?",
    a: "Filling out a W-9 itself does not create a tax obligation. It simply provides your taxpayer identification number to the entity paying you so they can report those payments to the IRS. You owe taxes based on your total income and applicable deductions. If you receive $600 or more from a single payer, they will issue a 1099 form using the information from your W-9.",
  },
  {
    q: "How do I choose the correct federal tax classification?",
    a: "If you work as an individual freelancer or sole proprietor, select Individual/sole proprietor. If you operate as a single-member LLC that has not elected corporate tax treatment, also select that option. Multi-member LLCs should select LLC and specify their tax classification (C corp, S corp, or Partnership). If you are unsure, consult a tax professional before submitting.",
  },
];

export default function W9FormGenerator() {
  const [activeTab, setActiveTab] = useState<TabMode>("form");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // 1099 Threshold Calculator state
  const [clientCount, setClientCount] = useState(1);
  const [clients, setClients] = useState([{ name: "", amount: "" }]);

  const updateClient = useCallback((idx: number, field: "name" | "amount", value: string) => {
    setClients((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  }, []);

  function addClient() {
    setClients((prev) => [...prev, { name: "", amount: "" }]);
    setClientCount((c) => c + 1);
  }

  function removeClient(idx: number) {
    if (clients.length <= 1) return;
    setClients((prev) => prev.filter((_, i) => i !== idx));
    setClientCount((c) => c - 1);
  }

  function handleDownload() {
    const a = document.createElement("a");
    a.href = "/forms/w9-blank.pdf";
    a.download = "IRS_Form_W-9.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const totalIncome = clients.reduce((sum, c) => sum + (parseFloat(c.amount) || 0), 0);
  const selfEmploymentTaxRate = 0.153;
  const selfEmploymentTax = totalIncome * 0.9235 * selfEmploymentTaxRate;
  const clientsOver600 = clients.filter((c) => (parseFloat(c.amount) || 0) >= 600);
  const quarterlyEstimate = (selfEmploymentTax + totalIncome * 0.12) / 4; // rough estimate with 12% income tax

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">W-9 Form Generator</h1>
      <p className="text-[var(--muted)] mb-6">
        Fill out the official IRS W-9 form directly below. This is the real fillable PDF from IRS.gov — type your information, then download or print.
      </p>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-6 no-print">
        <button
          onClick={() => setActiveTab("form")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "form" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          W-9 Form
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "calculator" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          1099 Tax Estimator
        </button>
      </div>

      {/* 1099 Tax Estimator Tab */}
      {activeTab === "calculator" && (
        <div className="mb-8">
          <p className="text-[var(--muted)] mb-4">
            Estimate your self-employment tax burden and see which clients will send you a 1099. Enter your expected income from each client below.
          </p>
          <div className="border border-[var(--border)] rounded-lg p-5 space-y-4 mb-4">
            <h3 className="font-semibold">Client Income</h3>
            {clients.map((client, i) => (
              <div key={i} className="flex gap-3 items-center">
                <input
                  type="text"
                  placeholder={`Client ${i + 1} name`}
                  value={client.name}
                  onChange={(e) => updateClient(i, "name", e.target.value)}
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
                <div className="flex items-center gap-1">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    placeholder="Amount"
                    value={client.amount}
                    onChange={(e) => updateClient(i, "amount", e.target.value)}
                    className="w-32 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                  />
                </div>
                {clients.length > 1 && (
                  <button onClick={() => removeClient(i)} className="text-red-500 text-sm hover:underline">Remove</button>
                )}
              </div>
            ))}
            <button
              onClick={addClient}
              className="text-sm text-[var(--accent)] hover:underline font-medium"
            >
              + Add another client
            </button>
          </div>

          {totalIncome > 0 && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-[var(--border)] rounded-lg p-4">
                <p className="text-sm text-[var(--muted)]">Total Contractor Income</p>
                <p className="text-2xl font-bold">${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className="border border-[var(--border)] rounded-lg p-4">
                <p className="text-sm text-[var(--muted)]">Est. Self-Employment Tax (15.3%)</p>
                <p className="text-2xl font-bold">${selfEmploymentTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className="border border-[var(--border)] rounded-lg p-4">
                <p className="text-sm text-[var(--muted)]">Est. Quarterly Payment</p>
                <p className="text-2xl font-bold">${quarterlyEstimate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                <p className="text-xs text-[var(--muted)] mt-1">SE tax + est. 12% income tax, divided by 4</p>
              </div>
              <div className="border border-[var(--border)] rounded-lg p-4">
                <p className="text-sm text-[var(--muted)]">Clients Issuing 1099s</p>
                <p className="text-2xl font-bold">{clientsOver600.length} of {clients.length}</p>
                <p className="text-xs text-[var(--muted)] mt-1">Clients paying you $600+ must send a 1099-NEC</p>
              </div>
            </div>
          )}

          {clientsOver600.length > 0 && (
            <div className="mt-4 border border-[var(--border)] rounded-lg overflow-hidden">
              <div className="px-4 py-2 bg-[var(--surface)] border-b border-[var(--border)]">
                <h4 className="text-sm font-semibold">Clients That Will Send a 1099-NEC</h4>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {clientsOver600.map((c, i) => (
                  <div key={i} className="px-4 py-2 flex justify-between text-sm">
                    <span>{c.name || `Client ${clients.indexOf(c) + 1}`}</span>
                    <span className="font-medium">${parseFloat(c.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border border-amber-300 bg-amber-50 rounded-lg p-3 mt-4">
            <p className="text-xs text-amber-700">
              These are rough estimates for illustration purposes only. Actual tax liability depends on deductions, filing status, state taxes, and other income. Consult a tax professional for accurate calculations.
            </p>
          </div>
        </div>
      )}

      {activeTab === "form" && <>
      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleDownload}
          className="bg-[var(--accent)] text-white px-6 py-3 rounded-lg font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm"
        >
          Download W-9 PDF
        </button>
        <button
          onClick={() => window.print()}
          className="border border-[var(--border)] px-6 py-3 rounded-lg font-medium hover:bg-[var(--surface)] transition-colors text-sm"
        >
          Print
        </button>
      </div>

      {/* Embedded official IRS W-9 PDF */}
      <div className="border border-[var(--border)] rounded-lg overflow-hidden mb-6" style={{ height: "80vh", minHeight: "600px" }}>
        <iframe
          src="/forms/w9-blank.pdf"
          title="Official IRS Form W-9 (Fillable)"
          className="w-full h-full print-area"
          style={{ border: "none" }}
        />
      </div>

      <p className="text-xs text-[var(--muted)] mb-8">
        This is the official IRS Form W-9 (Rev. March 2024). You can fill it out directly in your browser, then download or print.
        You can also{" "}
        <a
          href="https://www.irs.gov/pub/irs-pdf/fw9.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] hover:underline"
        >
          download it directly from IRS.gov
        </a>.
      </p>

      <div className="border border-amber-300 bg-amber-50 rounded-lg p-4 mb-8 no-print">
        <p className="text-sm text-amber-800 font-medium mb-1">
          Important Legal Disclaimer
        </p>
        <p className="text-xs text-amber-700">
          This page provides the official IRS Form W-9 for convenience. It does NOT
          submit anything to the IRS. The creators of this tool are not tax
          professionals and this does not constitute tax advice. Consult a qualified
          tax professional for guidance specific to your situation.
        </p>
      </div>
      </>}

      <AdPlaceholder size="banner" className="no-print" category="finance" />

      {/* SEO Content */}
      <section className="mt-12 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          What Is IRS Form W-9?
        </h2>
        <p className="text-[var(--muted)] mb-4">
          IRS Form W-9, officially titled &ldquo;Request for Taxpayer Identification Number
          and Certification,&rdquo; is one of the most commonly used tax forms in the United
          States. Businesses use it to collect the taxpayer identification number (TIN) of
          individuals and entities they pay for services. If you work as a freelancer,
          independent contractor, or run a small business, you have almost certainly been
          asked to fill out a W-9 at some point. The form itself is not filed with the IRS
          by the person completing it; instead, the requesting party uses the information to
          prepare information returns such as Form 1099-NEC or 1099-MISC.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          When Do You Need to Fill Out a W-9?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          You will typically receive a W-9 request when you begin working as an independent
          contractor for a new client, open a new bank or investment account, receive
          real estate rental income, engage in certain real estate transactions, or receive
          cancellation of debt income. Any entity that will pay you $600 or more during a
          tax year for non-employee services is required to collect your W-9 information.
          Failing to provide a completed W-9 can result in backup withholding of 24% on
          your payments, so it is important to respond to W-9 requests promptly.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Contractor vs. Employee: Why It Matters
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The W-9 is specifically for independent contractors, freelancers, and other
          non-employees. If you are a W-2 employee, your employer collects your tax
          information through Form W-4 instead. The distinction is critical because
          contractors are responsible for paying their own self-employment taxes (Social
          Security and Medicare), estimated quarterly taxes, and do not receive benefits
          like health insurance or retirement matching from the hiring entity. As a
          contractor, you can deduct business expenses on Schedule C, which can
          significantly reduce your taxable income. Understanding your classification
          affects everything from tax liability to the deductions available to you.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Federal Tax Classification on the W-9
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Line 3 of the W-9 asks for your federal tax classification. Sole proprietors
          and single-member LLCs check &ldquo;Individual/sole proprietor or single-member
          LLC.&rdquo; Multi-member LLCs must select their tax classification (C corporation,
          S corporation, or Partnership). Choosing the correct classification is essential
          because it determines how your income is reported and taxed. If you are unsure
          which classification applies to your entity, consult a tax professional before
          submitting your W-9.
        </p>
      </section>

      {/* Tax Form Comparison Table */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">IRS Tax Forms Comparison</h2>
        <p className="text-sm text-[var(--muted)] mb-4">Not sure which form you need? Here is how the most common IRS tax forms compare:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Form</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Purpose</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Who Fills It Out</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Filed With IRS?</th>
              </tr>
            </thead>
            <tbody>
              {[
                { form: "W-9", purpose: "Provide TIN to a business paying you", who: "Contractors, freelancers, vendors", filed: "No — given to the payer" },
                { form: "W-4", purpose: "Set tax withholding from paycheck", who: "W-2 employees", filed: "No — given to employer" },
                { form: "W-2", purpose: "Report annual wages and taxes withheld", who: "Employer prepares it", filed: "Yes — by the employer" },
                { form: "1099-NEC", purpose: "Report non-employee compensation ($600+)", who: "Payer prepares it", filed: "Yes — by the payer" },
                { form: "1099-MISC", purpose: "Report rents, royalties, other income", who: "Payer prepares it", filed: "Yes — by the payer" },
                { form: "1099-K", purpose: "Report payment card/app transactions ($600+)", who: "Payment processor prepares it", filed: "Yes — by the processor" },
              ].map((row) => (
                <tr key={row.form} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">{row.form}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.purpose}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.who}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.filed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tax Classification Comparison */}
      <section className="max-w-4xl mx-auto px-4 py-4 no-print">
        <h2 className="text-xl font-bold mb-4">W-9 Tax Classification Guide</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Entity Type</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">W-9 Classification</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">TIN to Use</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">1099 Received?</th>
              </tr>
            </thead>
            <tbody>
              {[
                { entity: "Sole proprietor", classification: "Individual/sole proprietor", tin: "SSN or EIN", receives1099: "Yes" },
                { entity: "Single-member LLC", classification: "Individual/sole proprietor", tin: "SSN or EIN", receives1099: "Yes" },
                { entity: "Multi-member LLC", classification: "LLC (C/S/P)", tin: "EIN", receives1099: "Yes (if partnership)" },
                { entity: "C Corporation", classification: "C Corporation", tin: "EIN", receives1099: "Usually no" },
                { entity: "S Corporation", classification: "S Corporation", tin: "EIN", receives1099: "Usually no" },
                { entity: "Partnership", classification: "Partnership", tin: "EIN", receives1099: "Yes" },
              ].map((row) => (
                <tr key={row.entity} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">{row.entity}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.classification}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.tin}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.receives1099}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Use Your EIN, Not Your SSN", text: "If you have a business EIN, use it instead of your Social Security Number. This limits SSN exposure and reduces identity theft risk when sharing the form." },
            { title: "Never Email an Unencrypted W-9", text: "A W-9 contains your TIN (SSN or EIN). Send it via encrypted email, a secure file sharing service, or hand-deliver a physical copy." },
            { title: "Only Send W-9s to Legitimate Requesters", text: "Businesses that pay you $600+ are required to collect a W-9. Be wary of requests from unfamiliar parties -- this is a common phishing vector." },
            { title: "Check Your Tax Classification Carefully", text: "Sole proprietor, LLC, S-Corp, and C-Corp have different tax implications. Selecting the wrong classification can cause withholding errors and IRS notices." },
            { title: "Keep It Updated", text: "Submit a new W-9 whenever your business name, address, entity type, or TIN changes. Outdated W-9s lead to mismatched 1099s and IRS penalties." },
            { title: "Get an EIN for Free", text: "You can apply for an Employer Identification Number online at IRS.gov in minutes at no cost. Having an EIN is free, protects your SSN, and makes your business look more professional to clients." },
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
            { step: "Fill out the form above", desc: "Click on any field in the official IRS W-9 PDF and type your information directly into it." },
            { step: "Enter your legal name", desc: "Line 1: provide the name exactly as it appears on your income tax return." },
            { step: "Select your tax classification", desc: "Line 3: check the box that matches your entity type (individual, LLC, corporation, etc.)." },
            { step: "Enter your TIN", desc: "Part I: provide your Social Security Number or Employer Identification Number." },
            { step: "Download or print", desc: "Click \"Download W-9 PDF\" to save the filled form, or \"Print\" to print it directly. Sign and date before submitting." },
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
          {w9Faqs.map((faq, i) => (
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
        label="Track your 1099 income with QuickBooks Self-Employed"
        description="Automatically separate business and personal expenses, estimate quarterly taxes, and maximize deductions. Free trial available."
      />
    </div>
  );
}
