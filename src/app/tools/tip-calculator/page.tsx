"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

const TIP_PRESETS = [15, 18, 20, 25];

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState<string>("");
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [customTip, setCustomTip] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);
  const [splitCount, setSplitCount] = useState<number>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bill = parseFloat(billAmount) || 0;
  const activeTip = isCustom ? (parseFloat(customTip) || 0) : tipPercent;
  const tipAmount = bill * (activeTip / 100);
  const totalAmount = bill + tipAmount;
  const perPerson = splitCount > 0 ? totalAmount / splitCount : totalAmount;
  const tipPerPerson = splitCount > 0 ? tipAmount / splitCount : tipAmount;

  function handlePresetClick(pct: number) {
    setTipPercent(pct);
    setIsCustom(false);
    setCustomTip("");
  }

  function handleCustomChange(value: string) {
    setCustomTip(value);
    setIsCustom(true);
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tip Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate tips and split the bill easily. Fast, free, no signup.
        </p>
      </div>

      <div className="border border-[var(--border)] rounded-lg p-6 space-y-6">
        {/* Bill Amount */}
        <div>
          <label className="text-sm font-medium mb-2 block">Bill Amount</label>
          <div className="flex items-center gap-2">
            <span className="text-lg text-[var(--muted)]">$</span>
            <input
              type="number"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              placeholder="0.00"
              className="flex-1 border border-[var(--border)] rounded px-3 py-3 text-lg"
              min={0}
              step={0.01}
              inputMode="decimal"
            />
          </div>
        </div>

        {/* Tip Percentage */}
        <div>
          <label className="text-sm font-medium mb-2 block">Tip Percentage</label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 mb-3">
            {TIP_PRESETS.map((pct) => (
              <button
                key={pct}
                onClick={() => handlePresetClick(pct)}
                className={`py-3 rounded font-medium text-sm transition-colors ${
                  !isCustom && tipPercent === pct
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] hover:bg-[var(--surface)]"
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[var(--muted)]">Custom:</span>
            <input
              type="number"
              value={customTip}
              onChange={(e) => handleCustomChange(e.target.value)}
              onFocus={() => setIsCustom(true)}
              placeholder="Enter %"
              className={`flex-1 border rounded px-3 py-2 text-sm ${
                isCustom
                  ? "border-[var(--accent)]"
                  : "border-[var(--border)]"
              }`}
              min={0}
              max={100}
              step={1}
              inputMode="decimal"
            />
            <span className="text-sm text-[var(--muted)]">%</span>
          </div>
        </div>

        {/* Split */}
        <div>
          <label className="text-sm font-medium mb-2 block">Split Between</label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSplitCount(Math.max(1, splitCount - 1))}
              className="w-10 h-10 rounded border border-[var(--border)] flex items-center justify-center text-lg font-medium hover:bg-[var(--surface)] transition-colors"
              aria-label="Decrease split count"
            >
              -
            </button>
            <span className="text-2xl font-bold w-12 text-center">
              {splitCount}
            </span>
            <button
              onClick={() => setSplitCount(splitCount + 1)}
              className="w-10 h-10 rounded border border-[var(--border)] flex items-center justify-center text-lg font-medium hover:bg-[var(--surface)] transition-colors"
              aria-label="Increase split count"
            >
              +
            </button>
            <span className="text-sm text-[var(--muted)]">
              {splitCount === 1 ? "person" : "people"}
            </span>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-[var(--border)]" />

        {/* Results */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-[var(--muted)]">Tip ({activeTip}%)</span>
            <span className="text-lg font-medium">{formatCurrency(tipAmount)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-[var(--muted)]">Total</span>
            <span className="text-lg font-medium">{formatCurrency(totalAmount)}</span>
          </div>

          {splitCount > 1 && (
            <>
              <hr className="border-[var(--border)]" />
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--muted)]">Tip per person</span>
                <span className="text-lg font-medium">
                  {formatCurrency(tipPerPerson)}
                </span>
              </div>
            </>
          )}

          <div className="flex justify-between items-center bg-[var(--surface)] rounded-lg p-4 -mx-1">
            <span className="font-medium">
              {splitCount > 1 ? "Per Person" : "You Pay"}
            </span>
            <span className="text-2xl font-bold text-[var(--accent)]">
              {formatCurrency(perPerson)}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Reference */}
      {bill > 0 && (
        <div className="border border-[var(--border)] rounded-lg p-4 mt-6">
          <h3 className="text-sm font-medium mb-3">Quick Reference</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-2 text-[var(--muted)] font-medium">Tip %</th>
                <th className="text-right py-2 text-[var(--muted)] font-medium">Tip</th>
                <th className="text-right py-2 text-[var(--muted)] font-medium">Total</th>
                {splitCount > 1 && (
                  <th className="text-right py-2 text-[var(--muted)] font-medium">Per Person</th>
                )}
              </tr>
            </thead>
            <tbody>
              {[10, 15, 18, 20, 25, 30].map((pct) => {
                const t = bill * (pct / 100);
                const tot = bill + t;
                return (
                  <tr
                    key={pct}
                    className={`border-b border-[var(--border)] ${
                      pct === activeTip ? "bg-[var(--surface)] font-medium" : ""
                    }`}
                  >
                    <td className="py-2">{pct}%</td>
                    <td className="py-2 text-right">{formatCurrency(t)}</td>
                    <td className="py-2 text-right">{formatCurrency(tot)}</td>
                    {splitCount > 1 && (
                      <td className="py-2 text-right">
                        {formatCurrency(tot / splitCount)}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Calculate Tips: A Complete Guide
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Tipping is a customary practice in many countries, particularly in
          the United States, where it represents a significant portion of
          service workers&apos; income. Understanding how to calculate tips
          correctly ensures you compensate service providers fairly while
          managing your own budget. The basic formula is simple: multiply
          your bill amount by the tip percentage expressed as a decimal. For
          example, a 20% tip on a $50 bill is $50 times 0.20, which equals
          $10.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Standard Tipping Percentages
        </h3>
        <p className="text-[var(--muted)] mb-4">
          In the United States, the generally accepted tipping range for
          restaurant service is 15% to 20% of the pre-tax bill. A 15% tip
          is considered standard for adequate service, while 18% to 20% is
          appropriate for good service. For exceptional service, 25% or more
          is a generous gesture. For quick-service restaurants, coffee shops,
          and takeout orders, tips of 10% to 15% are common but not always
          expected. It is important to base your tip on the pre-tax subtotal
          rather than the total amount that includes sales tax.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Splitting the Bill
        </h3>
        <p className="text-[var(--muted)] mb-4">
          When dining with a group, splitting the bill evenly is the simplest
          approach. Divide the total (bill plus tip) by the number of people
          to determine each person&apos;s share. Some groups prefer to split
          the tip separately from the food, while others simply divide
          everything equally. For large parties of six or more, many
          restaurants automatically add a gratuity of 18% to 20%, so check
          your bill before adding an additional tip. This calculator handles
          all these scenarios, making it easy to figure out what everyone
          owes regardless of party size.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Tip on the Pre-Tax Amount", text: "Tips should be calculated on the food and drink subtotal, not the tax-inclusive total. Tax is paid to the government, not for the service you received." },
            { title: "20% Is the New Standard for Good Service", text: "While 15% was once the norm, 20% has become the standard tip for good service at sit-down restaurants in the US. Reserve 15% for below-average service." },
            { title: "Round Up for Easy Splitting", text: "When splitting a bill, round each person's share up to the nearest dollar. It makes payment simpler and slightly increases the tip, which servers appreciate." },
            { title: "Tip on the Original Price for Discounts", text: "If you used a coupon, got a discount, or a comp, tip based on what the bill would have been at full price. The server did the same amount of work regardless of your discount." },
            { title: "Know When Gratuity Is Included", text: "Many restaurants add automatic gratuity (usually 18-20%) for parties of 6 or more. Check your bill before adding an additional tip on top." },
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
            { step: "Enter your bill amount", desc: "Type in the pre-tax subtotal from your receipt. This is the amount your tip should be based on." },
            { step: "Select or enter a tip percentage", desc: "Choose from the preset buttons (15%, 18%, 20%, 25%) or enter a custom percentage. The tip amount and total update instantly." },
            { step: "Set the number of people splitting", desc: "If you're splitting the bill, enter the number of people. The calculator shows each person's share of both the tip and the total." },
            { step: "Review per-person amounts", desc: "Check the per-person breakdown to make sure the split is fair, then pay your share with confidence." },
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
              q: "How much should you tip at a restaurant?",
              a: "In the United States, the standard tip for restaurant service is 15-20% of the pre-tax bill. A 15% tip is appropriate for satisfactory service, 18-20% for good service, and 25% or more for exceptional service. Always base your tip on the pre-tax subtotal rather than the total amount that includes sales tax, as tipping on the tax amount is not expected."
            },
            {
              q: "Should I tip on the pre-tax or post-tax amount?",
              a: "Etiquette experts recommend tipping on the pre-tax subtotal of your bill. Sales tax is a government charge and not part of the service you received, so it should not factor into your tip calculation. That said, tipping on the post-tax total is a minor difference and some people prefer the simplicity of calculating the tip on the total shown on the receipt."
            },
            {
              q: "How do you split a bill evenly with a group?",
              a: "The simplest approach is to add the tip to the total bill and divide by the number of people. This calculator does that math for you automatically. Some groups prefer to have each person calculate their own share based on what they ordered, but even splitting is faster and avoids awkward conversations. For large parties, check if the restaurant has already added an automatic gratuity."
            },
            {
              q: "Do you tip on takeout orders?",
              a: "Tipping on takeout has become more common, especially since 2020, but it is still considered optional. A tip of 10-15% is a generous gesture for takeout orders, particularly if the order is large, complex, or required special preparation. If you are picking up a simple order, a tip of a few dollars or no tip at all is generally acceptable."
            },
            {
              q: "How much should you tip for delivery?",
              a: "For food delivery, a tip of 15-20% of the order total is standard, with a minimum of $3-5 for smaller orders. Consider tipping more during bad weather, late-night deliveries, or when the driver has to navigate difficult parking or stairs. Delivery drivers often rely on tips as a significant portion of their income, so tipping generously for good service is appreciated."
            },
            {
              q: "Is it rude not to tip?",
              a: "In the United States, not tipping for sit-down restaurant service is generally considered rude because servers often earn a reduced hourly wage with the expectation that tips will make up the difference. If you received poor service, it is better to leave a smaller tip (such as 10%) and speak to a manager rather than leaving nothing at all. Tipping customs vary significantly by country, so research local norms when traveling abroad."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 shrink-0 text-[var(--muted)]">{openFaq === i ? "\u2212" : "+"}</span>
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
    </div>
  );
}
