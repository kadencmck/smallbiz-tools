"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

const STATE_TAX_RATES: Record<string, number> = {
  Alabama: 4.0,
  Alaska: 0.0,
  Arizona: 5.6,
  Arkansas: 6.5,
  California: 7.25,
  Colorado: 2.9,
  Connecticut: 6.35,
  Delaware: 0.0,
  Florida: 6.0,
  Georgia: 4.0,
  Hawaii: 4.0,
  Idaho: 6.0,
  Illinois: 6.25,
  Indiana: 7.0,
  Iowa: 6.0,
  Kansas: 6.5,
  Kentucky: 6.0,
  Louisiana: 4.45,
  Maine: 5.5,
  Maryland: 6.0,
  Massachusetts: 6.25,
  Michigan: 6.0,
  Minnesota: 6.875,
  Mississippi: 7.0,
  Missouri: 4.225,
  Montana: 0.0,
  Nebraska: 5.5,
  Nevada: 6.85,
  "New Hampshire": 0.0,
  "New Jersey": 6.625,
  "New Mexico": 5.0,
  "New York": 4.0,
  "North Carolina": 4.75,
  "North Dakota": 5.0,
  Ohio: 5.75,
  Oklahoma: 4.5,
  Oregon: 0.0,
  Pennsylvania: 6.0,
  "Rhode Island": 7.0,
  "South Carolina": 6.0,
  "South Dakota": 4.5,
  Tennessee: 7.0,
  Texas: 6.25,
  Utah: 6.1,
  Vermont: 6.0,
  Virginia: 5.3,
  Washington: 6.5,
  "West Virginia": 6.0,
  Wisconsin: 5.0,
  Wyoming: 4.0,
  "District of Columbia": 6.0,
};

