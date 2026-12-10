"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts } from "pdf-lib";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

type TaxClassification =
  | "individual"
  | "c-corp"
  | "s-corp"
  | "partnership"
  | "trust"
  | "llc"
  | "other";

const w9Faqs = [
  {
    q: "Who needs to fill out a W-9 form?",
    a: "Any U.S. person (including individuals, sole proprietors, LLCs, partnerships, and corporations) who receives payments for services as an independent contractor or freelancer needs to provide a completed W-9 to the paying entity. You will also need to fill out a W-9 when opening a bank account, applying for a mortgage, or engaging in real estate transactions.",
  },
  {
    q: "Is it safe to fill out a W-9 form online?",
    a: "This tool runs entirely in your browser. Your data is never transmitted to any server, stored in any database, or shared with any third party. The form preview is generated locally on your device. However, once you print or save the completed form, treat it as sensitive information since it contains your taxpayer identification number.",
  },
  {
    q: "What is the difference between an SSN and an EIN on a W-9?",
    a: "A Social Security Number (SSN) is used by individuals and sole proprietors. An Employer Identification Number (EIN) is used by businesses with employees, corporations, partnerships, and multi-member LLCs. If you are a sole proprietor without employees, you can use either your SSN or an EIN. Many freelancers obtain an EIN to avoid giving out their SSN on W-9 forms.",
  },
  {
    q: "What happens if I do not provide a W-9 when requested?",
    a: "If you fail to provide a completed W-9 to a requesting party, they are required to withhold 24% of your payments for federal backup withholding and remit it to the IRS. This backup withholding reduces your take-home pay significantly. You can claim the withheld amount as a credit on your tax return, but it ties up your cash flow in the meantime.",
  },
  {
    q: "Does filling out a W-9 mean I owe taxes?",
    a: "Filling out a W-9 itself does not create a tax obligation. It simply provides your taxpayer identification number to the entity paying you so they can report those payments to the IRS. You owe taxes based on your total income and applicable deductions. If you receive $600 or more from a single payer, they will issue a 1099 form using the information from your W-9.",
  },
  {
    q: "How do I choose the correct federal tax classification?",
    a: "If you work as an individual freelancer or sole proprietor, select Individual/sole proprietor. If you operate as a single-member LLC that has not elected corporate tax treatment, also select that option. Multi-member LLCs should select LLC and specify their tax classification (C corp, S corp, or Partnership). If you are unsure, consult a tax professional before submitting.",
  },
];

