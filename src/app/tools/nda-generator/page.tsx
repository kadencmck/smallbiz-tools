"use client";

import { useState, useEffect, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";
import type Html2Pdf from "html2pdf.js";

type NDAPreset = "custom" | "employee" | "contractor" | "investor" | "partnership" | "vendor";

const NDA_PRESETS: Record<NDAPreset, { label: string; purpose: string; mutual: boolean; duration: number; description: string }> = {
  custom: { label: "Custom NDA", purpose: "", mutual: false, duration: 2, description: "Build your own NDA from scratch with fully customizable fields." },
  employee: { label: "Employee NDA", purpose: "Protecting proprietary business information, trade secrets, and client data disclosed to the employee during the course of employment", mutual: false, duration: 2, description: "One-way agreement for new hires who will access company secrets." },
  contractor: { label: "Contractor / Freelancer NDA", purpose: "Protecting confidential business information, project specifications, and proprietary processes shared with the contractor for the purpose of performing contracted services", mutual: false, duration: 3, description: "One-way agreement for independent contractors and freelancers." },
  investor: { label: "Investor NDA", purpose: "Evaluating a potential investment opportunity, including review of business plans, financial projections, and proprietary technology", mutual: false, duration: 2, description: "Protects your business plan and financials during fundraising." },
  partnership: { label: "Business Partnership NDA", purpose: "Exploring a potential business partnership or joint venture, including the exchange of proprietary business strategies, client information, and financial data", mutual: true, duration: 3, description: "Mutual NDA for two businesses exploring a collaboration." },
  vendor: { label: "Vendor / Supplier NDA", purpose: "Sharing proprietary product specifications, pricing structures, and supply chain information for the purpose of evaluating a potential vendor relationship", mutual: false, duration: 2, description: "Protects your specs and pricing when vetting suppliers." },
};

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming"
];

