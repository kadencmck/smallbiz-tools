"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type StructureKey = "sole" | "llc" | "scorp" | "ccorp" | "partnership";

interface Structure {
  name: string;
  liability: string;
  taxTreatment: string;
  formationCost: string;
  complexity: string;
  bestFor: string;
  pros: string[];
  cons: string[];
}

const structures: Record<StructureKey, Structure> = {
  sole: {
    name: "Sole Proprietorship",
    liability: "No protection - personal assets at risk",
    taxTreatment: "Pass-through (Schedule C on personal return)",
    formationCost: "$0 - $100 (just a business license)",
    complexity: "Simplest structure",
    bestFor: "Solo freelancers, side hustles, low-risk businesses",
    pros: [
      "No formation paperwork or fees",
      "Complete control over decisions",
      "Simple tax filing (Schedule C)",
      "No annual state filings",
      "Easy to convert to LLC later",
    ],
    cons: [
      "Unlimited personal liability",
      "Cannot bring on equity partners",
      "Harder to get business loans",
      "No separation between personal and business",
      "Self-employment tax on all profits",
    ],
  },
  llc: {
    name: "LLC",
    liability: "Limited liability - personal assets protected",
    taxTreatment: "Flexible: pass-through (default) or elect S-Corp/C-Corp",
    formationCost: "$50 - $500 (varies by state)",
    complexity: "Moderate - operating agreement recommended",
    bestFor: "Most small businesses, consulting, real estate",
    pros: [
      "Personal asset protection",
      "Tax flexibility (choose how to be taxed)",
      "Less paperwork than corporations",
      "No ownership restrictions",
      "Credibility with clients and banks",
    ],
    cons: [
      "Annual state fees in most states",
      "Self-employment tax (unless S-Corp election)",
      "Less attractive to venture capital investors",
      "Varies significantly by state",
      "Operating agreement complexity for multi-member",
    ],
  },
  scorp: {
    name: "S-Corporation",
    liability: "Limited liability - personal assets protected",
    taxTreatment: "Pass-through with salary/distribution split",
    formationCost: "$100 - $800 (incorporation + S election)",
    complexity: "High - payroll, minutes, formal requirements",
    bestFor: "Profitable businesses ($50K+ net income), tax optimization",
    pros: [
      "Save on self-employment taxes",
      "Personal asset protection",
      "Pass-through taxation (no double tax)",
      "Established legal structure",
      "Credibility with clients and lenders",
    ],
    cons: [
      "Must pay yourself a reasonable salary",
      "Payroll tax and filing requirements",
      "Restricted to 100 shareholders (US only)",
      "One class of stock only",
      "More expensive to maintain",
    ],
  },
  ccorp: {
    name: "C-Corporation",
    liability: "Limited liability - strongest protection",
    taxTreatment: "Double taxation (corporate + dividend)",
    formationCost: "$100 - $800 (incorporation fees)",
    complexity: "Highest - board, bylaws, annual meetings",
    bestFor: "Venture-backed startups, companies planning IPO",
    pros: [
      "Unlimited growth potential",
      "Attractive to investors (VC, angel)",
      "Multiple classes of stock",
      "No ownership restrictions",
      "Can retain earnings at corporate tax rate",
    ],
    cons: [
      "Double taxation on dividends",
      "Most expensive to form and maintain",
      "Extensive record-keeping requirements",
      "Board of directors required",
      "Complex tax filing",
    ],
  },
  partnership: {
    name: "Partnership",
    liability: "General: no protection | Limited: varies",
    taxTreatment: "Pass-through (Form 1065, K-1 to partners)",
    formationCost: "$0 - $500 (partnership agreement recommended)",
    complexity: "Moderate - partnership agreement essential",
    bestFor: "Professional firms, joint ventures, co-founded businesses",
    pros: [
      "Easy to form with two or more people",
      "Pass-through taxation",
      "Flexible profit/loss distribution",
      "Combined skills and resources",
      "No double taxation",
    ],
    cons: [
      "General partners have unlimited liability",
      "Potential for partner disputes",
      "Shared decision-making",
      "Partnership dissolves if partner leaves (without agreement)",
      "Joint and several liability in general partnership",
    ],
  },
};