export default function W9FormGenerator() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [taxClass, setTaxClass] = useState<TaxClassification>("individual");
  const [llcClass, setLlcClass] = useState("C");
  const [otherDesc, setOtherDesc] = useState("");
  const [exemptPayee, setExemptPayee] = useState("");
  const [exemptFatca, setExemptFatca] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [accountNumbers, setAccountNumbers] = useState("");
  const [tinType, setTinType] = useState<"ssn" | "ein">("ssn");
  const [tin, setTin] = useState("");
  function formatTin(value: string): string {
    const digits = value.replace(/\D/g, "");
    if (tinType === "ssn") {
      if (digits.length <= 3) return digits;
      if (digits.length <= 5) return digits.slice(0, 3) + "-" + digits.slice(3);
      return digits.slice(0, 3) + "-" + digits.slice(3, 5) + "-" + digits.slice(5, 9);
    } else {
      if (digits.length <= 2) return digits;
      return digits.slice(0, 2) + "-" + digits.slice(2, 9);
    }
  }

  function handleTinChange(value: string) {
    const digits = value.replace(/\D/g, "");
    if (digits.length <= 9) setTin(digits);
  }

  const [downloading, setDownloading] = useState(false);

  async function handleDownloadW9() {
    setDownloading(true);
    try {
      // Load the official IRS W-9 PDF
      const resp = await fetch(new URL("/forms/w9-blank.pdf", window.location.origin));
      if (!resp.ok) throw new Error(`Failed to load W-9 PDF: ${resp.status}`);
      const pdfBytes = await resp.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const page = pdfDoc.getPages()[0]; // All fields are on page 1

      const fontSize = 10;
      const checkSize = 8;

      // Field coordinates from the actual PDF form fields (y is from bottom)
      // Line 1: Name
      page.drawText(name, { x: 62, y: 664, size: fontSize, font });
      // Line 2: Business name
      page.drawText(businessName, { x: 62, y: 640, size: fontSize, font });

      // Line 3: Tax classification checkboxes
      // Checkbox positions from the PDF: individual=73, c-corp=180, s-corp=252, partnership=324, trust=388.8, llc=73(row2), other=73(row3)
      const checkmark = "X";
      if (taxClass === "individual") page.drawText(checkmark, { x: 74, y: 604, size: checkSize, font });
      if (taxClass === "c-corp") page.drawText(checkmark, { x: 181, y: 604, size: checkSize, font });
      if (taxClass === "s-corp") page.drawText(checkmark, { x: 253, y: 604, size: checkSize, font });
      if (taxClass === "partnership") page.drawText(checkmark, { x: 325, y: 604, size: checkSize, font });
      if (taxClass === "trust") page.drawText(checkmark, { x: 390, y: 604, size: checkSize, font });
      if (taxClass === "llc") {
        page.drawText(checkmark, { x: 74, y: 591, size: checkSize, font });
        page.drawText(llcClass, { x: 422, y: 591, size: fontSize, font });
      }
      if (taxClass === "other") {
        page.drawText(checkmark, { x: 74, y: 555, size: checkSize, font });
        page.drawText(otherDesc, { x: 166, y: 555, size: fontSize, font });
      }

      // 3b checkbox (applies to accounts outside US) — skip unless user checked it
      // Exempt payee code (line 4)
      page.drawText(exemptPayee, { x: 547, y: 591, size: fontSize, font });
      // FATCA exemption code
      page.drawText(exemptFatca, { x: 504, y: 555, size: fontSize, font });

      // Line 5: Address
      page.drawText(address, { x: 62, y: 496, size: fontSize, font });
      // Line 6: City, state, ZIP
      const cityStateZip = [city, state].filter(Boolean).join(", ") + (zip ? ` ${zip}` : "");
      page.drawText(cityStateZip, { x: 62, y: 472, size: fontSize, font });

      // Requester's name and address (right side)
      page.drawText(requesterName, { x: 393, y: 482, size: 8, font });

      // Line 7: Account numbers
      page.drawText(accountNumbers, { x: 62, y: 448, size: fontSize, font });

      // Part I: TIN — SSN boxes (3-2-4 digit groups)
      const digits = tin.replace(/\D/g, "");
      if (tinType === "ssn" && digits.length > 0) {
        // SSN: first 3 digits, next 2, last 4
        const ssn1 = digits.slice(0, 3);
        const ssn2 = digits.slice(3, 5);
        const ssn3 = digits.slice(5, 9);
        // Field positions from PDF: f1_11 (x:417.6, y:395.968, w:43.2), f1_12 (x:475.2, w:28.8), f1_13 (x:518.4, w:57.6)
        page.drawText(ssn1, { x: 425, y: 402, size: 12, font });
        page.drawText(ssn2, { x: 480, y: 402, size: 12, font });
        page.drawText(ssn3, { x: 525, y: 402, size: 12, font });
      }
      if (tinType === "ein" && digits.length > 0) {
        // EIN: first 2 digits, last 7
        const ein1 = digits.slice(0, 2);
        const ein2 = digits.slice(2, 9);
        // Field positions: f1_14 (x:417.6, y:347.966, w:28.8), f1_15 (x:460.8, w:100.8)
        page.drawText(ein1, { x: 425, y: 354, size: 12, font });
        page.drawText(ein2, { x: 467, y: 354, size: 12, font });
      }

      // Save and download
      const filledBytes = await pdfDoc.save();
      const blob = new Blob([filledBytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `W-9_${name.replace(/\s+/g, "_") || "form"}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("There was an error generating the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  const taxClassLabels: Record<TaxClassification, string> = {
    individual: "Individual/sole proprietor or single-member LLC",
    "c-corp": "C Corporation",
    "s-corp": "S Corporation",
    partnership: "Partnership",
    trust: "Trust/estate",
    llc: "Limited liability company",
    other: "Other",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2 no-print">W-9 Form Generator</h1>
      <p className="text-[var(--muted)] mb-8 no-print">
        Fill out the fields below, then download the official IRS W-9 PDF with your information filled in. Your data never leaves your browser.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form Fields */}
        <div className="space-y-5 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Taxpayer Information</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  1. Name (as shown on your income tax return)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John A. Smith"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  2. Business name / disregarded entity name (if different)
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Smith Consulting LLC"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              3. Federal Tax Classification
            </legend>
            <div className="space-y-2">
              {(Object.keys(taxClassLabels) as TaxClassification[]).map((key) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="taxClass"
                    checked={taxClass === key}
                    onChange={() => setTaxClass(key)}
                    className="accent-[var(--accent)]"
                  />
                  <span className="text-sm">{taxClassLabels[key]}</span>
                </label>
              ))}
              {taxClass === "llc" && (
                <div className="ml-6 mt-1">
                  <label className="text-xs text-[var(--muted)]">
                    LLC tax classification:
                  </label>
                  <select
                    value={llcClass}
                    onChange={(e) => setLlcClass(e.target.value)}
                    className="ml-2 border border-[var(--border)] rounded px-2 py-1 text-sm"
                  >
                    <option value="C">C - C corporation</option>
                    <option value="S">S - S corporation</option>
                    <option value="P">P - Partnership</option>
                  </select>
                </div>
              )}
              {taxClass === "other" && (
                <div className="ml-6 mt-1">
                  <input
                    type="text"
                    value={otherDesc}
                    onChange={(e) => setOtherDesc(e.target.value)}
                    placeholder="Describe..."
                    className="border border-[var(--border)] rounded px-2 py-1 text-sm w-full"
                  />
                </div>
              )}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">4. Exemptions</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Exempt payee code (if any)
                </label>
                <input
                  type="text"
                  value={exemptPayee}
                  onChange={(e) => setExemptPayee(e.target.value)}
                  placeholder="e.g. 1-13 or leave blank"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Exemption from FATCA reporting code (if any)
                </label>
                <input
                  type="text"
                  value={exemptFatca}
                  onChange={(e) => setExemptFatca(e.target.value)}
                  placeholder="e.g. A-M or leave blank"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">5-6. Address</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Address (number, street, apt/suite)
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. 123 Main St, Suite 100"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-[var(--muted)]">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  >
                    <option value="">--</option>
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">ZIP</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">7. Optional</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Requester&apos;s name and address (optional)
                </label>
                <input
                  type="text"
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Account number(s) (optional)
                </label>
                <input
                  type="text"
                  value={accountNumbers}
                  onChange={(e) => setAccountNumbers(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">
              Part I - Taxpayer Identification Number (TIN)
            </legend>
            <div className="space-y-3">
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tinType"
                    checked={tinType === "ssn"}
                    onChange={() => { setTinType("ssn"); setTin(""); }}
                    className="accent-[var(--accent)]"
                  />
                  <span className="text-sm">Social Security Number (SSN)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tinType"
                    checked={tinType === "ein"}
                    onChange={() => { setTinType("ein"); setTin(""); }}
                    className="accent-[var(--accent)]"
                  />
                  <span className="text-sm">Employer Identification Number (EIN)</span>
                </label>
              </div>
              <input
                type="text"
                value={formatTin(tin)}
                onChange={(e) => handleTinChange(e.target.value)}
                placeholder={tinType === "ssn" ? "XXX-XX-XXXX" : "XX-XXXXXXX"}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm font-mono"
              />
              <p className="text-xs text-[var(--muted)]">
                Your TIN is never stored or transmitted. It is written directly into the PDF on your device.
              </p>
            </div>
          </fieldset>

          <div className="space-y-3">
            <button
              onClick={handleDownloadW9}
              disabled={downloading || !name}
              className="w-full bg-[var(--accent)] text-white px-4 py-3 rounded font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {downloading ? "Generating PDF..." : "Download Filled W-9 PDF"}
            </button>
            {!name && (
              <p className="text-xs text-center text-[var(--muted)]">Enter your name above to enable download</p>
            )}
            <a
              href="https://www.irs.gov/pub/irs-pdf/fw9.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm text-[var(--accent)] hover:underline"
            >
              Download blank W-9 from IRS.gov
            </a>
          </div>

          <div className="border border-amber-300 bg-amber-50 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium mb-1">
              Important Legal Disclaimer
            </p>
            <p className="text-xs text-amber-700">
              This is a convenience tool that generates a W-9 form preview for
              informational purposes only. It does NOT submit anything to the IRS.
              Always verify your information against the current official IRS Form
              W-9 (Rev. March 2024 or later) before submitting to any requesting
              party. The creators of this tool are not tax professionals and this
              does not constitute tax advice. Consult a qualified tax professional
              for guidance specific to your situation.
            </p>
          </div>
        </div>

        {/* Official W-9 PDF Preview */}
        <div className="no-print">
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2">Official IRS W-9 Form</h2>
            <div className="border border-[var(--border)] rounded-lg overflow-hidden" style={{ height: "85vh" }}>
              <iframe
                src="/forms/w9-blank.pdf"
                title="Official IRS Form W-9"
                className="w-full h-full"
                style={{ border: "none" }}
              />
            </div>
            <p className="text-xs text-[var(--muted)] mt-2">
              This is the official IRS Form W-9 (Rev. March 2024). Use the form on the left to prepare your information, then{" "}
              <a
                href="https://www.irs.gov/pub/irs-pdf/fw9.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:underline"
              >
                download a fillable copy from IRS.gov
              </a>{" "}
              to complete and submit.
            </p>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          What Is IRS Form W-9?
        </h2>
        <p className="text-[var(--muted)] mb-4">
          IRS Form W-9, officially titled &ldquo;Request for Taxpayer Identification Number
          and Certification,&rdquo; is one of the most commonly used tax forms in the United
          States. Businesses use it to collect the taxpayer identification number (TIN) of
          individuals and entities they pay for services. If you work as a freelancer,
          independent contractor, or run a small business, you have almost certainly been
          asked to fill out a W-9 at some point. The form itself is not filed with the IRS
          by the person completing it; instead, the requesting party uses the information to
          prepare information returns such as Form 1099-NEC or 1099-MISC.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          When Do You Need to Fill Out a W-9?
        </h3>
        <p className="text-[var(--muted)] mb-4">
          You will typically receive a W-9 request when you begin working as an independent
          contractor for a new client, open a new bank or investment account, receive
          real estate rental income, engage in certain real estate transactions, or receive
          cancellation of debt income. Any entity that will pay you $600 or more during a
          tax year for non-employee services is required to collect your W-9 information.
          Failing to provide a completed W-9 can result in backup withholding of 24% on
          your payments, so it is important to respond to W-9 requests promptly.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Contractor vs. Employee: Why It Matters
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The W-9 is specifically for independent contractors, freelancers, and other
          non-employees. If you are a W-2 employee, your employer collects your tax
          information through Form W-4 instead. The distinction is critical because
          contractors are responsible for paying their own self-employment taxes (Social
          Security and Medicare), estimated quarterly taxes, and do not receive benefits
          like health insurance or retirement matching from the hiring entity. As a
          contractor, you can deduct business expenses on Schedule C, which can
          significantly reduce your taxable income. Understanding your classification
          affects everything from tax liability to the deductions available to you.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Federal Tax Classification on the W-9
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Line 3 of the W-9 asks for your federal tax classification. Sole proprietors
          and single-member LLCs check &ldquo;Individual/sole proprietor or single-member
          LLC.&rdquo; Multi-member LLCs must select their tax classification (C corporation,
          S corporation, or Partnership). Choosing the correct classification is essential
          because it determines how your income is reported and taxed. If you are unsure
          which classification applies to your entity, consult a tax professional before
          submitting your W-9.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Use Your EIN, Not Your SSN", text: "If you have a business EIN, use it instead of your Social Security Number. This limits SSN exposure and reduces identity theft risk when sharing the form." },
            { title: "Never Email an Unencrypted W-9", text: "A W-9 contains your TIN (SSN or EIN). Send it via encrypted email, a secure file sharing service, or hand-deliver a physical copy." },
            { title: "Only Send W-9s to Legitimate Requesters", text: "Businesses that pay you $600+ are required to collect a W-9. Be wary of requests from unfamiliar parties -- this is a common phishing vector." },
            { title: "Check Your Tax Classification Carefully", text: "Sole proprietor, LLC, S-Corp, and C-Corp have different tax implications. Selecting the wrong classification can cause withholding errors and IRS notices." },
            { title: "Keep It Updated", text: "Submit a new W-9 whenever your business name, address, entity type, or TIN changes. Outdated W-9s lead to mismatched 1099s and IRS penalties." },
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
            { step: "Enter your legal name", desc: "Provide the name exactly as it appears on your tax return. For sole proprietors, this is your personal name." },
            { step: "Add your business name if different", desc: "If you operate under a DBA (\"doing business as\") or trade name, enter it here. Leave blank if it matches your legal name." },
            { step: "Select your tax classification", desc: "Choose individual/sole proprietor, LLC, C-Corp, S-Corp, partnership, or trust/estate. This determines how the payer reports your income." },
            { step: "Enter your TIN", desc: "Provide your SSN (for individuals) or EIN (for businesses). The tool formats and validates the number automatically." },
            { step: "Download and sign", desc: "Click \"Download Filled W-9 PDF\" to get the official IRS form with your information filled in. Print it, sign, date, and send to the requester." },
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
          {w9Faqs.map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--surface)] transition-colors"
              >
                <span className="font-medium text-sm pr-4">{faq.q}</span>
                <span className="text-[var(--muted)] flex-shrink-0">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)]">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.irs.gov/forms-pubs/about-form-w-9"
        label="Download the Official IRS W-9 Form"
        description="Always verify your information against the current official IRS Form W-9. Download the latest revision directly from irs.gov."
      />
    </div>
  );
}
