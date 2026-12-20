"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

let counter = 0;
function genId() {
  counter++;
  return "id-" + counter + "-" + Date.now();
}

interface Investment {
  id: string;
  name: string;
  initialInvestment: number;
  finalValue: number;
  timePeriodYears: number;
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

function formatPercent(n: number) {
  if (!isFinite(n)) return "\u2014";
  return n.toFixed(2) + "%";
}

function calcROI(initial: number, final: number) {
  if (initial === 0) return 0;
  return ((final - initial) / initial) * 100;
}

function calcAnnualizedROI(initial: number, final: number, years: number) {
  if (initial <= 0 || final <= 0 || years <= 0) return 0;
  return (Math.pow(final / initial, 1 / years) - 1) * 100;
}

export default function ROICalculator() {
  const [activeTab, setActiveTab] = useState<string>("basic");
  const [investments, setInvestments] = useState<Investment[]>([
    { id: "inv-default", name: "Investment 1", initialInvestment: 0, finalValue: 0, timePeriodYears: 1 },
  ]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiedResults, setCopiedResults] = useState(false);

  // Marketing ROI state
  const [mktAdSpend, setMktAdSpend] = useState<number>(0);
  const [mktCreativeCost, setMktCreativeCost] = useState<number>(0);
  const [mktStaffCost, setMktStaffCost] = useState<number>(0);
  const [mktRevenue, setMktRevenue] = useState<number>(0);
  const [mktConversions, setMktConversions] = useState<number>(0);
  const [copiedMarketing, setCopiedMarketing] = useState(false);

  // Real Estate ROI state
  const [rePurchasePrice, setRePurchasePrice] = useState<number>(0);
  const [reClosingCosts, setReClosingCosts] = useState<number>(0);
  const [reRenovationCost, setReRenovationCost] = useState<number>(0);
  const [reMonthlyRent, setReMonthlyRent] = useState<number>(0);
  const [reMonthlyExpenses, setReMonthlyExpenses] = useState<number>(0);
  const [reAnnualAppreciation, setReAnnualAppreciation] = useState<number>(3);
  const [reHoldingYears, setReHoldingYears] = useState<number>(5);
  const [copiedRealEstate, setCopiedRealEstate] = useState(false);

  const handleCopyResults = useCallback(() => {
    const lines = investments.map((inv) => {
      const roi = calcROI(inv.initialInvestment, inv.finalValue);
      const net = inv.finalValue - inv.initialInvestment;
      const ann = calcAnnualizedROI(inv.initialInvestment, inv.finalValue, inv.timePeriodYears);
      return `${inv.name}\n  Initial: ${formatCurrency(inv.initialInvestment)} | Final: ${formatCurrency(inv.finalValue)}\n  ROI: ${formatPercent(roi)} | Annualized: ${formatPercent(ann)} | Net Profit: ${formatCurrency(net)}`;
    });
    navigator.clipboard.writeText(lines.join("\n\n")).then(() => {
      setCopiedResults(true);
      setTimeout(() => setCopiedResults(false), 2000);
    });
  }, [investments]);

  const handleCopyMarketing = useCallback(() => {
    const totalCost = mktAdSpend + mktCreativeCost + mktStaffCost;
    const netProfit = mktRevenue - totalCost;
    const roi = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;
    const cpa = mktConversions > 0 ? totalCost / mktConversions : 0;
    const roas = mktAdSpend > 0 ? mktRevenue / mktAdSpend : 0;
    const text = `Marketing ROI Report\n  Ad Spend: ${formatCurrency(mktAdSpend)} | Creative: ${formatCurrency(mktCreativeCost)} | Staff: ${formatCurrency(mktStaffCost)}\n  Total Cost: ${formatCurrency(totalCost)} | Revenue: ${formatCurrency(mktRevenue)}\n  ROI: ${formatPercent(roi)} | Net Profit: ${formatCurrency(netProfit)}\n  CPA: ${formatCurrency(cpa)} | ROAS: ${roas.toFixed(2)}x | Conversions: ${mktConversions}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedMarketing(true);
      setTimeout(() => setCopiedMarketing(false), 2000);
    });
  }, [mktAdSpend, mktCreativeCost, mktStaffCost, mktRevenue, mktConversions]);

  const handleCopyRealEstate = useCallback(() => {
    const totalInvestment = rePurchasePrice + reClosingCosts + reRenovationCost;
    const annualRent = reMonthlyRent * 12;
    const annualExpenses = reMonthlyExpenses * 12;
    const annualCashFlow = annualRent - annualExpenses;
    const totalCashFlow = annualCashFlow * reHoldingYears;
    const futureValue = rePurchasePrice * Math.pow(1 + reAnnualAppreciation / 100, reHoldingYears);
    const appreciationGain = futureValue - rePurchasePrice;
    const totalReturn = totalCashFlow + appreciationGain;
    const totalROI = totalInvestment > 0 ? (totalReturn / totalInvestment) * 100 : 0;
    const annROI = totalInvestment > 0 && reHoldingYears > 0
      ? (Math.pow((totalInvestment + totalReturn) / totalInvestment, 1 / reHoldingYears) - 1) * 100
      : 0;
    const capRate = rePurchasePrice > 0 ? (annualCashFlow / rePurchasePrice) * 100 : 0;
    const cashOnCash = totalInvestment > 0 ? (annualCashFlow / totalInvestment) * 100 : 0;
    const text = `Real Estate ROI Report\n  Purchase: ${formatCurrency(rePurchasePrice)} | Closing: ${formatCurrency(reClosingCosts)} | Renovation: ${formatCurrency(reRenovationCost)}\n  Total Investment: ${formatCurrency(totalInvestment)}\n  Monthly Rent: ${formatCurrency(reMonthlyRent)} | Monthly Expenses: ${formatCurrency(reMonthlyExpenses)}\n  Annual Cash Flow: ${formatCurrency(annualCashFlow)} | Holding: ${reHoldingYears} years\n  Appreciation Gain: ${formatCurrency(appreciationGain)} | Total Cash Flow: ${formatCurrency(totalCashFlow)}\n  Total Return: ${formatCurrency(totalReturn)} | Total ROI: ${formatPercent(totalROI)}\n  Annualized ROI: ${formatPercent(annROI)} | Cap Rate: ${formatPercent(capRate)} | Cash-on-Cash: ${formatPercent(cashOnCash)}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedRealEstate(true);
      setTimeout(() => setCopiedRealEstate(false), 2000);
    });
  }, [rePurchasePrice, reClosingCosts, reRenovationCost, reMonthlyRent, reMonthlyExpenses, reAnnualAppreciation, reHoldingYears]);

  function addInvestment() {
    setInvestments((prev) => [
      ...prev,
      {
        id: genId(),
        name: `Investment ${prev.length + 1}`,
        initialInvestment: 0,
        finalValue: 0,
        timePeriodYears: 1,
      },
    ]);
  }

  function removeInvestment(id: string) {
    if (investments.length <= 1) return;
    setInvestments((prev) => prev.filter((inv) => inv.id !== id));
  }

  function updateInvestment(id: string, field: keyof Investment, value: string | number) {
    setInvestments((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, [field]: value } : inv))
    );
  }

  // Marketing ROI calculations
  const mktTotalCost = mktAdSpend + mktCreativeCost + mktStaffCost;
  const mktNetProfit = mktRevenue - mktTotalCost;
  const mktROI = mktTotalCost > 0 ? (mktNetProfit / mktTotalCost) * 100 : 0;
  const mktCPA = mktConversions > 0 ? mktTotalCost / mktConversions : 0;
  const mktROAS = mktAdSpend > 0 ? mktRevenue / mktAdSpend : 0;
  const mktRevenuePerConversion = mktConversions > 0 ? mktRevenue / mktConversions : 0;

  // Real Estate ROI calculations
  const reTotalInvestment = rePurchasePrice + reClosingCosts + reRenovationCost;
  const reAnnualRent = reMonthlyRent * 12;
  const reAnnualExpenses = reMonthlyExpenses * 12;
  const reAnnualCashFlow = reAnnualRent - reAnnualExpenses;
  const reTotalCashFlow = reAnnualCashFlow * reHoldingYears;
  const reFutureValue = rePurchasePrice * Math.pow(1 + reAnnualAppreciation / 100, reHoldingYears);
  const reAppreciationGain = reFutureValue - rePurchasePrice;
  const reTotalReturn = reTotalCashFlow + reAppreciationGain;
  const reTotalROI = reTotalInvestment > 0 ? (reTotalReturn / reTotalInvestment) * 100 : 0;
  const reAnnualizedROI = reTotalInvestment > 0 && reHoldingYears > 0
    ? (Math.pow((reTotalInvestment + reTotalReturn) / reTotalInvestment, 1 / reHoldingYears) - 1) * 100
    : 0;
  const reCapRate = rePurchasePrice > 0 ? (reAnnualCashFlow / rePurchasePrice) * 100 : 0;
  const reCashOnCash = reTotalInvestment > 0 ? (reAnnualCashFlow / reTotalInvestment) * 100 : 0;

  const tabs = [
    { id: "basic", label: "Basic ROI" },
    { id: "marketing", label: "Marketing ROI" },
    { id: "realestate", label: "Real Estate ROI" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">ROI Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate return on investment, annualized ROI, and net profit. Compare multiple investments side by side. Free, instant, no signup.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-[var(--border)] mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? "border-[var(--accent)] text-[var(--accent)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Basic ROI Tab */}
      {activeTab === "basic" && (
      <div className="space-y-6">
        {/* Investment inputs */}
        <div className={`grid gap-6 ${investments.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-[1fr,1fr]"}`}>
          {investments.map((inv) => {
            const roi = calcROI(inv.initialInvestment, inv.finalValue);
            const netProfit = inv.finalValue - inv.initialInvestment;
            const annualizedROI = calcAnnualizedROI(inv.initialInvestment, inv.finalValue, inv.timePeriodYears);

            return (
              <div key={inv.id} className="border border-[var(--border)] rounded-lg p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <input
                    type="text"
                    value={inv.name}
                    onChange={(e) => updateInvestment(inv.id, "name", e.target.value)}
                    className="text-lg font-semibold border-none bg-transparent outline-none focus:border-b focus:border-[var(--accent)] w-full"
                  />
                  {investments.length > 1 && (
                    <button
                      onClick={() => removeInvestment(inv.id)}
                      className="text-red-500 hover:text-red-700 text-sm ml-2 shrink-0"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Initial Investment</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--muted)]">$</span>
                    <input
                      type="number"
                      value={inv.initialInvestment || ""}
                      onChange={(e) => updateInvestment(inv.id, "initialInvestment", Number(e.target.value))}
                      placeholder="10000"
                      className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      min={0}
                      step={0.01}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Final Value</label>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--muted)]">$</span>
                    <input
                      type="number"
                      value={inv.finalValue || ""}
                      onChange={(e) => updateInvestment(inv.id, "finalValue", Number(e.target.value))}
                      placeholder="15000"
                      className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                      min={0}
                      step={0.01}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[var(--muted)]">Time Period (years)</label>
                  <input
                    type="number"
                    value={inv.timePeriodYears || ""}
                    onChange={(e) => updateInvestment(inv.id, "timePeriodYears", Number(e.target.value))}
                    placeholder="1"
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0.1}
                    step={0.1}
                  />
                </div>

                {/* Results */}
                <div className="bg-[var(--surface)] rounded-lg p-4 space-y-3 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--muted)]">ROI</span>
                    <span className={`text-2xl font-bold ${roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatPercent(roi)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${roi >= 0 ? "bg-green-500" : "bg-red-400"}`}
                      style={{ width: `${Math.max(0, Math.min(100, Math.abs(roi)))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--muted)]">Annualized ROI</span>
                    <span className={`font-semibold ${annualizedROI >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatPercent(annualizedROI)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--muted)]">Net Profit</span>
                    <span className={`font-semibold ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatCurrency(netProfit)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <button
            onClick={addInvestment}
            className="px-4 py-2 bg-[var(--accent)] text-white rounded hover:bg-[var(--accent-hover)] transition-colors text-sm"
          >
            + Add Investment to Compare
          </button>
          <button
            onClick={handleCopyResults}
            className="px-4 py-2 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors text-sm"
          >
            {copiedResults ? "Copied!" : "Copy Results"}
          </button>
        </div>

        {/* Comparison table when multiple */}
        {investments.length > 1 && (
          <div className="border border-[var(--border)] rounded-lg p-6 overflow-x-auto">
            <h3 className="font-medium mb-4">Side-by-Side Comparison</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="py-2 text-left text-[var(--muted)]">Investment</th>
                  <th className="py-2 text-right text-[var(--muted)]">Initial</th>
                  <th className="py-2 text-right text-[var(--muted)]">Final</th>
                  <th className="py-2 text-right text-[var(--muted)]">Net Profit</th>
                  <th className="py-2 text-right text-[var(--muted)]">ROI</th>
                  <th className="py-2 text-right text-[var(--muted)]">Annualized</th>
                </tr>
              </thead>
              <tbody>
                {investments.map((inv) => {
                  const roi = calcROI(inv.initialInvestment, inv.finalValue);
                  const net = inv.finalValue - inv.initialInvestment;
                  const ann = calcAnnualizedROI(inv.initialInvestment, inv.finalValue, inv.timePeriodYears);
                  return (
                    <tr key={inv.id} className="border-b border-[var(--border)]">
                      <td className="py-2 font-medium">{inv.name}</td>
                      <td className="py-2 text-right">{formatCurrency(inv.initialInvestment)}</td>
                      <td className="py-2 text-right">{formatCurrency(inv.finalValue)}</td>
                      <td className={`py-2 text-right ${net >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatCurrency(net)}
                      </td>
                      <td className={`py-2 text-right font-semibold ${roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatPercent(roi)}
                      </td>
                      <td className={`py-2 text-right ${ann >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatPercent(ann)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
      )}

      {/* Marketing ROI Tab */}
      {activeTab === "marketing" && (
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="border border-[var(--border)] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Campaign Costs</h3>
            <div>
              <label className="text-xs text-[var(--muted)]">Ad Spend</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={mktAdSpend || ""}
                  onChange={(e) => setMktAdSpend(Number(e.target.value))}
                  placeholder="5000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Creative / Production Cost</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={mktCreativeCost || ""}
                  onChange={(e) => setMktCreativeCost(Number(e.target.value))}
                  placeholder="1000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Staff / Agency Cost</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={mktStaffCost || ""}
                  onChange={(e) => setMktStaffCost(Number(e.target.value))}
                  placeholder="2000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Revenue Generated</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={mktRevenue || ""}
                  onChange={(e) => setMktRevenue(Number(e.target.value))}
                  placeholder="20000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={0.01}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Number of Conversions (sales, leads, etc.)</label>
              <input
                type="number"
                value={mktConversions || ""}
                onChange={(e) => setMktConversions(Number(e.target.value))}
                placeholder="50"
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={0}
                step={1}
              />
            </div>
          </div>

          {/* Results */}
          <div className="border border-[var(--border)] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Campaign Results</h3>
            <div className="bg-[var(--surface)] rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--muted)]">Marketing ROI</span>
                <span className={`text-2xl font-bold ${mktROI >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatPercent(mktROI)}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${mktROI >= 0 ? "bg-green-500" : "bg-red-400"}`}
                  style={{ width: `${Math.max(0, Math.min(100, Math.abs(mktROI) / 5))}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Total Campaign Cost</span>
                <span className="font-semibold">{formatCurrency(mktTotalCost)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Net Profit</span>
                <span className={`font-semibold ${mktNetProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(mktNetProfit)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Cost Per Acquisition (CPA)</span>
                <span className="font-semibold">{formatCurrency(mktCPA)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Return on Ad Spend (ROAS)</span>
                <span className="font-semibold">{mktROAS.toFixed(2)}x</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Revenue Per Conversion</span>
                <span className="font-semibold">{formatCurrency(mktRevenuePerConversion)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCopyMarketing}
            className="px-4 py-2 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors text-sm"
          >
            {copiedMarketing ? "Copied!" : "Copy Results"}
          </button>
        </div>
      </div>
      )}

      {/* Real Estate ROI Tab */}
      {activeTab === "realestate" && (
      <div className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="border border-[var(--border)] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Property Investment</h3>
            <div>
              <label className="text-xs text-[var(--muted)]">Purchase Price</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={rePurchasePrice || ""}
                  onChange={(e) => setRePurchasePrice(Number(e.target.value))}
                  placeholder="250000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={1000}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Closing Costs</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={reClosingCosts || ""}
                  onChange={(e) => setReClosingCosts(Number(e.target.value))}
                  placeholder="8000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={100}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Renovation / Repair Cost</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={reRenovationCost || ""}
                  onChange={(e) => setReRenovationCost(Number(e.target.value))}
                  placeholder="15000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={100}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Monthly Rental Income</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={reMonthlyRent || ""}
                  onChange={(e) => setReMonthlyRent(Number(e.target.value))}
                  placeholder="2000"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={50}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Monthly Expenses (mortgage, taxes, insurance, maintenance)</label>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  value={reMonthlyExpenses || ""}
                  onChange={(e) => setReMonthlyExpenses(Number(e.target.value))}
                  placeholder="1400"
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                  step={50}
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Annual Appreciation Rate (%)</label>
              <input
                type="number"
                value={reAnnualAppreciation || ""}
                onChange={(e) => setReAnnualAppreciation(Number(e.target.value))}
                placeholder="3"
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={-20}
                max={50}
                step={0.5}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--muted)]">Holding Period (years)</label>
              <input
                type="number"
                value={reHoldingYears || ""}
                onChange={(e) => setReHoldingYears(Number(e.target.value))}
                placeholder="5"
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                min={1}
                max={50}
                step={1}
              />
            </div>
          </div>

          {/* Results */}
          <div className="border border-[var(--border)] rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Investment Returns</h3>
            <div className="bg-[var(--surface)] rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--muted)]">Total ROI</span>
                <span className={`text-2xl font-bold ${reTotalROI >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatPercent(reTotalROI)}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${reTotalROI >= 0 ? "bg-green-500" : "bg-red-400"}`}
                  style={{ width: `${Math.max(0, Math.min(100, Math.abs(reTotalROI) / 3))}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Annualized ROI</span>
                <span className={`font-semibold ${reAnnualizedROI >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatPercent(reAnnualizedROI)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Total Investment</span>
                <span className="font-semibold">{formatCurrency(reTotalInvestment)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Annual Cash Flow</span>
                <span className={`font-semibold ${reAnnualCashFlow >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(reAnnualCashFlow)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Total Cash Flow ({reHoldingYears} yr)</span>
                <span className={`font-semibold ${reTotalCashFlow >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(reTotalCashFlow)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Appreciation Gain</span>
                <span className={`font-semibold ${reAppreciationGain >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(reAppreciationGain)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Estimated Future Value</span>
                <span className="font-semibold">{formatCurrency(reFutureValue)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Total Return</span>
                <span className={`font-semibold ${reTotalReturn >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {formatCurrency(reTotalReturn)}
                </span>
              </div>
            </div>
            <div className="bg-[var(--surface)] rounded-lg p-4 space-y-3">
              <h4 className="text-sm font-semibold">Key Ratios</h4>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Cap Rate</span>
                <span className="font-semibold">{formatPercent(reCapRate)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--muted)]">Cash-on-Cash Return</span>
                <span className="font-semibold">{formatPercent(reCashOnCash)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCopyRealEstate}
            className="px-4 py-2 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors text-sm"
          >
            {copiedRealEstate ? "Copied!" : "Copy Results"}
          </button>
        </div>
      </div>
      )}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Return on Investment (ROI)
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Return on investment (ROI) is one of the most widely used financial metrics for evaluating the profitability of an investment. Whether you are considering a new marketing campaign, purchasing equipment, investing in stocks, or launching a new product line, ROI gives you a simple percentage that shows how much profit or loss your investment has generated relative to its cost.
        </p>
        <h3 className="text-lg font-semibold mb-2">How ROI Is Calculated</h3>
        <p className="text-[var(--muted)] mb-4">
          The basic ROI formula is straightforward: ROI = (Final Value - Initial Investment) / Initial Investment &times; 100. For example, if you invest $10,000 and your investment grows to $15,000, your ROI is 50%. This simple calculation makes it easy to compare different investment opportunities regardless of their size or type.
        </p>
        <h3 className="text-lg font-semibold mb-2">Annualized ROI</h3>
        <p className="text-[var(--muted)] mb-4">
          While basic ROI is useful, it does not account for the time period of the investment. An investment that returns 50% in one year is very different from one that returns 50% over five years. Annualized ROI normalizes returns to a per-year basis using the formula: ((Final Value / Initial Investment) ^ (1 / years) - 1) &times; 100. This allows for fair comparison between investments held for different durations.
        </p>
        <h3 className="text-lg font-semibold mb-2">Using ROI for Business Decisions</h3>
        <p className="text-[var(--muted)] mb-4">
          Business owners use ROI to prioritize spending and allocate resources effectively. By calculating ROI on past investments, you can identify which strategies deliver the best returns and make data-driven decisions about future expenditures. Comparing multiple investments side by side helps ensure your capital is deployed where it will generate the greatest value for your business.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Include All Costs", text: "When calculating initial investment, include hidden costs like setup fees, training, opportunity cost, and ongoing maintenance, not just the sticker price." },
            { title: "Use Annualized ROI for Fair Comparisons", text: "A 50% return over five years is very different from 50% in one year. Always compare investments using annualized ROI to account for time differences." },
            { title: "Track ROI on Marketing Spend", text: "Calculate ROI separately for each marketing channel (ads, SEO, email) to identify which strategies deliver the best return and deserve more budget." },
            { title: "Account for Risk", text: "Higher potential ROI often comes with higher risk. Consider the probability of achieving the projected return, not just the best-case scenario." },
            { title: "Compare Against Benchmarks", text: "The S&P 500 historically returns about 10% annually. Use this as a baseline to evaluate whether your business investments are outperforming passive alternatives." },
            { title: "Recalculate Regularly", text: "ROI is not a one-time calculation. Revisit your numbers quarterly to catch underperforming investments early and reallocate resources to winners." },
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
            { step: "Enter your initial investment", desc: "Type the total amount you invested or plan to invest, including all associated costs like fees, setup, and training." },
            { step: "Enter the final value", desc: "Input the total value of the investment at the end of the period, including any revenue, proceeds, or current market value." },
            { step: "Set the time period", desc: "Enter the number of years the investment was held. Use decimals for partial years (e.g., 1.5 for 18 months)." },
            { step: "Compare multiple investments", desc: "Click 'Add Investment to Compare' to evaluate multiple opportunities side by side. The comparison table automatically ranks them." },
            { step: "Copy your results", desc: "Use the 'Copy Results' button to save a text summary of all your calculations for reports, presentations, or team sharing." },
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

      <AffiliateLink
        href="https://quickbooks.intuit.com"
        label="Recommended: QuickBooks Accounting"
        description="Track your business investments, expenses, and ROI automatically. QuickBooks gives you real-time financial reports so you always know which investments are paying off."
        sponsored
      />

      <AdPlaceholder size="rectangle" />

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "What is a good ROI for a business investment?",
              a: "A good ROI varies by industry and investment type, but generally anything above 10-15% annually is considered strong for most business investments. Stock market returns historically average around 10% per year, so investments that consistently beat that threshold are performing well. However, higher-risk ventures like startups may require 25-50% ROI or more to justify the risk involved."
            },
            {
              q: "What is the difference between ROI and annualized ROI?",
              a: "Basic ROI measures the total percentage return over the entire investment period, regardless of how long it took. Annualized ROI normalizes that return to a per-year basis, making it possible to fairly compare investments held for different time periods. For example, a 50% ROI over 5 years is roughly 8.4% annualized, which is very different from a 50% ROI earned in just one year."
            },
            {
              q: "How do I calculate ROI for a marketing campaign?",
              a: "To calculate marketing ROI, subtract the total campaign cost from the revenue generated by the campaign, then divide by the campaign cost and multiply by 100. For example, if you spent $5,000 on ads and generated $15,000 in sales, your ROI is 200%. Be sure to include all costs such as ad spend, creative production, and staff time to get an accurate picture of your true return."
            },
            {
              q: "Can ROI be negative?",
              a: "Yes, a negative ROI means your investment lost money. If the final value of your investment is less than your initial investment, the ROI will be negative, indicating a loss. Negative ROI is common in early-stage business investments, failed marketing campaigns, or declining asset values. Tracking negative ROI is just as important as positive returns for making informed business decisions."
            },
            {
              q: "Why should I compare multiple investments side by side?",
              a: "Comparing investments side by side helps you allocate capital more effectively by identifying which opportunities deliver the best returns for your money. Two investments may both be profitable, but one might offer significantly better annualized ROI or lower risk. This calculator lets you evaluate multiple options simultaneously so you can make data-driven decisions about where to invest your business resources."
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
