"use client";

import { useState, useEffect, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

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
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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
            { step: "Select agreement type", desc: "Choose between a one-way NDA (one party discloses) or a mutual NDA (both parties share confidential information)." },
            { step: "Enter party names and details", desc: "Fill in the full legal names of the disclosing and receiving parties, the purpose of disclosure, and the governing state." },
            { step: "Set the duration", desc: "Choose how long the confidentiality obligation should last. Two years is the most common default for general business relationships." },
            { step: "Review the preview", desc: "Check the live document preview on the right side to make sure all details are correct and the language fits your situation." },
            { step: "Copy or print your NDA", desc: "Click 'Copy to Clipboard' to paste into a word processor for further editing, or use 'Print / Save PDF' to generate a printable document." },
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
