"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
    </div>
  );
}
