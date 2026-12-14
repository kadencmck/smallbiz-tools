"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type Mode = "percent_of" | "what_percent" | "percent_change" | "is_percent_of_what";

const MODES: { key: Mode; label: string; description: string }[] = [
  {
    key: "percent_of",
    label: "X% of Y",
    description: "What is X% of Y?",
  },
  {
    key: "what_percent",
    label: "X is ?% of Y",
    description: "X is what percent of Y?",
  },
  {
    key: "percent_change",
    label: "% Change",
    description: "What is the percentage change from X to Y?",
  },
  {
    key: "is_percent_of_what",
    label: "X is Y% of ?",
    description: "X is Y% of what number?",
  },
];

function formatResult(n: number): string {
  if (!isFinite(n)) return "undefined";
  if (Number.isInteger(n)) return n.toLocaleString();
  return parseFloat(n.toFixed(6)).toLocaleString(undefined, {
    maximumFractionDigits: 6,
  });
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("percent_of");
  const [valA, setValA] = useState<string>("");
  const [valB, setValB] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const a = parseFloat(valA);
  const b = parseFloat(valB);
  const hasA = valA !== "" && !isNaN(a);
  const hasB = valB !== "" && !isNaN(b);
  const hasInputs = hasA && hasB;

  let result: number | null = null;
  let formula = "";
  let steps: string[] = [];

  if (hasInputs) {
    switch (mode) {
      case "percent_of":
        result = (a / 100) * b;
        formula = `Result = (X / 100) * Y`;
        steps = [
          `Convert percentage to decimal: ${formatResult(a)}% = ${formatResult(a)} / 100 = ${formatResult(a / 100)}`,
          `Multiply by Y: ${formatResult(a / 100)} * ${formatResult(b)} = ${formatResult(result)}`,
          `${formatResult(a)}% of ${formatResult(b)} = ${formatResult(result)}`,
        ];
        break;
      case "what_percent":
        result = b !== 0 ? (a / b) * 100 : Infinity;
        formula = `Result = (X / Y) * 100`;
        steps = [
          `Divide X by Y: ${formatResult(a)} / ${formatResult(b)} = ${b !== 0 ? formatResult(a / b) : "undefined"}`,
          `Multiply by 100: ${b !== 0 ? formatResult(a / b) : "undefined"} * 100 = ${formatResult(result)}`,
          `${formatResult(a)} is ${formatResult(result)}% of ${formatResult(b)}`,
        ];
        break;
      case "percent_change":
        result = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : Infinity;
        formula = `Result = ((Y - X) / |X|) * 100`;
        steps = [
          `Find the difference: ${formatResult(b)} - ${formatResult(a)} = ${formatResult(b - a)}`,
          `Divide by the absolute value of the original: ${formatResult(b - a)} / ${formatResult(Math.abs(a))} = ${a !== 0 ? formatResult((b - a) / Math.abs(a)) : "undefined"}`,
          `Multiply by 100: ${a !== 0 ? formatResult((b - a) / Math.abs(a)) : "undefined"} * 100 = ${formatResult(result)}`,
          `The ${result >= 0 ? "increase" : "decrease"} from ${formatResult(a)} to ${formatResult(b)} is ${formatResult(Math.abs(result))}%`,
        ];
        break;
      case "is_percent_of_what":
        result = b !== 0 ? (a / (b / 100)) : Infinity;
        formula = `Result = X / (Y / 100)`;
        steps = [
          `Convert percentage to decimal: ${formatResult(b)}% = ${formatResult(b)} / 100 = ${formatResult(b / 100)}`,
          `Divide X by decimal: ${formatResult(a)} / ${formatResult(b / 100)} = ${formatResult(result)}`,
          `${formatResult(a)} is ${formatResult(b)}% of ${formatResult(result)}`,
        ];
        break;
    }
  }

  function getLabels(): { labelA: string; labelB: string; placeholderA: string; placeholderB: string } {
    switch (mode) {
      case "percent_of":
        return { labelA: "Percentage (X%)", labelB: "Number (Y)", placeholderA: "e.g. 25", placeholderB: "e.g. 200" };
      case "what_percent":
        return { labelA: "Value (X)", labelB: "Total (Y)", placeholderA: "e.g. 50", placeholderB: "e.g. 200" };
      case "percent_change":
        return { labelA: "Original Value (X)", labelB: "New Value (Y)", placeholderA: "e.g. 100", placeholderB: "e.g. 150" };
      case "is_percent_of_what":
        return { labelA: "Value (X)", labelB: "Percentage (Y%)", placeholderA: "e.g. 50", placeholderB: "e.g. 25" };
    }
  }

  const labels = getLabels();

  function handleCopy() {
    if (!hasInputs || result === null || !isFinite(result)) return;
    let text = "PERCENTAGE CALCULATION\n\n";
    text += `Mode: ${MODES.find((m) => m.key === mode)?.description}\n`;
    text += `Input A: ${formatResult(a)}\n`;
    text += `Input B: ${formatResult(b)}\n`;
    text += `Result: ${mode === "what_percent" || mode === "percent_change" ? formatResult(result) + "%" : formatResult(result)}\n`;
    text += `Answer: ${getResultSentence()}\n\n`;
    text += `Formula: ${formula}\n`;
    text += `Steps:\n`;
    steps.forEach((s, i) => { text += `  ${i + 1}. ${s}\n`; });
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  function getResultSentence(): string {
    if (!hasInputs || result === null || !isFinite(result)) return "";
    switch (mode) {
      case "percent_of":
        return `${formatResult(a)}% of ${formatResult(b)} is ${formatResult(result)}`;
      case "what_percent":
        return `${formatResult(a)} is ${formatResult(result)}% of ${formatResult(b)}`;
      case "percent_change":
        return `${result >= 0 ? "Increase" : "Decrease"} of ${formatResult(Math.abs(result))}% from ${formatResult(a)} to ${formatResult(b)}`;
      case "is_percent_of_what":
        return `${formatResult(a)} is ${formatResult(b)}% of ${formatResult(result)}`;
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Percentage Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate percentages in four different ways. See formulas and
          step-by-step solutions for every calculation.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap border border-[var(--border)] rounded-lg overflow-hidden mb-6">
        {MODES.map((m) => (
          <button
            key={m.key}
            onClick={() => {
              setMode(m.key);
              setValA("");
              setValB("");
            }}
            className={`flex-1 min-w-[120px] px-3 py-3 text-sm font-medium transition-colors ${
              mode === m.key
                ? "bg-[var(--accent)] text-white"
                : "hover:bg-[var(--surface)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Question */}
      <div className="border border-[var(--border)] rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          {MODES.find((m) => m.key === mode)?.description}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium mb-1 block">
              {labels.labelA}
            </label>
            <input
              type="number"
              value={valA}
              onChange={(e) => setValA(e.target.value)}
              placeholder={labels.placeholderA}
              className="w-full border border-[var(--border)] rounded px-3 py-3 text-lg"
              inputMode="decimal"
              step="any"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">
              {labels.labelB}
            </label>
            <input
              type="number"
              value={valB}
              onChange={(e) => setValB(e.target.value)}
              placeholder={labels.placeholderB}
              className="w-full border border-[var(--border)] rounded px-3 py-3 text-lg"
              inputMode="decimal"
              step="any"
            />
          </div>
        </div>

        {/* Result */}
        {hasInputs && result !== null && isFinite(result) && (
          <div className="bg-[var(--surface)] rounded-lg p-5">
            <div className="text-center mb-4">
              <p className="text-sm text-[var(--muted)] mb-1">Result</p>
              <p className="text-3xl font-bold text-[var(--accent)]">
                {mode === "what_percent" || mode === "percent_change"
                  ? `${formatResult(result)}%`
                  : formatResult(result)}
              </p>
              <p className="text-sm text-[var(--muted)] mt-2">
                {getResultSentence()}
              </p>
            </div>

            {/* Formula and Steps */}
            <div className="border-t border-[var(--border)] pt-4 mt-4">
              <p className="text-xs font-medium text-[var(--muted)] mb-2">
                Formula
              </p>
              <code className="text-sm bg-[var(--background)] px-3 py-1.5 rounded border border-[var(--border)] inline-block mb-3">
                {formula}
              </code>
              <p className="text-xs font-medium text-[var(--muted)] mb-2">
                Step-by-Step
              </p>
              <ol className="list-decimal list-inside space-y-1">
                {steps.map((step, i) => (
                  <li key={i} className="text-sm text-[var(--foreground)]">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {hasInputs && result !== null && !isFinite(result) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
            <p className="text-red-600 text-sm font-medium">
              Cannot divide by zero. Please enter a non-zero value.
            </p>
          </div>
        )}
      </div>

      {/* Copy / Print */}
      {hasInputs && result !== null && isFinite(result) && (
        <div className="flex gap-3 no-print mb-6">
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
      )}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Percentage Calculations
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Percentages are one of the most commonly used mathematical concepts
          in everyday life and business. The word &ldquo;percent&rdquo; comes
          from the Latin &ldquo;per centum,&rdquo; meaning &ldquo;by the
          hundred.&rdquo; A percentage expresses a number as a fraction of
          100, making it easy to compare proportions across different scales.
          Whether you are calculating discounts, analyzing financial data,
          determining tax rates, or tracking business growth, understanding
          how to work with percentages is an essential skill.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Finding a Percentage of a Number
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The most common percentage calculation is finding X% of Y. To do
          this, convert the percentage to a decimal by dividing by 100, then
          multiply by the number. For example, 25% of 200 equals 0.25 times
          200, which is 50. This calculation is used daily for computing
          sales tax, calculating discounts, figuring out tips, and
          determining interest payments. It is the foundation of financial
          literacy and essential for making informed purchasing decisions.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Calculating Percentage Change
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Percentage change measures how much a value has increased or
          decreased relative to its original amount. The formula is:
          ((New Value - Original Value) / |Original Value|) times 100. A
          positive result indicates an increase, while a negative result
          indicates a decrease. This calculation is essential in business
          for tracking revenue growth, analyzing investment returns,
          monitoring inventory changes, and comparing performance across
          different time periods. Understanding percentage change helps
          business owners make data-driven decisions and spot trends early.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Reverse Percentage Calculations
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Sometimes you know the result and the percentage but need to find
          the original number. For example, if 50 is 25% of an unknown
          number, you divide 50 by 0.25 to get 200. This reverse calculation
          is useful when working backward from discounted prices to find the
          original price, determining total amounts from partial payments, or
          calculating base figures from percentage-based metrics. Mastering
          all four types of percentage calculations gives you a complete
          toolkit for numerical analysis in any context.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Percentage Change Has Direction", text: "A 50% increase from 100 is 150, but a 50% decrease from 150 is only 75. Percentage changes are not symmetrical -- a drop and recovery of the same percentage don't return to the original value." },
            { title: "Use the Right Mode for the Right Question", text: "\"What is 15% of 200?\" and \"30 is what percent of 200?\" are different calculations. Make sure you're in the correct mode before interpreting results." },
            { title: "Convert Fractions to Percentages Mentally", text: "Knowing common conversions saves time: 1/4 = 25%, 1/3 = 33.3%, 1/5 = 20%, 1/8 = 12.5%, 3/4 = 75%. These come up constantly in business and everyday math." },
            { title: "Watch Out for Percentage Points vs. Percent", text: "An interest rate going from 5% to 7% is a 2 percentage point increase, but a 40% increase in relative terms. The distinction matters in finance and negotiations." },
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
            { step: "Select the calculation mode", desc: "Choose from four modes: X% of Y, X is what % of Y, percentage change between two values, or X is Y% of what number. Pick the one that matches your question." },
            { step: "Enter your values", desc: "Input the two numbers for your calculation. The input labels change based on the selected mode so you always know what goes where." },
            { step: "Read the result instantly", desc: "The answer appears as you type -- no need to click a calculate button. The result includes the full formula so you can verify the math." },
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
              q: "How do I calculate a percentage of a number?",
              a: "To find a percentage of a number, convert the percentage to a decimal by dividing by 100, then multiply by the number. For example, to find 25% of 200, calculate 0.25 times 200, which equals 50. This is the most common percentage calculation used for discounts, tips, taxes, and interest payments in everyday life and business."
            },
            {
              q: "How do I calculate percentage change between two numbers?",
              a: "Percentage change is calculated with the formula: ((New Value - Original Value) / |Original Value|) times 100. A positive result indicates an increase, while a negative result indicates a decrease. For example, if sales went from $100,000 to $125,000, the percentage change is ((125,000 - 100,000) / 100,000) times 100 = 25% increase."
            },
            {
              q: "What is the difference between percentage change and percentage difference?",
              a: "Percentage change measures how much a value increased or decreased relative to its original amount and has a direction (positive or negative). Percentage difference compares two values without implying that one came before the other, using the average of both values as the denominator. Use percentage change when tracking values over time, and percentage difference when comparing two independent values."
            },
            {
              q: "How do I find what percentage one number is of another?",
              a: "Divide the part by the whole and multiply by 100. For example, if 30 students out of 120 passed an exam, the percentage is (30 / 120) times 100 = 25%. This calculation is essential for understanding proportions in business contexts like conversion rates, market share, profit margins, and test scores."
            },
            {
              q: "How do I reverse-calculate a percentage to find the original number?",
              a: "If you know that a value is a certain percentage of an unknown number, divide the value by the percentage expressed as a decimal. For example, if $50 is 20% of the original price, divide 50 by 0.20 to get $250. This reverse calculation is useful for finding original prices before discounts, calculating base salaries from bonus percentages, or determining total amounts from partial figures."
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

      <AffiliateLink
        href="https://quickbooks.intuit.com"
        label="Automate your business math with QuickBooks"
        description="QuickBooks handles invoicing, expense tracking, and financial reporting so you can focus on growing your business."
      />
    </div>
  );
}
