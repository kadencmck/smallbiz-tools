"use client";

import { useState, useRef, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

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

  function handlePrint() {
    window.print();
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
            <div className="grid grid-cols-3 gap-3">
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

          <button
            onClick={handlePrint}
            className="w-full bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            Print / Save as PDF
          </button>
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
      </section>
    </div>
  );
}