function generateNDAText(
  disclosingParty: string,
  receivingParty: string,
  purpose: string,
  duration: number,
  mutual: boolean,
  effectiveDate: string,
  governingState: string,
  includeNonSolicit: boolean = false,
  includeNonCompete: boolean = false
) {
  const dp = disclosingParty || "[DISCLOSING PARTY]";
  const rp = receivingParty || "[RECEIVING PARTY]";
  const purp = purpose || "[PURPOSE OF DISCLOSURE]";
  const state = governingState || "[STATE]";
  const date = effectiveDate || "[DATE]";
  const typeLabel = mutual ? "MUTUAL " : "";

  return `${typeLabel}NON-DISCLOSURE AGREEMENT

This ${typeLabel}Non-Disclosure Agreement (the "Agreement") is entered into as of ${date} (the "Effective Date") by and between:

Disclosing Party: ${dp}
${mutual ? "and" : ""}
Receiving Party: ${rp}
${mutual ? "\n(Each a \"Party\" and collectively the \"Parties\")" : ""}

RECITALS

WHEREAS, ${mutual ? "the Parties wish" : `${dp} (the "Disclosing Party") wishes`} to disclose certain confidential and proprietary information for the purpose of: ${purp} (the "Purpose").

NOW, THEREFORE, in consideration of the mutual covenants and agreements contained herein, the Parties agree as follows:

1. DEFINITION OF CONFIDENTIAL INFORMATION

"Confidential Information" means any and all non-public information, in any form or medium, whether written, oral, electronic, or visual, that is disclosed by ${mutual ? "either Party" : "the Disclosing Party"} to ${mutual ? "the other Party" : "the Receiving Party"}, including but not limited to:

   (a) Trade secrets, inventions, patents, copyrights, trademarks, and other intellectual property;
   (b) Business plans, strategies, forecasts, and financial information;
   (c) Customer lists, vendor information, and marketing data;
   (d) Technical data, designs, algorithms, software, and specifications;
   (e) Personnel information and organizational structure;
   (f) Any other information designated as confidential or that reasonably should be understood to be confidential.

2. OBLIGATIONS OF ${mutual ? "THE PARTIES" : "THE RECEIVING PARTY"}

${mutual ? "Each Party" : "The Receiving Party"} agrees to:

   (a) Hold all Confidential Information in strict confidence;
   (b) Not disclose Confidential Information to any third parties without prior written consent of ${mutual ? "the disclosing Party" : "the Disclosing Party"};
   (c) Use the Confidential Information solely for the Purpose described herein;
   (d) Take reasonable measures to protect the secrecy of the Confidential Information, using at least the same degree of care used to protect ${mutual ? "its" : "the Receiving Party's"} own confidential information;
   (e) Limit access to Confidential Information to employees, agents, or representatives who need to know such information for the Purpose and who are bound by confidentiality obligations no less restrictive than those contained herein.

3. EXCLUSIONS FROM CONFIDENTIAL INFORMATION

Confidential Information does not include information that:

   (a) Was publicly available at the time of disclosure or becomes publicly available through no fault of ${mutual ? "the receiving Party" : "the Receiving Party"};
   (b) Was already known to ${mutual ? "the receiving Party" : "the Receiving Party"} prior to disclosure, as evidenced by written records;
   (c) Is independently developed by ${mutual ? "the receiving Party" : "the Receiving Party"} without use of or reference to the Confidential Information;
   (d) Is rightfully received from a third party without restriction on disclosure;
   (e) Is required to be disclosed by law, regulation, or court order, provided that ${mutual ? "the receiving Party" : "the Receiving Party"} gives prompt written notice to ${mutual ? "the disclosing Party" : "the Disclosing Party"} to allow the opportunity to seek a protective order.

4. TERM AND TERMINATION

This Agreement shall remain in effect for a period of ${duration} year${duration > 1 ? "s" : ""} from the Effective Date. The obligations of confidentiality shall survive the termination or expiration of this Agreement for a period of ${duration} year${duration > 1 ? "s" : ""} following such termination or expiration.

Either Party may terminate this Agreement upon thirty (30) days prior written notice to the other Party.

5. RETURN OF MATERIALS

Upon termination of this Agreement or upon request by ${mutual ? "the disclosing Party" : "the Disclosing Party"}, ${mutual ? "the receiving Party" : "the Receiving Party"} shall promptly return or destroy all copies of Confidential Information in its possession, custody, or control, and shall certify in writing that it has done so.

6. NO LICENSE

Nothing in this Agreement grants ${mutual ? "either Party" : "the Receiving Party"} any rights, title, or interest in or to any Confidential Information, except the limited right to use it for the Purpose.

7. NO WARRANTY

ALL CONFIDENTIAL INFORMATION IS PROVIDED "AS IS." ${mutual ? "NEITHER PARTY" : "THE DISCLOSING PARTY"} MAKES NO WARRANTIES, EXPRESS OR IMPLIED, REGARDING THE ACCURACY, COMPLETENESS, OR FITNESS FOR A PARTICULAR PURPOSE OF ANY CONFIDENTIAL INFORMATION.

8. REMEDIES

${mutual ? "Each Party acknowledges" : "The Receiving Party acknowledges"} that any breach of this Agreement may cause irreparable harm for which monetary damages would be inadequate. Therefore, ${mutual ? "the disclosing Party" : "the Disclosing Party"} shall be entitled to seek equitable relief, including injunction and specific performance, in addition to all other remedies available at law or in equity.

${includeNonSolicit ? `9. NON-SOLICITATION

${mutual ? "Neither Party" : "The Receiving Party"} agrees that during the term of this Agreement and for a period of ${duration} year${duration > 1 ? "s" : ""} after its termination, ${mutual ? "neither Party" : "the Receiving Party"} shall, directly or indirectly, solicit, recruit, or hire any employee, contractor, or consultant of ${mutual ? "the other Party" : "the Disclosing Party"}, or encourage any such person to leave the employment or engagement of ${mutual ? "the other Party" : "the Disclosing Party"}.

` : ""}${includeNonCompete ? `${includeNonSolicit ? "10" : "9"}. NON-COMPETE

${mutual ? "Neither Party" : "The Receiving Party"} agrees that during the term of this Agreement and for a period of ${duration} year${duration > 1 ? "s" : ""} after its termination, ${mutual ? "neither Party" : "the Receiving Party"} shall not, directly or indirectly, engage in any business activity that is competitive with the business of ${mutual ? "the other Party" : "the Disclosing Party"} as it relates to the Purpose described herein, within any geographic area where ${mutual ? "the other Party" : "the Disclosing Party"} conducts business.

` : ""}${includeNonSolicit && includeNonCompete ? "11" : includeNonSolicit || includeNonCompete ? "10" : "9"}. GOVERNING LAW

This Agreement shall be governed by and construed in accordance with the laws of the State of ${state}, without regard to its conflict of laws principles.

${includeNonSolicit && includeNonCompete ? "12" : includeNonSolicit || includeNonCompete ? "11" : "10"}. ENTIRE AGREEMENT

This Agreement constitutes the entire agreement between the Parties with respect to the subject matter hereof and supersedes all prior and contemporaneous agreements, representations, and understandings.

${includeNonSolicit && includeNonCompete ? "13" : includeNonSolicit || includeNonCompete ? "12" : "11"}. AMENDMENTS

This Agreement may not be amended or modified except by a written instrument signed by both Parties.

${includeNonSolicit && includeNonCompete ? "14" : includeNonSolicit || includeNonCompete ? "13" : "12"}. SEVERABILITY

If any provision of this Agreement is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.

IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.


DISCLOSING PARTY:

Signature: _________________________________

Name: ${dp}

Date: _______________


RECEIVING PARTY:

Signature: _________________________________

Name: ${rp}

Date: _______________`;
}

