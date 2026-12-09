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
          <div className="grid grid-cols-4 gap-2 mb-3">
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
    </div>
  );
}