const stateNames = Object.keys(STATE_TAX_RATES).sort();

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function SalesTaxCalculator() {
  const [price, setPrice] = useState<string>("");
  const [taxRate, setTaxRate] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const priceNum = parseFloat(price) || 0;
  const rateNum = parseFloat(taxRate) || 0;

  let taxAmount = 0;
  let subtotal = 0;
  let total = 0;

  if (mode === "exclusive") {
    subtotal = priceNum;
    taxAmount = priceNum * (rateNum / 100);
    total = subtotal + taxAmount;
  } else {
    total = priceNum;
    subtotal = priceNum / (1 + rateNum / 100);
    taxAmount = total - subtotal;
  }

  function handleStateChange(stateName: string) {
    setSelectedState(stateName);
    if (stateName && STATE_TAX_RATES[stateName] !== undefined) {
      setTaxRate(String(STATE_TAX_RATES[stateName]));
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Sales Tax Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate sales tax for any US state. Add tax to a price or extract tax
          from a total. Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          {/* Mode Toggle */}
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              Calculation Mode
            </legend>
            <div className="flex gap-2">
              <button
                onClick={() => setMode("exclusive")}
                className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
                  mode === "exclusive"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                Add Tax to Price
              </button>
              <button
                onClick={() => setMode("inclusive")}
                className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
                  mode === "inclusive"
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                Extract Tax from Total
              </button>
            </div>
            <p className="text-xs text-[var(--muted)] mt-2">
              {mode === "exclusive"
                ? "Enter the pre-tax price. Tax will be added on top."
                : "Enter the total (tax-inclusive) amount. Tax will be extracted."}
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              {mode === "exclusive" ? "Pre-Tax Price" : "Total (Tax Included)"}
            </legend>
            <div className="flex items-center gap-2">
              <span className="text-[var(--muted)]">$</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter amount"
                className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={0.01}
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Tax Rate</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Select a US State (optional)
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm mt-1"
                >
                  <option value="">-- Custom Rate --</option>
                  {stateNames.map((name) => (
                    <option key={name} value={name}>
                      {name} ({STATE_TAX_RATES[name]}%)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Tax Rate (%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={taxRate}
                    onChange={(e) => {
                      setTaxRate(e.target.value);
                      setSelectedState("");
                    }}
                    placeholder="Tax rate"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    max={100}
                    step={0.001}
                  />
                  <span className="text-[var(--muted)]">%</span>
                </div>
              </div>
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <h3 className="font-medium mb-4">Tax Breakdown</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">
                    {mode === "exclusive" ? "Pre-Tax Price" : "Subtotal (before tax)"}
                  </td>
                  <td className="py-3 text-right font-medium">
                    {formatCurrency(subtotal)}
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">
                    Tax Rate
                  </td>
                  <td className="py-3 text-right font-medium">
                    {rateNum.toFixed(3)}%
                  </td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">Sales Tax</td>
                  <td className="py-3 text-right font-medium text-red-600">
                    +{formatCurrency(taxAmount)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-base">Total</td>
                  <td className="py-3 text-right font-bold text-xl text-green-600">
                    {formatCurrency(total)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {selectedState && (
            <div className="border border-[var(--border)] rounded-lg p-6">
              <h3 className="font-medium mb-2">
                {selectedState} Sales Tax Info
              </h3>
              <p className="text-sm text-[var(--muted)]">
                The state-level sales tax rate for {selectedState} is{" "}
                {STATE_TAX_RATES[selectedState]}%. Note that many localities
                impose additional taxes, so your actual rate may be higher.
                {STATE_TAX_RATES[selectedState] === 0 &&
                  ` ${selectedState} is one of the states with no state-level sales tax.`}
              </p>
            </div>
          )}

          {/* Quick reference */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Quick Reference: Common Amounts</h3>
            {priceNum > 0 && rateNum > 0 ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    <th className="py-2 text-left text-[var(--muted)]">Qty</th>
                    <th className="py-2 text-right text-[var(--muted)]">Subtotal</th>
                    <th className="py-2 text-right text-[var(--muted)]">Tax</th>
                    <th className="py-2 text-right text-[var(--muted)]">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 5, 10, 25].map((qty) => {
                    const qSub = subtotal * qty;
                    const qTax = taxAmount * qty;
                    const qTotal = total * qty;
                    return (
                      <tr key={qty} className="border-b border-[var(--border)]">
                        <td className="py-2">{qty}</td>
                        <td className="py-2 text-right">{formatCurrency(qSub)}</td>
                        <td className="py-2 text-right text-red-600">{formatCurrency(qTax)}</td>
                        <td className="py-2 text-right font-medium">{formatCurrency(qTotal)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p className="text-sm text-[var(--muted)]">
                Enter a price and tax rate to see a quick reference table.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How Sales Tax Works in the United States
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Sales tax is a consumption tax charged at the point of sale on goods
          and certain services. In the United States, sales tax is imposed at
          both the state and local levels, meaning the actual rate you pay can
          vary significantly depending on your location. As of 2024, five states
          have no state-level sales tax: Alaska, Delaware, Montana, New
          Hampshire, and Oregon. However, some localities within Alaska do impose
          their own sales tax.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Tax-Exclusive vs. Tax-Inclusive Pricing
        </h3>
        <p className="text-[var(--muted)] mb-4">
          In the US, prices are typically displayed without tax (tax-exclusive),
          meaning the tax is added at checkout. This is different from many other
          countries where prices already include tax (tax-inclusive). When
          working backwards from a tax-inclusive total, you divide by (1 + tax
          rate) to find the pre-tax price, rather than simply subtracting the
          tax percentage. For example, if an item costs $107 including 7% tax,
          the pre-tax price is $107 / 1.07 = $100, not $107 - $7.49.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Why Sales Tax Rates Vary
        </h3>
        <p className="text-[var(--muted)] mb-4">
          State sales tax rates range from 0% to 7.25% (California has the
          highest state rate). On top of the state rate, counties, cities, and
          special districts can add their own taxes. This means combined rates
          can exceed 10% in some areas. Businesses selling across state lines
          need to be aware of nexus laws, which determine where they are
          required to collect and remit sales tax. The 2018 Supreme Court
          decision in South Dakota v. Wayfair established that states can
          require online sellers to collect sales tax even without a physical
          presence in the state, based on economic activity thresholds.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Sales Tax Tips for Small Businesses
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Small businesses should register for a sales tax permit in every state
          where they have nexus, charge the correct combined rate for each
          customer&apos;s location, file returns on time, and keep detailed
          records. Many states offer exemptions for certain categories of goods
          such as groceries, clothing, or prescription medications. Using a
          sales tax calculator helps ensure accuracy and avoid costly
          under-collection or over-collection errors.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