const structureKeys: StructureKey[] = ["sole", "llc", "scorp", "ccorp", "partnership"];

// Quiz
interface QuizAnswers {
  owners: "one" | "two" | "many" | "";
  liability: "low" | "medium" | "high" | "";
  revenue: "under50k" | "50to100k" | "over100k" | "";
  investment: "no" | "maybe" | "yes" | "";
  taxFlex: "simple" | "moderate" | "maximum" | "";
}

function getRecommendation(answers: QuizAnswers): { primary: StructureKey; secondary: StructureKey; reasoning: string } {
  const { owners, liability, revenue, investment, taxFlex } = answers;

  // VC-backed startup path
  if (investment === "yes") {
    return {
      primary: "ccorp",
      secondary: "llc",
      reasoning: "Since you plan to raise investment capital, a C-Corporation is strongly recommended. VCs and angel investors overwhelmingly prefer C-Corps because they allow multiple classes of stock and have well-established legal precedents. If fundraising is not imminent, an LLC can work temporarily and convert later.",
    };
  }

  // Partnership path
  if (owners === "many" || (owners === "two" && liability === "low")) {
    if (revenue === "over100k" && taxFlex === "maximum") {
      return {
        primary: "scorp",
        secondary: "partnership",
        reasoning: "With multiple owners and high revenue, an S-Corporation can provide significant tax savings through the salary/distribution split. A partnership is simpler but does not offer the same self-employment tax benefits for active partners.",
      };
    }
    return {
      primary: "llc",
      secondary: "partnership",
      reasoning: "A multi-member LLC gives you liability protection and tax flexibility that a general partnership lacks. The LLC operating agreement can govern profit distribution, decision-making, and exit provisions just like a partnership agreement.",
    };
  }

  // Solo, high revenue, wants tax savings
  if (owners === "one" && revenue === "over100k" && (taxFlex === "maximum" || taxFlex === "moderate")) {
    return {
      primary: "scorp",
      secondary: "llc",
      reasoning: "With over $100K in revenue and interest in tax optimization, filing as an S-Corp (or electing S-Corp status for your LLC) can save you thousands in self-employment taxes. You would pay yourself a reasonable salary and take the rest as distributions, avoiding the 15.3% self-employment tax on that portion.",
    };
  }

  // Solo, medium revenue
  if (owners === "one" && revenue === "50to100k") {
    if (liability === "high" || liability === "medium") {
      return {
        primary: "llc",
        secondary: "scorp",
        reasoning: "An LLC is the ideal balance for your situation - it provides personal asset protection with moderate overhead. As your revenue grows past $70-80K, consider electing S-Corp tax treatment to save on self-employment taxes while keeping the LLC structure.",
      };
    }
    return {
      primary: "llc",
      secondary: "sole",
      reasoning: "An LLC offers a good balance of protection and simplicity at your revenue level. If your business carries minimal risk, a sole proprietorship works too but leaves your personal assets exposed.",
    };
  }

  // Solo, low revenue, wants simplicity
  if (owners === "one" && revenue === "under50k" && liability === "low" && taxFlex === "simple") {
    return {
      primary: "sole",
      secondary: "llc",
      reasoning: "For a low-revenue, low-risk solo business, a sole proprietorship keeps things simple and free. You can always upgrade to an LLC later when your revenue grows or you want personal asset protection.",
    };
  }

  // Default: LLC is the safe recommendation
  return {
    primary: "llc",
    secondary: liability === "high" ? "scorp" : "sole",
    reasoning: "An LLC is the most versatile choice for most small businesses. It provides personal liability protection, tax flexibility, and moderate administrative requirements. As your business grows, you can elect S-Corp taxation without changing your legal structure.",
  };
}

