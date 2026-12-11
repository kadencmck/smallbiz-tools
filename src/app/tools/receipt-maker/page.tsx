"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

interface ReceiptItem {
  id: string;
  name: string;
  price: number;
}

let idCounter = 0;
function generateId() {
  idCounter += 1;
  return "ri-" + idCounter + "-" + Date.now();
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function ReceiptMaker() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [storeName, setStoreName] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [receiptDate, setReceiptDate] = useState("");
  const [taxRate, setTaxRate] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [items, setItems] = useState<ReceiptItem[]>([
    { id: "initial", name: "", price: 0 },
  ]);

  useEffect(() => {
    setReceiptDate(new Date().toISOString().split("T")[0]);
  }, []);

  function addItem() {
    setItems([...items, { id: generateId(), name: "", price: 0 }]);
  }

  function removeItem(id: string) {
    if (items.length === 1) return;
    setItems(items.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof ReceiptItem, value: string | number) {
    setItems(
      items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  function handlePrint() {
    window.print();
  }

  function formatDate(dateStr: string) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${m}/${d}/${y}`;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Receipt Maker</h1>
        <p className="text-[var(--muted)]">
          Generate a professional receipt in seconds. Add your items, customize
          the details, and print or save as PDF.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6 no-print">
          {/* Store Info */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Store Information</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Store Name"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <textarea
                placeholder="Store Address"
                value={storeAddress}
                onChange={(e) => setStoreAddress(e.target.value)}
                rows={2}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          {/* Receipt Details */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Receipt Details</legend>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Date</label>
                <input
                  type="date"
                  value={receiptDate}
                  onChange={(e) => setReceiptDate(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option>Cash</option>
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Check</option>
                  <option>Mobile Payment</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Items */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Items</legend>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-2 items-start">
                  <input
                    type="text"
                    placeholder="Item name"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-[var(--muted)] text-sm">$</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={item.price || ""}
                      onChange={(e) =>
                        updateItem(item.id, "price", Number(e.target.value))
                      }
                      className="w-24 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      min={0}
                      step={0.01}
                    />
                  </div>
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
                + Add Item
              </button>
            </div>
          </fieldset>

          {/* Tax */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Tax</legend>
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
          </fieldset>

          <button
            onClick={handlePrint}
            className="w-full bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            Print / Save as PDF
          </button>
        </div>

        {/* Receipt Preview */}
        <div>
          <div className="border border-[var(--border)] rounded-lg bg-white p-4 print:border-none print:p-0 flex justify-center">
            <div className="w-full max-w-xs font-mono text-sm text-gray-800">
              {/* Receipt Header */}
              <div className="text-center border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                <p className="text-lg font-bold tracking-wide">
                  {storeName || "STORE NAME"}
                </p>
                {storeAddress && (
                  <p className="text-xs text-gray-500 whitespace-pre-line mt-1">
                    {storeAddress}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  {formatDate(receiptDate)}
                </p>
              </div>

              {/* Items */}
              <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between py-0.5">
                    <span className="truncate mr-2">
                      {item.name || "Item"}
                    </span>
                    <span className="whitespace-nowrap">
                      {formatCurrency(item.price)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {taxRate > 0 && (
                  <div className="flex justify-between text-gray-500">
                    <span>Tax ({taxRate}%)</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-base border-t border-dashed border-gray-300 pt-1 mt-1">
                  <span>TOTAL</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="border-t-2 border-dashed border-gray-300 pt-3 mb-3">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Payment</span>
                  <span>{paymentMethod}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center text-xs text-gray-400 pt-2 border-t-2 border-dashed border-gray-300">
                <p>Thank you for your purchase!</p>
                <p className="mt-1">* * * * * * * * * *</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Always Include a Date", text: "Receipts without dates are essentially useless for bookkeeping and tax purposes. Include the exact transaction date every time." },
            { title: "Match Your Business Name Exactly", text: "Use the same business name that appears on your tax filings and bank account. Inconsistencies cause problems during audits." },
            { title: "Keep Copies for Your Records", text: "Store a digital copy of every receipt you issue. If a customer disputes a charge, your copy is your proof of the transaction." },
            { title: "Include Payment Method", text: "Note whether payment was made by cash, check, credit card, or other method. This simplifies bank reconciliation at month-end." },
            { title: "Add Tax Breakdown When Applicable", text: "Show the subtotal, tax rate, tax amount, and total separately. Some clients need this breakdown for their own tax deductions." },
            { title: "Use Unique Receipt Numbers", text: "Sequential receipt numbers help you track sales volume and make it easy to look up specific transactions when customers call." },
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
            { step: "Enter your business information", desc: "Add your business name, address, and phone number. This identifies you as the seller on the receipt." },
            { step: "Fill in transaction details", desc: "Enter the date, receipt number, and payment method for the transaction." },
            { step: "Add purchased items", desc: "List each item or service with its price. Add multiple items as needed and the tool will calculate the total." },
            { step: "Apply tax if needed", desc: "Enter your local sales tax rate and the tool will compute the tax amount and grand total automatically." },
            { step: "Generate and share", desc: "Preview the receipt, then print it directly or download it as a PDF to email to your customer." },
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
            q: "Is this receipt maker free to use?",
            a: "Yes, this receipt maker is completely free with no signup, subscription, or hidden fees. You can create unlimited receipts, add as many line items as you need, and print or save them as PDF directly from your browser. All data stays in your browser and is never sent to any server."
          },
          {
            q: "Can I use this receipt for tax purposes?",
            a: "Receipts generated with this tool contain all the essential information needed for tax documentation: business name, date, itemized list of goods or services, tax amount, total, and payment method. However, you should consult with your accountant about specific requirements in your jurisdiction, as some localities may require additional details like a tax ID number."
          },
          {
            q: "How do I save a receipt as a PDF?",
            a: "Click the \"Print / Save as PDF\" button, then in the print dialog select \"Save as PDF\" as the printer destination. The receipt will be saved in its thermal-receipt style format. This works in all modern browsers including Chrome, Firefox, Safari, and Edge."
          },
          {
            q: "What is the difference between a receipt and an invoice?",
            a: "A receipt is proof of a completed payment and is given after money has been received. An invoice is a request for payment and is sent before the transaction is complete. Receipts typically include the payment method and confirm the transaction is done, while invoices include payment terms and due dates for future payment."
          },
          {
            q: "Can I customize the receipt format?",
            a: "This receipt maker generates receipts in a classic thermal-receipt style that is universally recognized. You can customize the store name, address, date, payment method, tax rate, and all line items. For more advanced customization like logos, custom fonts, or different layouts, consider a point-of-sale system like Square or Shopify POS."
          },
          {
            q: "Do I need to give customers a receipt?",
            a: "Receipt requirements vary by state and country. Many US states require businesses to offer receipts for transactions over a certain amount, and some require them for all sales. Even where not legally required, providing receipts is a best practice for customer trust, return processing, warranty claims, and your own bookkeeping accuracy."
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
          How to Use This Free Receipt Maker
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Creating receipts for your small business or personal transactions has
          never been easier. Our free receipt maker lets you generate
          professional-looking receipts in just a few clicks, with no account or
          software download required. Simply fill in your store details, add your
          line items with prices, set the tax rate, and choose a payment method.
          The receipt preview updates in real time so you can see exactly what
          your receipt will look like before printing.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Why Do You Need a Receipt Generator?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Receipts serve as proof of purchase for both buyers and sellers. They
          are essential for bookkeeping, tax reporting, expense tracking, and
          handling returns or exchanges. For small businesses that do not use a
          point-of-sale system, a receipt generator provides a simple way to
          create professional documentation for every transaction. Having
          organized receipts also helps during tax season, making it easier to
          categorize deductible business expenses and demonstrate revenue to
          accountants or auditors.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Tips for Professional Receipts
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Always include your full business name and address so the receipt is
          clearly identified. List every item or service with its individual
          price so there is no ambiguity. Including the tax rate and total makes
          the receipt complete and useful for accounting. Specifying the payment
          method (cash, credit card, check, etc.) adds another layer of
          record-keeping that benefits both the business and the customer. Use
          the print button to save your receipt as a PDF for digital
          record-keeping, or print it directly for in-person transactions.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.waveapps.com"
        label="Manage receipts and invoicing with Wave"
        description="Wave offers free invoicing, receipt scanning, and accounting software built for small businesses."
      />
    </div>
  );
}