export default function NDAGenerator() {
  const [disclosingParty, setDisclosingParty] = useState("");
  const [receivingParty, setReceivingParty] = useState("");
  const [purpose, setPurpose] = useState("");
  const [duration, setDuration] = useState(2);
  const [mutual, setMutual] = useState(false);
  const [effectiveDate, setEffectiveDate] = useState("");
  const [governingState, setGoverningState] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [preset, setPreset] = useState<NDAPreset>("custom");
  const [includeNonSolicit, setIncludeNonSolicit] = useState(false);
  const [includeNonCompete, setIncludeNonCompete] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState<"create" | "reference">("create");
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setEffectiveDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  function applyPreset(key: NDAPreset) {
    setPreset(key);
    const p = NDA_PRESETS[key];
    if (key !== "custom") {
      setPurpose(p.purpose);
      setMutual(p.mutual);
      setDuration(p.duration);
    }
  }

  async function handleDownloadPdf() {
    if (!previewRef.current || downloading) return;
    setDownloading(true);
    try {
      const html2pdf: typeof Html2Pdf = (await import("html2pdf.js")).default;
      const filename = `NDA-${disclosingParty || "Agreement"}.pdf`.replace(/\s+/g, "-");
      await html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(previewRef.current)
        .save();
    } finally {
      setDownloading(false);
    }
  }

  const result = generateNDAText(
    disclosingParty,
    receivingParty,
    purpose,
    duration,
    mutual,
    effectiveDate,
    governingState,
    includeNonSolicit,
    includeNonCompete
  );

  function handleCopy() {
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free NDA Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a professional Non-Disclosure Agreement template in seconds.
          Fill in the details below and copy or print your NDA.
        </p>
      </div>

      <div className="flex gap-2 mb-6 no-print">
        <button
          onClick={() => setActiveTab("create")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "create"
              ? "bg-[var(--accent)] text-white"
              : "border border-[var(--border)] hover:bg-[var(--surface)]"
          }`}
        >
          Create NDA
        </button>
        <button
          onClick={() => setActiveTab("reference")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "reference"
              ? "bg-[var(--accent)] text-white"
              : "border border-[var(--border)] hover:bg-[var(--surface)]"
          }`}
        >
          Quick Reference
        </button>
      </div>

      {activeTab === "reference" && (
        <section className="mb-12 no-print">
          <h2 className="text-xl font-bold mb-4">NDA Quick Reference Guide</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border border-[var(--border)] rounded-lg">
              <thead>
                <tr className="bg-[var(--surface)]">
                  <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">NDA Preset</th>
                  <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Direction</th>
                  <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Recommended Duration</th>
                  <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Key Consideration</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { preset: "Employee", direction: "One-Way", duration: "2 years", consideration: "Must survive employment termination; pair with non-compete where enforceable" },
                  { preset: "Contractor / Freelancer", direction: "One-Way", duration: "2-3 years", consideration: "Define IP ownership clearly; contractor retains own pre-existing tools" },
                  { preset: "Investor", direction: "One-Way", duration: "2 years", consideration: "Keep scope narrow — many VCs refuse broad NDAs; focus on proprietary tech" },
                  { preset: "Business Partnership", direction: "Mutual", duration: "3 years", consideration: "Both parties share info; ensure equal protection and clear exclusions" },
                  { preset: "Vendor / Supplier", direction: "One-Way", duration: "2 years", consideration: "Protect pricing, specs, and supply chain data; include return-of-materials clause" },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]/50"}>
                    <td className="px-4 py-2 border-b border-[var(--border)] font-medium">{row.preset}</td>
                    <td className="px-4 py-2 border-b border-[var(--border)]">{row.direction}</td>
                    <td className="px-4 py-2 border-b border-[var(--border)]">{row.duration}</td>
                    <td className="px-4 py-2 border-b border-[var(--border)]">{row.consideration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-2">When to Use a Mutual NDA</h3>
              <ul className="text-sm text-[var(--muted)] space-y-1 list-disc list-inside">
                <li>Joint ventures and partnerships</li>
                <li>Merger and acquisition discussions</li>
                <li>Co-development agreements</li>
                <li>Any relationship where both parties share sensitive data</li>
              </ul>
            </div>
            <div className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-2">When to Use a One-Way NDA</h3>
              <ul className="text-sm text-[var(--muted)] space-y-1 list-disc list-inside">
                <li>Hiring employees or contractors</li>
                <li>Sharing business plans with investors</li>
                <li>Vetting vendors or suppliers</li>
                <li>Any relationship where only one party discloses</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {activeTab === "create" && <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">NDA Template</legend>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(NDA_PRESETS) as NDAPreset[]).map((key) => (
                <button
                  key={key}
                  onClick={() => applyPreset(key)}
                  className={`text-left border rounded-lg p-2 text-xs transition-colors ${
                    preset === key
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 font-medium"
                      : "border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {NDA_PRESETS[key].label}
                </button>
              ))}
            </div>
            {preset !== "custom" && (
              <p className="text-xs text-[var(--muted)] mt-2">{NDA_PRESETS[preset].description}</p>
            )}
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Agreement Type</legend>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="ndaType"
                  checked={!mutual}
                  onChange={() => setMutual(false)}
                  className="accent-[var(--accent)]"
                />
                <span className="text-sm">One-Way NDA</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="ndaType"
                  checked={mutual}
                  onChange={() => setMutual(true)}
                  className="accent-[var(--accent)]"
                />
                <span className="text-sm">Mutual NDA</span>
              </label>
            </div>
            <p className="text-xs text-[var(--muted)] mt-2">
              {mutual
                ? "Both parties agree to keep each other's information confidential."
                : "Only the receiving party is bound to keep information confidential."}
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Parties</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Disclosing Party (Full Legal Name)
                </label>
                <input
                  type="text"
                  value={disclosingParty}
                  onChange={(e) => setDisclosingParty(e.target.value)}
                  placeholder="e.g. Acme Corporation"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Receiving Party (Full Legal Name)
                </label>
                <input
                  type="text"
                  value={receivingParty}
                  onChange={(e) => setReceivingParty(e.target.value)}
                  placeholder="e.g. John Smith Consulting LLC"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Purpose of Disclosure
                </label>
                <textarea
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Evaluating a potential business partnership between the parties"
                  rows={3}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Duration (Years)
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  {[1, 2, 3, 4, 5].map((y) => (
                    <option key={y} value={y}>
                      {y} year{y > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Effective Date
                </label>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Governing State
                </label>
                <select
                  value={governingState}
                  onChange={(e) => setGoverningState(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option value="">Select a state...</option>
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Optional Clauses</legend>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeNonSolicit}
                  onChange={(e) => setIncludeNonSolicit(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                <span className="text-sm">Non-Solicitation Clause</span>
              </label>
              <p className="text-xs text-[var(--muted)] ml-6">Prevents the receiving party from recruiting your employees or contractors.</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeNonCompete}
                  onChange={(e) => setIncludeNonCompete(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                <span className="text-sm">Non-Compete Clause</span>
              </label>
              <p className="text-xs text-[var(--muted)] ml-6">Restricts the receiving party from engaging in competing business activities.</p>
            </div>
          </fieldset>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="flex-1 bg-[var(--accent)] text-white px-4 py-2 rounded font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm disabled:opacity-60"
            >
              {downloading ? "Generating PDF..." : "Download PDF"}
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 border border-[var(--border)] px-4 py-2 rounded font-medium hover:bg-[var(--surface)] transition-colors text-sm"
            >
              {copied ? "Copied!" : "Copy Text"}
            </button>
            <button
              onClick={handlePrint}
              className="border border-[var(--border)] px-4 py-2 rounded font-medium hover:bg-[var(--surface)] transition-colors text-sm"
            >
              Print
            </button>
          </div>

          <div className="border border-amber-300 bg-amber-50 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium mb-1">
              Disclaimer
            </p>
            <p className="text-xs text-amber-700">
              This NDA generator provides a general template for informational
              purposes only and does not constitute legal advice. This template
              may not be suitable for your specific situation. You should consult
              with a qualified attorney before using any legal document. Use of
              this template is at your own risk.
            </p>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2 no-print">Document Preview</h2>
            <div
              ref={previewRef}
              className="border border-[var(--border)] rounded-lg p-8 bg-white text-black max-h-[80vh] overflow-y-auto print-area"
            >
              <pre className="whitespace-pre-wrap font-serif text-sm leading-relaxed">
                {result}
              </pre>
            </div>
          </div>
        </div>
      </div>}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          What Is a Non-Disclosure Agreement (NDA)?
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A Non-Disclosure Agreement, commonly known as an NDA or confidentiality
          agreement, is a legally binding contract that establishes a confidential
          relationship between two or more parties. The party or parties signing
          the agreement commit to keeping certain information private and not
          sharing it with unauthorized third parties. NDAs are essential tools for
          businesses of all sizes, from startups sharing ideas with potential
          investors to large corporations collaborating on joint ventures.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Mutual vs. One-Way NDAs
        </h3>
        <p className="text-[var(--muted)] mb-4">
          A one-way (unilateral) NDA is used when only one party discloses
          confidential information to the other. This is common in employer-employee
          relationships or when hiring a contractor. A mutual (bilateral) NDA is
          used when both parties will share confidential information with each
          other, which is typical in business partnerships, mergers, or joint
          development projects. Choosing the right type depends on the nature of
          your business relationship and who needs protection.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          When Should You Use an NDA?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          NDAs are commonly used before discussing business ideas with potential
          partners or investors, when hiring employees or contractors who will
          have access to proprietary information, during merger and acquisition
          negotiations, when sharing trade secrets or proprietary processes with
          vendors, and when entering into any relationship where sensitive
          business information will be exchanged. Having an NDA in place before
          sharing confidential information helps protect your intellectual
          property and gives you legal recourse if the information is misused.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Key Components of an Effective NDA
        </h3>
        <p className="text-[var(--muted)] mb-4">
          A well-drafted NDA should clearly define what constitutes confidential
          information, specify the obligations of each party, outline exclusions
          from confidentiality (such as publicly available information), establish
          the duration of the agreement, describe remedies for breach, and
          identify the governing law. The scope should be specific enough to be
          enforceable but broad enough to cover all sensitive information that
          may be shared during the business relationship.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Common NDA Mistakes to Avoid
        </h3>
        <p className="text-[var(--muted)] mb-4">
          One of the most frequent mistakes is making the definition of confidential
          information too broad or too vague. Courts have invalidated NDAs that
          attempt to classify &quot;all information&quot; as confidential because such
          blanket terms are considered unreasonable. Another common error is using
          excessively long durations. While trade secrets can justify 5+ year terms,
          most business information loses its competitive value within 2-3 years, and
          courts in many states will not enforce unreasonably long restrictions. Failing
          to include proper exclusions is another pitfall — if your NDA does not carve
          out publicly available information and independently developed work, the
          receiving party may argue the entire agreement is unenforceable. Finally,
          many businesses make the mistake of using a one-way NDA when a mutual NDA
          is appropriate. If both parties will share sensitive information during the
          relationship, a mutual NDA protects everyone and is easier to negotiate.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          State-by-State NDA Considerations
        </h3>
        <p className="text-[var(--muted)] mb-4">
          NDA enforceability varies significantly by state. California is notably
          restrictive — it generally does not enforce non-compete clauses within NDAs,
          though the confidentiality provisions themselves remain valid. New York
          courts require NDAs to be reasonable in scope and duration, and may reform
          (narrow) overly broad terms rather than void the entire agreement. Texas
          requires that NDAs be ancillary to an otherwise enforceable agreement and
          supported by consideration. States like Florida and Georgia tend to be more
          employer-friendly and enforce broader confidentiality restrictions. Regardless
          of state, all NDAs must have adequate consideration (something of value
          exchanged by both parties) to be enforceable. When in doubt, selecting the
          governing state where the disclosing party does business is generally the
          safest approach.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Industry-Specific NDA Tips
        </h3>
        <p className="text-[var(--muted)] mb-4">
          <strong>Technology and SaaS:</strong> Include specific references to source
          code, algorithms, API specifications, and customer usage data. Consider adding
          provisions about data handling and destruction of digital copies.
          {" "}<strong>Healthcare:</strong> NDAs in healthcare settings should reference
          HIPAA compliance and explicitly cover protected health information (PHI).
          {" "}<strong>Financial services:</strong> Include provisions for regulatory
          compliance and note that certain disclosures required by financial regulators
          are excluded from the confidentiality obligation.
          {" "}<strong>Manufacturing:</strong> Focus on protecting manufacturing
          processes, supplier relationships, and product specifications. Include
          provisions about physical prototypes and samples.
          {" "}<strong>Startups seeking investment:</strong> Keep investor NDAs
          narrow in scope — many VCs will not sign broad NDAs. Focus on protecting
          your specific proprietary technology or data rather than general business
          strategies.
        </p>
      </section>

      {/* Comparison Table: NDA Types */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">NDA Types Compared</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Feature</th>
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">One-Way (Unilateral)</th>
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Mutual (Bilateral)</th>
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Multilateral</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Who is protected?", oneWay: "Only the disclosing party", mutual: "Both parties equally", multi: "All parties (3+)" },
                { feature: "Common use case", oneWay: "Hiring employees, contractors", mutual: "Partnerships, joint ventures", multi: "Multi-party deals, consortiums" },
                { feature: "Complexity", oneWay: "Simple", mutual: "Moderate", multi: "High" },
                { feature: "Negotiation difficulty", oneWay: "Easy — one side sets terms", mutual: "Moderate — both sides review", multi: "Difficult — multiple interests" },
                { feature: "Typical duration", oneWay: "1-3 years", mutual: "2-5 years", multi: "Varies by project" },
                { feature: "Cost to draft with attorney", oneWay: "$200-$500", mutual: "$300-$800", multi: "$500-$2,000+" },
                { feature: "Available in this tool?", oneWay: "Yes", mutual: "Yes", multi: "No (use an attorney)" },
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]/50"}>
                  <td className="px-4 py-2 border-b border-[var(--border)] font-medium">{row.feature}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{row.oneWay}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{row.mutual}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{row.multi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* NDA vs. Other Agreements */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">NDA vs. Other Confidentiality Agreements</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Agreement</th>
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">Purpose</th>
                <th className="text-left px-4 py-3 border-b border-[var(--border)] font-medium">When to Use</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "NDA (Non-Disclosure Agreement)", purpose: "Prevents sharing of confidential information", when: "Before sharing trade secrets, business plans, or proprietary data" },
                { name: "Non-Compete Agreement", purpose: "Restricts working for or starting a competing business", when: "Employment contracts, business sales, partnership exits" },
                { name: "Non-Solicitation Agreement", purpose: "Prevents poaching employees or clients", when: "When an employee or partner leaves your company" },
                { name: "Confidentiality Clause (in a contract)", purpose: "Embedded confidentiality terms within a larger agreement", when: "Service agreements, vendor contracts, licensing deals" },
                { name: "Trade Secret Policy", purpose: "Internal company policy for handling secrets", when: "Company-wide employee handbook or onboarding materials" },
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]/50"}>
                  <td className="px-4 py-2 border-b border-[var(--border)] font-medium">{row.name}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{row.purpose}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{row.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AdPlaceholder size="leaderboard" className="no-print" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Be Specific About Confidential Info", text: "Clearly define what counts as confidential information. Vague definitions can make an NDA harder to enforce in court if a breach occurs." },
            { title: "Choose the Right NDA Type", text: "Use a mutual NDA when both parties will share sensitive information. A one-way NDA is sufficient when only one party is disclosing." },
            { title: "Set a Reasonable Duration", text: "Two years is standard for most business relationships. Trade secrets may justify longer terms, but courts may not enforce unreasonably long durations." },
            { title: "Include Clear Exclusions", text: "Always specify what is not confidential, such as publicly available information or independently developed ideas, to avoid overly broad restrictions." },
            { title: "Use Full Legal Names", text: "Always use the full legal entity name (e.g., 'Acme Corporation, Inc.') rather than informal names to ensure the agreement is legally binding." },
            { title: "Have an Attorney Review High-Stakes NDAs", text: "For agreements involving significant trade secrets, potential investors, or large partnerships, invest in a legal review before signing." },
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
            { step: "Choose a template", desc: "Select a preset template (Employee, Contractor, Investor, Partnership, or Vendor) to auto-fill common settings, or choose Custom to build from scratch." },
            { step: "Select agreement type", desc: "Choose between a one-way NDA (one party discloses) or a mutual NDA (both parties share confidential information). Presets set this automatically." },
            { step: "Enter party names and details", desc: "Fill in the full legal names of the disclosing and receiving parties, the purpose of disclosure, and the governing state." },
            { step: "Set the duration", desc: "Choose how long the confidentiality obligation should last. Two years is the most common default for general business relationships." },
            { step: "Review the preview", desc: "Check the live document preview on the right side to make sure all details are correct and the language fits your situation." },
            { step: "Download, copy, or print your NDA", desc: "Click 'Download PDF' to save a professional PDF, 'Copy Text' to paste into a word processor, or 'Print' to send directly to your printer." },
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
        href="https://www.legalzoom.com/personal/estate-planning/nda-overview.html"
        label="Recommended: LegalZoom NDA Services"
        description="Need a legally reviewed NDA tailored to your specific situation? LegalZoom connects you with attorneys who can customize your agreement and ensure it is enforceable in your state."
        sponsored
      />

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "What is a non-disclosure agreement (NDA)?",
              a: "A non-disclosure agreement (NDA), also called a confidentiality agreement, is a legally binding contract that prevents one or both parties from sharing confidential information with third parties. NDAs are commonly used to protect trade secrets, business strategies, client lists, and proprietary technology during business partnerships, hiring, or investment discussions."
            },
            {
              q: "What is the difference between a mutual and one-way NDA?",
              a: "A one-way (unilateral) NDA protects only one party's confidential information, meaning only the receiving party is bound to secrecy. A mutual (bilateral) NDA protects both parties equally, which is appropriate when both sides will share sensitive information. Mutual NDAs are common in business partnerships and joint ventures, while one-way NDAs are typical for employer-employee or client-vendor relationships."
            },
            {
              q: "How long does an NDA last?",
              a: "NDA durations typically range from 1 to 5 years, with 2 years being the most common for general business purposes. The appropriate duration depends on the nature of the information being protected. Trade secrets may warrant longer protection periods, while time-sensitive business information may only need 1 year. The confidentiality obligation usually survives for the same duration after the agreement terminates."
            },
            {
              q: "Is an NDA legally enforceable?",
              a: "Yes, a properly drafted NDA is legally enforceable in court. For an NDA to be enforceable, it must clearly define what constitutes confidential information, have reasonable scope and duration, and be signed by all parties. Courts may refuse to enforce NDAs that are overly broad, unreasonably long, or that attempt to restrict information that is already public."
            },
            {
              q: "When should I use an NDA?",
              a: "You should use an NDA before sharing sensitive information with potential business partners, investors, contractors, or employees. Common scenarios include discussing a new business idea, sharing proprietary processes during vendor evaluation, beginning merger or acquisition talks, and onboarding freelancers or consultants who will access your internal systems or data."
            },
            {
              q: "What happens if someone violates an NDA?",
              a: "If someone breaches an NDA, the injured party can pursue legal remedies including monetary damages to compensate for financial losses and injunctive relief to prevent further disclosure. Courts may also award attorneys' fees and legal costs. The remedies clause in your NDA is critical because it establishes that breaches cause irreparable harm, making it easier to obtain emergency court orders to stop ongoing violations."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-sm hover:bg-[var(--surface)] transition-colors"
              >
                {faq.q}
                <span className="ml-2 flex-shrink-0 text-[var(--muted)]">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
