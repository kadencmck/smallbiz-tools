"use client";

import { useState, useRef, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";
import type Html2Pdf from "html2pdf.js";

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

let idCounter = 0;
function generateId() {
  idCounter += 1;
  return "item-" + idCounter + "-" + Date.now();
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function InvoiceGenerator() {
  const printRef = useRef<HTMLDivElement>(null);

  const [businessName, setBusinessName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    setInvoiceDate(new Date().toISOString().split("T")[0]);
  }, []);
  const [notes, setNotes] = useState("");
  const [taxRate, setTaxRate] = useState(0);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [items, setItems] = useState<LineItem[]>([
    { id: "initial", description: "", quantity: 1, rate: 0 },
  ]);

  function addItem() {
    setItems([
      ...items,
      { id: generateId(), description: "", quantity: 1, rate: 0 },
    ]);
  }

  function removeItem(id: string) {
    if (items.length === 1) return;
    setItems(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof LineItem, value: string | number) {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const [downloading, setDownloading] = useState(false);

  function handlePrint() {
    window.print();
  }

  async function handleDownloadPdf() {
    if (!printRef.current || downloading) return;
    setDownloading(true);
    try {
      const html2pdf: typeof Html2Pdf = (await import("html2pdf.js")).default;
      const filename = `${invoiceNumber || "invoice"}.pdf`;
      await html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(printRef.current)
        .save();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Invoice Generator</h1>
        <p className="text-[var(--muted)]">
          Create professional invoices in seconds. No signup required. Fill in
          the details below and print or save as PDF.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6 no-print">
          {/* Business Info */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Your Business</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Business Name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Business Address"
                value={businessAddress}
                onChange={(e) => setBusinessAddress(e.target.value)}
                rows={2}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Business Email"
                value={businessEmail}
                onChange={(e) => setBusinessEmail(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          {/* Client Info */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Bill To</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Client Name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Client Address"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                rows={2}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Client Email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          {/* Invoice Details */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              Invoice Details
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Invoice #
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Date</label>
                <input
                  type="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          {/* Line Items */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Line Items</legend>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-2 items-start">
                  <input
                    type="text"
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(item.id, "description", e.target.value)
                    }
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Qty"
                    value={item.quantity || ""}
                    onChange={(e) =>
                      updateItem(item.id, "quantity", Number(e.target.value))
                    }
                    className="w-20 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                  />
                  <input
                    type="number"
                    placeholder="Rate"
                    value={item.rate || ""}
                    onChange={(e) =>
                      updateItem(item.id, "rate", Number(e.target.value))
                    }
                    className="w-24 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                  <span className="w-24 py-2 text-sm text-right">
                    {formatCurrency(item.quantity * item.rate)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600 px-2 py-2 text-sm"
                    aria-label="Remove item"
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                onClick={addItem}
                className="text-sm text-[var(--accent)] hover:underline"
              >
                + Add Line Item
              </button>
            </div>
          </fieldset>

          {/* Tax & Notes */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Tax & Notes</legend>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <label className="text-sm text-[var(--muted)]">Tax Rate %</label>
                <input
                  type="number"
                  value={taxRate || ""}
                  onChange={(e) => setTaxRate(Number(e.target.value))}
                  className="w-24 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
              <textarea
                placeholder="Notes (payment terms, thank you message, etc.)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-60"
            >
              {downloading ? "Generating PDF..." : "Download PDF"}
            </button>
            <button
              onClick={handlePrint}
              className="px-6 border border-[var(--border)] rounded-lg py-3 font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              Print
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div>
          <div
            ref={printRef}
            className="border border-[var(--border)] rounded-lg p-8 bg-white print:border-none print:p-0"
          >
            {/* Invoice Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-xl font-bold">
                  {businessName || "Your Business Name"}
                </h2>
                <p className="text-sm text-[var(--muted)] whitespace-pre-line mt-1">
                  {businessAddress || "Your Address"}
                </p>
                {businessEmail && (
                  <p className="text-sm text-[var(--muted)]">{businessEmail}</p>
                )}
              </div>
              <div className="text-right">
                <h3 className="text-2xl font-bold text-[var(--accent)]">
                  INVOICE
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  {invoiceNumber}
                </p>
              </div>
            </div>

            {/* Bill To + Dates */}
            <div className="flex justify-between mb-8">
              <div>
                <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                  Bill To
                </p>
                <p className="font-medium">
                  {clientName || "Client Name"}
                </p>
                <p className="text-sm text-[var(--muted)] whitespace-pre-line">
                  {clientAddress || "Client Address"}
                </p>
                {clientEmail && (
                  <p className="text-sm text-[var(--muted)]">{clientEmail}</p>
                )}
              </div>
              <div className="text-right text-sm">
                <p>
                  <span className="text-[var(--muted)]">Date: </span>
                  {invoiceDate}
                </p>
                {dueDate && (
                  <p>
                    <span className="text-[var(--muted)]">Due: </span>
                    {dueDate}
                  </p>
                )}
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="border-b-2 border-[var(--foreground)]">
                  <th className="text-left py-2 font-medium">Description</th>
                  <th className="text-right py-2 font-medium w-20">Qty</th>
                  <th className="text-right py-2 font-medium w-24">Rate</th>
                  <th className="text-right py-2 font-medium w-28">Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-[var(--border)]"
                  >
                    <td className="py-2">
                      {item.description || "—"}
                    </td>
                    <td className="text-right py-2">{item.quantity}</td>
                    <td className="text-right py-2">
                      {formatCurrency(item.rate)}
                    </td>
                    <td className="text-right py-2">
                      {formatCurrency(item.quantity * item.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-64 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">
                      Tax ({taxRate}%)
                    </span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base border-t border-[var(--foreground)] pt-2 mt-2">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {notes && (
              <div className="mt-8 pt-4 border-t border-[var(--border)]">
                <p className="text-xs text-[var(--muted)] uppercase tracking-wide mb-1">
                  Notes
                </p>
                <p className="text-sm whitespace-pre-line">{notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AffiliateLink
        href="#"
        label="Need more than a template?"
        description="QuickBooks offers full invoicing, payments, and accounting."
        sponsored
      />

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Number Invoices Sequentially", text: "Use a consistent numbering system (e.g., INV-2024-001) so you can track payments, spot missing invoices, and keep your books audit-ready." },
            { title: "Set Clear Payment Terms", text: "Net 15 or Net 30 are standard, but shorter terms improve cash flow. Always state the due date explicitly rather than relying on \"upon receipt.\"" },
            { title: "Include Late Payment Penalties", text: "A 1.5% monthly late fee clause encourages on-time payment. Mention it on the invoice even if you rarely enforce it." },
            { title: "Itemize Everything", text: "Break down services and products into individual line items with quantities and rates. This reduces client confusion and disputes." },
            { title: "Add Your Payment Methods", text: "List all accepted payment options (bank transfer, credit card, PayPal) with account details directly on the invoice to minimize back-and-forth." },
            { title: "Send Invoices Immediately", text: "Invoice as soon as work is delivered. Delays in sending lead to delays in payment. Same-day invoicing can cut average collection time by 2 weeks." },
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
            { step: "Enter your business details", desc: "Fill in your company name, address, and contact information. This appears in the \"From\" section of the invoice." },
            { step: "Add client information", desc: "Enter your client's name, company, and address. Double-check spelling to maintain professionalism." },
            { step: "Set invoice number and dates", desc: "Assign a unique invoice number, the issue date, and the payment due date based on your agreed terms." },
            { step: "Add line items", desc: "List each product or service with a description, quantity, and unit price. The tool calculates totals automatically." },
            { step: "Review and download", desc: "Preview your invoice, verify all amounts, then download as PDF to email or print for your client." },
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
        {[
          {
            q: "Is this invoice generator really free?",
            a: "Yes, this invoice generator is 100% free with no hidden fees, subscriptions, or signup required. You can create unlimited invoices, add line items, set tax rates, and download or print your invoices as PDF directly from your browser. Your data stays in your browser and is never stored on our servers."
          },
          {
            q: "How do I save my invoice as a PDF?",
            a: "Click the \"Download PDF\" button at the bottom of the form. Your invoice will be generated as a professional PDF file and downloaded directly to your computer — no print dialog needed. You can also use the \"Print\" button if you prefer to print a physical copy or use your browser's built-in Save as PDF option."
          },
          {
            q: "Can I add my business logo to the invoice?",
            a: "This free invoice generator focuses on clean, text-based invoices that work universally. For logo support and advanced customization like custom colors and templates, consider upgrading to a full invoicing solution like QuickBooks or FreshBooks, which also handle payment tracking and recurring invoices."
          },
          {
            q: "What information should I include on an invoice?",
            a: "A professional invoice should include your business name and contact information, the client's name and address, a unique invoice number, the invoice date and payment due date, an itemized list of services or products with quantities and rates, applicable taxes, the total amount due, and payment terms or notes."
          },
          {
            q: "How should I number my invoices?",
            a: "Invoice numbers should be unique and sequential to maintain organized records. Common formats include simple sequential numbers (INV-001, INV-002), date-based numbers (2024-001), or client-based prefixes (ACME-001). Consistent numbering helps with bookkeeping, tax filing, and resolving any payment disputes."
          },
          {
            q: "What payment terms should I put on my invoice?",
            a: "Common payment terms include Net 30 (payment due within 30 days), Net 15, or Due on Receipt. You can specify these in the Notes field. Many small businesses also include accepted payment methods, late payment penalties, and early payment discounts to encourage prompt payment from clients."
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
          How to Use This Free Invoice Generator
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Creating professional invoices shouldn&apos;t require expensive software or
          complicated signups. Our free invoice generator lets you create, preview,
          and download invoices as PDF in under a minute.
        </p>
        <h3 className="text-lg font-semibold mb-2">Steps:</h3>
        <ol className="list-decimal list-inside text-[var(--muted)] space-y-1 mb-4">
          <li>Enter your business details (name, address, email)</li>
          <li>Add your client&apos;s information</li>
          <li>Set the invoice number, date, and due date</li>
          <li>Add line items with descriptions, quantities, and rates</li>
          <li>Optionally add tax and notes</li>
          <li>Click &quot;Print / Save as PDF&quot; to download</li>
        </ol>
        <h3 className="text-lg font-semibold mb-2">
          Why Use a Free Invoice Generator?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Small business owners and freelancers often don&apos;t need a full
          accounting suite just to send an invoice. This tool gives you a clean,
          professional invoice without monthly fees. Your data stays in your
          browser — nothing is stored on our servers.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Types of Invoices for Small Businesses
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Different business situations call for different invoice types. A <strong>standard invoice</strong> is
          the most common, sent after delivering goods or services with a set payment due date. A <strong>recurring
          invoice</strong> is used for ongoing services billed at regular intervals, such as monthly retainers or
          subscriptions. A <strong>proforma invoice</strong> is a preliminary estimate sent before work begins,
          giving the client an idea of expected costs. A <strong>credit memo</strong> adjusts a previous invoice
          downward when a refund or discount is issued. Understanding which type fits your situation helps you
          maintain clear financial records and set proper expectations with clients.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Common Invoicing Mistakes to Avoid
        </h3>
        <p className="text-[var(--muted)] mb-4">
          One of the most frequent invoicing errors is sending invoices late. The longer you wait after
          completing work, the longer it takes to get paid. Another common mistake is using vague descriptions
          on line items. Instead of &quot;consulting services,&quot; write &quot;website redesign consultation,
          2 hours on January 15.&quot; Clients are more likely to pay promptly when they can clearly see what
          they are being charged for. Failing to include payment instructions is another pitfall — always list
          your accepted payment methods and account details directly on the invoice. Finally, not following up
          on overdue invoices costs small businesses thousands of dollars each year. Set a reminder to follow
          up 3 days after the due date with a polite payment reminder.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Invoice Payment Terms Explained
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Payment terms define when and how your client should pay. <strong>Net 30</strong> means payment is
          due within 30 calendar days of the invoice date. <strong>Net 15</strong> gives clients 15 days and is
          better for cash flow. <strong>Due on receipt</strong> requests immediate payment but can strain client
          relationships if not agreed upon in advance. Some businesses offer <strong>2/10 Net 30</strong>, which
          gives clients a 2% discount if they pay within 10 days, otherwise the full amount is due in 30 days.
          For larger projects, consider requiring a deposit upfront (typically 25-50%) with the balance due on
          completion. Choosing the right payment terms depends on your industry norms, your cash flow needs,
          and your relationship with each client.
        </p>
      </section>
    </div>
  );
}
