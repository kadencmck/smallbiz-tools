"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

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
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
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

  function handleCopy() {
    let text = "SALES TAX CALCULATION\n\n";
    text += `Mode: ${mode === "exclusive" ? "Tax added to price" : "Tax extracted from total"}\n`;
    if (selectedState) text += `State: ${selectedState}\n`;
    text += `Tax Rate: ${rateNum.toFixed(3)}%\n\n`;
    text += `Subtotal: ${formatCurrency(subtotal)}\n`;
    text += `Sales Tax: ${formatCurrency(taxAmount)}\n`;
    text += `Total: ${formatCurrency(total)}\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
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

        {/* Copy / Print */}
        <div className="flex gap-3 no-print lg:col-span-2">
          <button
            onClick={handleCopy}
            className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
          >
            {copied ? "Copied!" : "Copy Results"}
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
          >
            Print
          </button>
        </div>
      </div>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Use the Destination Tax Rate", text: "Most states use destination-based sourcing, meaning you charge the tax rate where your customer is located, not where your business is. Verify your state's rules." },
            { title: "Check for Tax Holidays", text: "Many states offer sales tax holidays (often back-to-school or hurricane prep). During these periods certain items are tax-exempt. Plan promotions around them." },
            { title: "Know What's Exempt", text: "Groceries, clothing, and prescription drugs are exempt in many states. SaaS and digital goods vary widely by state. Don't assume anything is taxable or exempt without checking." },
            { title: "Register Before You Collect", text: "You need a sales tax permit before collecting tax. Collecting without a permit is illegal in most states and can result in penalties." },
            { title: "Track Nexus Carefully", text: "If you sell online and exceed a state's economic nexus threshold (often $100K in sales or 200 transactions), you must collect and remit tax in that state." },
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
            { step: "Enter the item price", desc: "Type in the pre-tax price of the item or service you are purchasing or selling." },
            { step: "Enter the tax rate", desc: "Input your local sales tax rate as a percentage. Include state, county, and city rates combined if applicable." },
            { step: "View the breakdown", desc: "The tool instantly shows the tax amount and the total price including tax. Use this for receipts, invoices, or price tags." },
            { step: "Reverse-calculate if needed", desc: "If you know the total price with tax included, use the reverse calculator to find the original pre-tax amount." },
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
        {[
          {
            q: "How do I calculate sales tax on a purchase?",
            a: "To calculate sales tax, multiply the pre-tax price by the tax rate expressed as a decimal. For example, if an item costs $50 and the sales tax rate is 8%, the tax is $50 x 0.08 = $4.00, making the total $54.00. This calculator handles both adding tax to a price and extracting tax from a tax-inclusive total automatically."
          },
          {
            q: "Which US states have no sales tax?",
            a: "Five states have no state-level sales tax: Alaska, Delaware, Montana, New Hampshire, and Oregon. However, Alaska allows local municipalities to impose their own sales taxes, so some Alaska residents do pay sales tax. These states fund their budgets through other means like higher income taxes or property taxes."
          },
          {
            q: "What is the difference between tax-exclusive and tax-inclusive pricing?",
            a: "Tax-exclusive pricing shows the price before tax, with tax added at checkout, which is the standard in the United States. Tax-inclusive pricing means the displayed price already includes tax, which is common in Europe and many other countries. When extracting tax from an inclusive price, you divide by (1 + tax rate) rather than simply subtracting the tax percentage."
          },
          {
            q: "Do I need to charge sales tax for online sales?",
            a: "Since the 2018 Supreme Court ruling in South Dakota v. Wayfair, states can require online sellers to collect sales tax even without a physical presence in the state, based on economic nexus thresholds. Most states set these thresholds at $100,000 in sales or 200 transactions per year. You should track your sales by state and register to collect tax wherever you meet the threshold."
          },
          {
            q: "What items are exempt from sales tax?",
            a: "Sales tax exemptions vary significantly by state. Common exemptions include groceries (exempt in about 30 states), prescription medications, clothing (in some states like Pennsylvania and New Jersey), and certain medical devices. Many states also offer sales tax holidays, typically before the school year, when certain items can be purchased tax-free."
          },
          {
            q: "How do combined state and local tax rates work?",
            a: "Your total sales tax rate is the sum of the state rate plus any county, city, and special district taxes. For example, in Los Angeles, California, the combined rate is about 9.5%, which includes the 7.25% state rate plus local additions. This calculator uses state-level rates, but your actual rate may be higher depending on your specific locality."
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

      <AffiliateLink
        href="https://www.taxjar.com"
        label="Automate sales tax with TaxJar"
        description="TaxJar automatically calculates, collects, and files sales tax across all states for your business."
      />
    </div>
  );
}
