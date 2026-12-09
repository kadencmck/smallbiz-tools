"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
              <code className="text-sm bg-white px-3 py-1.5 rounded border border-[var(--border)] inline-block mb-3">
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
    </div>
  );
}