export default function BusinessStructureComparison() {
  const [activeTab, setActiveTab] = useState<"compare" | "quiz">("compare");
  const [selectedStructures, setSelectedStructures] = useState<StructureKey[]>(["sole", "llc", "scorp"]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    owners: "",
    liability: "",
    revenue: "",
    investment: "",
    taxFlex: "",
  });
  const [showResult, setShowResult] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleStructure = (key: StructureKey) => {
    setSelectedStructures((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const quizQuestions = [
    {
      key: "owners" as const,
      question: "How many owners will the business have?",
      options: [
        { value: "one" as const, label: "Just me (solo)" },
        { value: "two" as const, label: "Two partners" },
        { value: "many" as const, label: "Three or more" },
      ],
    },
    {
      key: "liability" as const,
      question: "How concerned are you about personal liability?",
      options: [
        { value: "low" as const, label: "Not very - low-risk business" },
        { value: "medium" as const, label: "Somewhat - want some protection" },
        { value: "high" as const, label: "Very - high stakes or regulated industry" },
      ],
    },
    {
      key: "revenue" as const,
      question: "What is your expected annual revenue?",
      options: [
        { value: "under50k" as const, label: "Under $50,000" },
        { value: "50to100k" as const, label: "$50,000 - $100,000" },
        { value: "over100k" as const, label: "Over $100,000" },
      ],
    },
    {
      key: "investment" as const,
      question: "Do you plan to raise outside investment?",
      options: [
        { value: "no" as const, label: "No - bootstrapping" },
        { value: "maybe" as const, label: "Maybe in the future" },
        { value: "yes" as const, label: "Yes - seeking VC/angel funding" },
      ],
    },
    {
      key: "taxFlex" as const,
      question: "How important is tax optimization?",
      options: [
        { value: "simple" as const, label: "Keep it simple - minimize paperwork" },
        { value: "moderate" as const, label: "Moderate - willing to do some extra work" },
        { value: "maximum" as const, label: "Maximum savings - willing to handle complexity" },
      ],
    },
  ];

  const handleAnswer = (key: keyof QuizAnswers, value: string) => {
    setQuizAnswers((prev) => ({ ...prev, [key]: value }));
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers({ owners: "", liability: "", revenue: "", investment: "", taxFlex: "" });
    setShowResult(false);
  };

  const recommendation = showResult ? getRecommendation(quizAnswers) : null;

  // Build comparison result summary for selected structures
  const comparisonResult = selectedStructures.map((key) => ({
    key,
    ...structures[key],
  }));

  const resultCount = comparisonResult.length;

  const handleCopy = () => {
    let text = "BUSINESS STRUCTURE COMPARISON\n\n";

    selectedStructures.forEach((key) => {
      const s = structures[key];
      text += `--- ${s.name} ---\n`;
      text += `Liability: ${s.liability}\n`;
      text += `Tax Treatment: ${s.taxTreatment}\n`;
      text += `Formation Cost: ${s.formationCost}\n`;
      text += `Complexity: ${s.complexity}\n`;
      text += `Best For: ${s.bestFor}\n`;
      text += `\nPros:\n`;
      s.pros.forEach((pro) => { text += `  + ${pro}\n`; });
      text += `\nCons:\n`;
      s.cons.forEach((con) => { text += `  - ${con}\n`; });
      text += "\n";
    });

    if (showResult && recommendation) {
      text += "--- QUIZ RECOMMENDATION ---\n";
      text += `Recommended: ${structures[recommendation.primary].name}\n`;
      text += `Also Consider: ${structures[recommendation.secondary].name}\n`;
      text += `Reasoning: ${recommendation.reasoning}\n`;
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Structure Comparison</h1>
        <p className="text-[var(--muted)]">
          Compare business entity types side by side or answer a few questions to get a
          personalized recommendation for your situation.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveTab("compare")}
          className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "compare"
              ? "bg-[var(--accent)] text-white"
              : "border border-[var(--border)] hover:border-[var(--accent)]"
          }`}
        >
          Side-by-Side Comparison
        </button>
        <button
          onClick={() => setActiveTab("quiz")}
          className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "quiz"
              ? "bg-[var(--accent)] text-white"
              : "border border-[var(--border)] hover:border-[var(--accent)]"
          }`}
        >
          Find Your Best Structure
        </button>
      </div>

      {activeTab === "compare" && (
        <>
          {/* Structure Selector */}
          <p className="text-sm text-[var(--muted)] mb-3">
            Comparing {resultCount} of {structureKeys.length} business structures. Click to toggle.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {structureKeys.map((key) => (
              <button
                key={key}
                onClick={() => toggleStructure(key)}
                className={`px-4 py-2 rounded-md text-sm transition-colors ${
                  selectedStructures.includes(key)
                    ? "bg-[var(--accent)] text-white font-medium"
                    : "border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                }`}
              >
                {structures[key].name}
              </button>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="border border-[var(--border)] rounded-lg overflow-x-auto mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--surface)] border-b border-[var(--border)]">
                  <th className="text-left px-4 py-3 font-medium min-w-[140px]">Feature</th>
                  {selectedStructures.map((key) => (
                    <th key={key} className="text-left px-4 py-3 font-medium min-w-[180px]">
                      {structures[key].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Liability Protection</td>
                  {selectedStructures.map((key) => (
                    <td key={key} className="px-4 py-3">{structures[key].liability}</td>
                  ))}
                </tr>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Tax Treatment</td>
                  {selectedStructures.map((key) => (
                    <td key={key} className="px-4 py-3">{structures[key].taxTreatment}</td>
                  ))}
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Formation Cost</td>
                  {selectedStructures.map((key) => (
                    <td key={key} className="px-4 py-3">{structures[key].formationCost}</td>
                  ))}
                </tr>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Complexity</td>
                  {selectedStructures.map((key) => (
                    <td key={key} className="px-4 py-3">{structures[key].complexity}</td>
                  ))}
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 font-medium text-[var(--muted)]">Best For</td>
                  {selectedStructures.map((key) => (
                    <td key={key} className="px-4 py-3">{structures[key].bestFor}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pros & Cons Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {selectedStructures.map((key) => {
              const s = structures[key];
              return (
                <div key={key} className="border border-[var(--border)] rounded-lg overflow-hidden">
                  <div className="bg-[var(--surface)] px-4 py-3 border-b border-[var(--border)]">
                    <h3 className="font-semibold">{s.name}</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <p className="text-xs font-medium text-green-700 mb-2">Advantages</p>
                      <ul className="space-y-1">
                        {s.pros.map((pro, i) => (
                          <li key={i} className="text-sm text-[var(--muted)] flex gap-2">
                            <span className="text-green-600 flex-shrink-0">+</span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-red-700 mb-2">Disadvantages</p>
                      <ul className="space-y-1">
                        {s.cons.map((con, i) => (
                          <li key={i} className="text-sm text-[var(--muted)] flex gap-2">
                            <span className="text-red-600 flex-shrink-0">-</span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Copy & Print Buttons */}
          <div className="flex gap-3 mb-8 no-print">
            <button onClick={handleCopy} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
              {copied ? "Copied!" : "Copy Comparison"}
            </button>
            <button onClick={handlePrint} className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors">
              Print
            </button>
          </div>
        </>
      )}

      {activeTab === "quiz" && (
        <div className="max-w-2xl">
          {!showResult ? (
            <>
              {/* Progress */}
              <div className="flex gap-1 mb-6">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      i <= quizStep ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-[var(--muted)] mb-2">
                Question {quizStep + 1} of {quizQuestions.length}
              </p>
              <h2 className="text-xl font-semibold mb-4">
                {quizQuestions[quizStep].question}
              </h2>
              <div className="space-y-3">
                {quizQuestions[quizStep].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(quizQuestions[quizStep].key, opt.value)}
                    className="w-full text-left border border-[var(--border)] rounded-lg px-5 py-4 hover:border-[var(--accent)] transition-colors bg-[var(--surface)]"
                  >
                    <span className="text-sm font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>

              {quizStep > 0 && (
                <button
                  onClick={() => setQuizStep(quizStep - 1)}
                  className="mt-4 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
                >
                  Back to previous question
                </button>
              )}
            </>
          ) : recommendation ? (
            <div className="space-y-6">
              <div className="border-2 border-[var(--accent)] rounded-lg p-6">
                <p className="text-xs text-[var(--accent)] font-medium mb-1">Recommended Structure</p>
                <h2 className="text-2xl font-bold mb-1">
                  {structures[recommendation.primary].name}
                </h2>
                <p className="text-sm text-[var(--muted)] mb-4">
                  Also consider: {structures[recommendation.secondary].name}
                </p>
                <p className="text-sm leading-relaxed">
                  {recommendation.reasoning}
                </p>
              </div>

              {/* Show details of recommended structure */}
              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="bg-[var(--surface)] px-4 py-3 border-b border-[var(--border)]">
                  <h3 className="font-semibold">
                    {structures[recommendation.primary].name} - Quick Facts
                  </h3>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex gap-3">
                    <span className="font-medium text-[var(--muted)] min-w-[120px]">Liability:</span>
                    <span>{structures[recommendation.primary].liability}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-medium text-[var(--muted)] min-w-[120px]">Taxes:</span>
                    <span>{structures[recommendation.primary].taxTreatment}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-medium text-[var(--muted)] min-w-[120px]">Cost:</span>
                    <span>{structures[recommendation.primary].formationCost}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-medium text-[var(--muted)] min-w-[120px]">Complexity:</span>
                    <span>{structures[recommendation.primary].complexity}</span>
                  </div>
                </div>
              </div>

              <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)] text-sm text-[var(--muted)]">
                <strong className="text-[var(--foreground)]">Disclaimer:</strong> This recommendation
                is for informational purposes only and does not constitute legal or tax advice.
                Consult with a qualified attorney and/or CPA before making your final decision.
              </div>

              <button
                onClick={resetQuiz}
                className="px-5 py-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium transition-colors"
              >
                Retake Quiz
              </button>
            </div>
          ) : null}
        </div>
      )}

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://www.legalzoom.com/business/business-formation/"
        label="Form Your Business with LegalZoom"
        description="LegalZoom makes it easy to form an LLC, corporation, or other business entity. Get started for as little as $0 plus state fees, with ongoing compliance support."
        sponsored
      />

      {/* SEO Content */}
      <section className="mt-12 space-y-6 text-sm leading-relaxed text-[var(--muted)]">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          Choosing the Right Business Structure
        </h2>
        <p>
          Selecting the right business structure is one of the first and most consequential
          decisions you will make as an entrepreneur. Your choice affects everything from
          personal liability exposure and tax obligations to your ability to raise capital and
          bring on partners. While you can change your structure later, doing so can be
          costly and complex, so it pays to make an informed decision from the start.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          Sole Proprietorship vs. LLC
        </h3>
        <p>
          Many solo business owners debate between remaining a sole proprietorship and forming
          an LLC. The sole proprietorship requires no paperwork and no formation costs, making
          it the simplest option. However, it offers zero liability protection - if your
          business is sued or takes on debt, your personal assets (home, car, savings) are on
          the line. An LLC creates a legal separation between you and the business, protecting
          your personal assets in most situations. For most businesses with any risk exposure,
          the modest cost of forming an LLC is well worth the protection it provides.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          When to Consider S-Corp Election
        </h3>
        <p>
          Once your business consistently generates $50,000 or more in net income, an S-Corp
          election can provide meaningful tax savings. As a sole proprietor or single-member
          LLC, you pay self-employment tax (15.3%) on all your business profits. With an S-Corp,
          you pay yourself a reasonable salary (subject to payroll taxes) and take the remaining
          profits as distributions, which are not subject to self-employment tax. The savings
          can amount to thousands of dollars annually, though you must weigh this against the
          added cost and complexity of running payroll and meeting S-Corp requirements.
        </p>

        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          C-Corp: The Investor-Friendly Structure
        </h3>
        <p>
          If you plan to seek venture capital or angel investment, a C-Corporation (specifically
          a Delaware C-Corp) is typically the expected structure. VCs prefer C-Corps because
          they can issue preferred stock, offer stock options to employees through incentive
          stock option plans, and have well-established legal frameworks from decades of case
          law. While C-Corps face double taxation on profits distributed as dividends, many
          startups reinvest profits into growth rather than distributing them, making this less
          of an issue in practice. Consult with a startup attorney to structure your C-Corp
          correctly from the beginning.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Start Simple, Upgrade Later", text: "Many successful businesses start as sole proprietorships and convert to an LLC or S-Corp once revenue grows. Don't over-structure a business that hasn't proven product-market fit yet." },
            { title: "Consider the S-Corp Election at $40K+ Profit", text: "If your LLC nets more than roughly $40,000 in annual profit, electing S-Corp tax status can save you thousands in self-employment taxes by splitting income into salary and distributions." },
            { title: "Separate Personal and Business Finances Immediately", text: "Regardless of structure, open a dedicated business bank account and credit card from day one. Commingling funds can pierce your LLC's liability protection." },
            { title: "Check Your State's Specific Rules", text: "Formation costs, annual fees, and franchise taxes vary dramatically by state. California charges an $800 annual LLC fee; Wyoming charges $60. Where you form matters." },
            { title: "Get an Operating Agreement Even If You're Solo", text: "A single-member LLC without an operating agreement is easier to challenge in court. Document ownership, profit distribution, and decision-making rules in writing." },
            { title: "Talk to a CPA Before Choosing", text: "The right structure depends on your specific tax situation, industry, and growth plans. A one-hour consultation with a CPA can save you far more in taxes than it costs." },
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
            { step: "Review the comparison table", desc: "Start by scanning the side-by-side comparison of all five business structures. Focus on the rows most relevant to your situation: liability protection, tax treatment, and formation costs." },
            { step: "Click a structure for details", desc: "Select any structure to see its full pros and cons list, best-use-case scenarios, and formation requirements specific to that entity type." },
            { step: "Consider your risk level", desc: "If your business involves physical products, client interactions, or significant contracts, liability protection (LLC or corporation) is usually worth the extra cost." },
            { step: "Factor in your growth plans", desc: "Planning to raise investment? C-Corps are preferred by VCs. Staying small and solo? An LLC or sole proprietorship keeps things simple. Your 3-year plan should guide the choice." },
            { step: "Consult a professional before filing", desc: "Use this tool to narrow your options, then confirm your choice with a CPA or business attorney who knows your state's rules and your specific tax situation." },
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
        <div className="space-y-3">
          {[
            {
              q: "What is the best business structure for a small business?",
              a: "For most small businesses, an LLC (Limited Liability Company) is the best starting point. It provides personal asset protection, flexible tax treatment, and relatively simple maintenance. However, the ideal structure depends on your specific situation including number of owners, expected revenue, liability concerns, and whether you plan to seek outside investment. Use the quiz above to get a personalized recommendation."
            },
            {
              q: "What is the difference between an LLC and an S-Corp?",
              a: "An LLC is a legal business entity, while S-Corp is a tax election. A single-member LLC is taxed like a sole proprietorship by default, with all profits subject to self-employment tax. An S-Corp election lets you split income into salary (subject to payroll taxes) and distributions (not subject to self-employment tax), potentially saving thousands in taxes. Many business owners form an LLC and then elect S-Corp tax treatment once profits exceed $50,000 to $60,000 annually."
            },
            {
              q: "How much does it cost to form an LLC?",
              a: "LLC formation costs vary significantly by state. State filing fees range from $50 in states like Kentucky to $500 in Massachusetts. Most states also charge annual fees or franchise taxes ranging from $0 to $800 per year. Beyond state fees, you may want to budget for an operating agreement ($0 if DIY, $500 to $2,000 if attorney-drafted), a registered agent service ($100 to $300 per year), and an EIN from the IRS (free)."
            },
            {
              q: "Can I change my business structure later?",
              a: "Yes, you can change your business structure, though some transitions are simpler than others. Converting a sole proprietorship to an LLC is straightforward. Electing S-Corp status for an existing LLC requires filing IRS Form 2553. Converting an LLC to a C-Corp is more involved and may have tax consequences. While conversions are possible, they can be costly and time-consuming, so it pays to choose the right structure from the start."
            },
            {
              q: "Do I need a lawyer to form an LLC or corporation?",
              a: "You are not legally required to hire a lawyer, and many business owners successfully file on their own using online services. However, consulting an attorney is recommended if you have multiple owners, significant assets to protect, complex tax situations, or operate in a heavily regulated industry. A business attorney can draft a proper operating agreement and ensure your formation documents comply with state requirements."
            },
            {
              q: "What is double taxation and how do I avoid it?",
              a: "Double taxation occurs with C-Corporations where profits are taxed at the corporate level (21% federal rate) and then again when distributed to shareholders as dividends (up to 20% capital gains rate). You can avoid double taxation by choosing a pass-through entity like a sole proprietorship, LLC, S-Corp, or partnership, where profits flow directly to owners' personal tax returns. Many small businesses avoid C-Corp status for this reason unless they need to attract venture capital investors."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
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
