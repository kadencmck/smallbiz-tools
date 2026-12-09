"use client";

import { useState, useEffect, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
  governingState: string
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

9. GOVERNING LAW

This Agreement shall be governed by and construed in accordance with the laws of the State of ${state}, without regard to its conflict of laws principles.

10. ENTIRE AGREEMENT

This Agreement constitutes the entire agreement between the Parties with respect to the subject matter hereof and supersedes all prior and contemporaneous agreements, representations, and understandings.

11. AMENDMENTS

This Agreement may not be amended or modified except by a written instrument signed by both Parties.

12. SEVERABILITY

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
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setEffectiveDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const ndaText = generateNDAText(
    disclosingParty,
    receivingParty,
    purpose,
    duration,
    mutual,
    effectiveDate,
    governingState
  );

  function handleCopy() {
    navigator.clipboard.writeText(ndaText).then(() => {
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

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6 no-print">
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

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white px-4 py-2 rounded font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm"
            >
              {copied ? "Copied!" : "Copy to Clipboard"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] px-4 py-2 rounded font-medium hover:bg-[var(--surface)] transition-colors text-sm"
            >
              Print / Save PDF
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
                {ndaText}
              </pre>
            </div>
          </div>
        </div>
      </div>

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
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
