"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

interface ReceiptItem {
  id: string;
  name: string;
  price: number;
}

interface ServiceLine {
  id: string;
  description: string;
  rate: number;
  hours: number;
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

const TABS = [
  { key: "sales", label: "Sales Receipt" },
  { key: "service", label: "Service Receipt" },
  { key: "donation", label: "Donation Receipt" },
] as const;

export default function ReceiptMaker() {
  const [activeTab, setActiveTab] = useState<string>("sales");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Shared fields
  const [storeName, setStoreName] = useState("");
  const [storeAddress, setStoreAddress] = useState("");
  const [receiptDate, setReceiptDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  // Sales receipt fields
  const [taxRate, setTaxRate] = useState<number>(0);
  const [items, setItems] = useState<ReceiptItem[]>([
    { id: "initial", name: "", price: 0 },
  ]);

  // Service receipt fields
  const [clientName, setClientName] = useState("");
  const [serviceLines, setServiceLines] = useState<ServiceLine[]>([
    { id: "svc-initial", description: "", rate: 0, hours: 0 },
  ]);
  const [serviceTaxRate, setServiceTaxRate] = useState<number>(0);

  // Donation receipt fields
  const [donorName, setDonorName] = useState("");
  const [donorAddress, setDonorAddress] = useState("");
  const [orgEin, setOrgEin] = useState("");
  const [donationAmount, setDonationAmount] = useState<number>(0);
  const [donationDescription, setDonationDescription] = useState("");
  const [isTaxDeductible, setIsTaxDeductible] = useState(true);
  const [goodsProvided, setGoodsProvided] = useState(false);
  const [goodsValue, setGoodsValue] = useState<number>(0);

  useEffect(() => {
    setReceiptDate(new Date().toISOString().split("T")[0]);
  }, []);

  // Sales helpers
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

  // Service helpers
  function addServiceLine() {
    setServiceLines([...serviceLines, { id: generateId(), description: "", rate: 0, hours: 0 }]);
  }
  function removeServiceLine(id: string) {
    if (serviceLines.length === 1) return;
    setServiceLines(serviceLines.filter((s) => s.id !== id));
  }
  function updateServiceLine(id: string, field: keyof ServiceLine, value: string | number) {
    setServiceLines(
      serviceLines.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  }

  // Calculations
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const serviceSubtotal = serviceLines.reduce((sum, s) => sum + s.rate * s.hours, 0);
  const serviceTax = serviceSubtotal * (serviceTaxRate / 100);
  const serviceTotal = serviceSubtotal + serviceTax;

  const deductibleAmount = goodsProvided ? Math.max(0, donationAmount - goodsValue) : donationAmount;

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
          Generate a professional receipt in seconds. Choose a receipt type, fill
          in the details, and print or save as PDF.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-[var(--border)] mb-8 no-print">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.key
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6 no-print">
          {/* Business/Org Info - shared across all tabs */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              {activeTab === "donation" ? "Organization Information" : "Business Information"}
            </legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder={activeTab === "donation" ? "Organization Name" : "Business Name"}
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <textarea
                placeholder={activeTab === "donation" ? "Organization Address" : "Business Address"}
                value={storeAddress}
                onChange={(e) => setStoreAddress(e.target.value)}
                rows={2}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              {activeTab === "donation" && (
                <input
                  type="text"
                  placeholder="EIN (e.g., 12-3456789)"
                  value={orgEin}
                  onChange={(e) => setOrgEin(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              )}
            </div>
          </fieldset>

          {/* Receipt Details - shared */}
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

          {/* === SALES TAB FORM === */}
          {activeTab === "sales" && (
            <>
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
            </>
          )}

          {/* === SERVICE TAB FORM === */}
          {activeTab === "service" && (
            <>
              <fieldset className="border border-[var(--border)] rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Client Information</legend>
                <input
                  type="text"
                  placeholder="Client Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </fieldset>

              <fieldset className="border border-[var(--border)] rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Services Performed</legend>
                <div className="space-y-3">
                  {serviceLines.map((svc) => (
                    <div key={svc.id} className="flex gap-2 items-start flex-wrap">
                      <input
                        type="text"
                        placeholder="Service description"
                        value={svc.description}
                        onChange={(e) => updateServiceLine(svc.id, "description", e.target.value)}
                        className="flex-1 min-w-[140px] border border-[var(--border)] rounded px-3 py-2 text-sm"
                      />
                      <div className="flex items-center gap-1">
                        <span className="text-[var(--muted)] text-xs">$/hr</span>
                        <input
                          type="number"
                          placeholder="Rate"
                          value={svc.rate || ""}
                          onChange={(e) => updateServiceLine(svc.id, "rate", Number(e.target.value))}
                          className="w-20 border border-[var(--border)] rounded px-3 py-2 text-sm"
                          min={0}
                          step={0.01}
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[var(--muted)] text-xs">hrs</span>
                        <input
                          type="number"
                          placeholder="Hours"
                          value={svc.hours || ""}
                          onChange={(e) => updateServiceLine(svc.id, "hours", Number(e.target.value))}
                          className="w-20 border border-[var(--border)] rounded px-3 py-2 text-sm"
                          min={0}
                          step={0.25}
                        />
                      </div>
                      <button
                        onClick={() => removeServiceLine(svc.id)}
                        className="text-red-400 hover:text-red-600 px-2 py-2 text-sm"
                        aria-label="Remove service"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addServiceLine}
                    className="text-sm text-[var(--accent)] hover:underline"
                  >
                    + Add Service
                  </button>
                </div>
              </fieldset>

              <fieldset className="border border-[var(--border)] rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Tax</legend>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-[var(--muted)]">Tax Rate %</label>
                  <input
                    type="number"
                    value={serviceTaxRate || ""}
                    onChange={(e) => setServiceTaxRate(Number(e.target.value))}
                    className="w-24 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={0.01}
                  />
                </div>
              </fieldset>
            </>
          )}

          {/* === DONATION TAB FORM === */}
          {activeTab === "donation" && (
            <>
              <fieldset className="border border-[var(--border)] rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Donor Information</legend>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Donor Name"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                  <textarea
                    placeholder="Donor Address"
                    value={donorAddress}
                    onChange={(e) => setDonorAddress(e.target.value)}
                    rows={2}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </fieldset>

              <fieldset className="border border-[var(--border)] rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Donation Details</legend>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-[var(--muted)]">Donation Amount</label>
                    <div className="flex items-center gap-1">
                      <span className="text-[var(--muted)] text-sm">$</span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={donationAmount || ""}
                        onChange={(e) => setDonationAmount(Number(e.target.value))}
                        className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                        min={0}
                        step={0.01}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[var(--muted)]">Description / Purpose</label>
                    <input
                      type="text"
                      placeholder="e.g., General Fund, Building Campaign"
                      value={donationDescription}
                      onChange={(e) => setDonationDescription(e.target.value)}
                      className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="taxDeductible"
                      checked={isTaxDeductible}
                      onChange={(e) => setIsTaxDeductible(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="taxDeductible" className="text-sm">Tax-deductible contribution</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="goodsProvided"
                      checked={goodsProvided}
                      onChange={(e) => setGoodsProvided(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="goodsProvided" className="text-sm">Goods or services were provided in exchange</label>
                  </div>
                  {goodsProvided && (
                    <div>
                      <label className="text-xs text-[var(--muted)]">Fair Market Value of Goods/Services</label>
                      <div className="flex items-center gap-1">
                        <span className="text-[var(--muted)] text-sm">$</span>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={goodsValue || ""}
                          onChange={(e) => setGoodsValue(Number(e.target.value))}
                          className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                          min={0}
                          step={0.01}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </fieldset>
            </>
          )}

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

              {/* === SALES RECEIPT PREVIEW === */}
              {activeTab === "sales" && (
                <>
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
                  <div className="border-t-2 border-dashed border-gray-300 pt-3 mb-3">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Payment</span>
                      <span>{paymentMethod}</span>
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-400 pt-2 border-t-2 border-dashed border-gray-300">
                    <p>Thank you for your purchase!</p>
                    <p className="mt-1">* * * * * * * * * *</p>
                  </div>
                </>
              )}

              {/* === SERVICE RECEIPT PREVIEW === */}
              {activeTab === "service" && (
                <>
                  <div className="text-center border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                    <p className="text-lg font-bold tracking-wide">
                      {storeName || "BUSINESS NAME"}
                    </p>
                    {storeAddress && (
                      <p className="text-xs text-gray-500 whitespace-pre-line mt-1">
                        {storeAddress}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      SERVICE RECEIPT
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(receiptDate)}
                    </p>
                  </div>
                  {clientName && (
                    <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                      <p className="text-xs text-gray-500">Bill To:</p>
                      <p className="font-semibold">{clientName}</p>
                    </div>
                  )}
                  <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Service</span>
                      <span>Rate x Hrs</span>
                    </div>
                    {serviceLines.map((svc) => (
                      <div key={svc.id} className="py-0.5">
                        <div className="flex justify-between">
                          <span className="truncate mr-2">
                            {svc.description || "Service"}
                          </span>
                          <span className="whitespace-nowrap">
                            {formatCurrency(svc.rate * svc.hours)}
                          </span>
                        </div>
                        <div className="text-xs text-gray-400">
                          {formatCurrency(svc.rate)}/hr x {svc.hours} hrs
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1 mb-3">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatCurrency(serviceSubtotal)}</span>
                    </div>
                    {serviceTaxRate > 0 && (
                      <div className="flex justify-between text-gray-500">
                        <span>Tax ({serviceTaxRate}%)</span>
                        <span>{formatCurrency(serviceTax)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-base border-t border-dashed border-gray-300 pt-1 mt-1">
                      <span>TOTAL</span>
                      <span>{formatCurrency(serviceTotal)}</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-dashed border-gray-300 pt-3 mb-3">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Payment</span>
                      <span>{paymentMethod}</span>
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-400 pt-2 border-t-2 border-dashed border-gray-300">
                    <p>Thank you for your business!</p>
                    <p className="mt-1">* * * * * * * * * *</p>
                  </div>
                </>
              )}

              {/* === DONATION RECEIPT PREVIEW === */}
              {activeTab === "donation" && (
                <>
                  <div className="text-center border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                    <p className="text-lg font-bold tracking-wide">
                      {storeName || "ORGANIZATION NAME"}
                    </p>
                    {storeAddress && (
                      <p className="text-xs text-gray-500 whitespace-pre-line mt-1">
                        {storeAddress}
                      </p>
                    )}
                    {orgEin && (
                      <p className="text-xs text-gray-500 mt-1">
                        EIN: {orgEin}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      DONATION RECEIPT
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(receiptDate)}
                    </p>
                  </div>
                  {donorName && (
                    <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                      <p className="text-xs text-gray-500">Received From:</p>
                      <p className="font-semibold">{donorName}</p>
                      {donorAddress && (
                        <p className="text-xs text-gray-500 whitespace-pre-line">{donorAddress}</p>
                      )}
                    </div>
                  )}
                  <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3 space-y-1">
                    <div className="flex justify-between">
                      <span>Donation Amount</span>
                      <span className="font-bold">{formatCurrency(donationAmount)}</span>
                    </div>
                    {donationDescription && (
                      <div className="text-xs text-gray-500">
                        Purpose: {donationDescription}
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Payment Method</span>
                      <span>{paymentMethod}</span>
                    </div>
                  </div>
                  {goodsProvided && (
                    <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3 space-y-1 text-xs">
                      <p className="text-gray-500">Goods/services provided in exchange:</p>
                      <div className="flex justify-between">
                        <span>Fair Market Value</span>
                        <span>{formatCurrency(goodsValue)}</span>
                      </div>
                      <div className="flex justify-between font-semibold text-sm">
                        <span>Tax-Deductible Amount</span>
                        <span>{formatCurrency(deductibleAmount)}</span>
                      </div>
                    </div>
                  )}
                  {!goodsProvided && isTaxDeductible && (
                    <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                      <p className="text-xs text-gray-500">
                        No goods or services were provided in exchange for this contribution.
                      </p>
                      <div className="flex justify-between font-semibold text-sm mt-1">
                        <span>Tax-Deductible Amount</span>
                        <span>{formatCurrency(donationAmount)}</span>
                      </div>
                    </div>
                  )}
                  <div className="text-center text-xs text-gray-400 pt-2 border-t-2 border-dashed border-gray-300">
                    {isTaxDeductible && (
                      <p className="mb-1">
                        This organization is a 501(c)(3) tax-exempt entity. Your contribution may be tax-deductible.
                      </p>
                    )}
                    <p>Thank you for your generous donation!</p>
                    <p className="mt-1">* * * * * * * * * *</p>
                  </div>
                </>
              )}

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
