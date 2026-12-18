"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type ActiveTab = "generator" | "comparison";

export default function TermsOfServiceGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [serviceType, setServiceType] = useState("saas");
  const [contactEmail, setContactEmail] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [copied, setCopied] = useState(false);
  const [effectiveDate, setEffectiveDate] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("generator");

  useEffect(() => {
    setEffectiveDate(new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }));
  }, []);

  const serviceTypeLabels: Record<string, string> = {
    saas: "Software as a Service (SaaS)",
    ecommerce: "E-Commerce",
    content: "Content / Media",
    marketplace: "Marketplace",
  };

  function buildTerms(): string {
    const company = companyName || "[Company Name]";
    const url = websiteUrl || "[Website URL]";
    const email = contactEmail || "[Contact Email]";
    const gov = jurisdiction || "[Jurisdiction]";
    const sType = serviceTypeLabels[serviceType];

    let t = `TERMS OF SERVICE\n${"=".repeat(16)}\n\n`;
    t += `Effective Date: ${effectiveDate || "[Date]"}\n\n`;
    t += `Please read these Terms of Service ("Terms") carefully before using ${url} (the "Website") operated by ${company} ("we," "us," or "our").\n\n`;

    // 1. Acceptance
    t += `1. ACCEPTANCE OF TERMS\n`;
    t += `---------------------\n`;
    t += `By accessing or using our Website, you agree to be bound by these Terms. If you do not agree to all of these Terms, you may not access or use the Website. We reserve the right to modify these Terms at any time. Your continued use of the Website after any changes constitutes your acceptance of the new Terms.\n\n`;

    // 2. Description of Service
    t += `2. DESCRIPTION OF SERVICE\n`;
    t += `-------------------------\n`;
    if (serviceType === "saas") {
      t += `${company} provides a ${sType} platform accessible via the Website. Our service allows users to access software applications hosted on our servers. Features, functionality, and pricing may change at our discretion with reasonable notice to users.\n\n`;
    } else if (serviceType === "ecommerce") {
      t += `${company} operates an ${sType} platform through the Website where users can browse, purchase, and receive products. Product availability, pricing, and shipping terms are subject to change without prior notice.\n\n`;
    } else if (serviceType === "content") {
      t += `${company} provides a ${sType} platform through the Website where users can access articles, media, and other content. Content availability and access levels may change at our discretion.\n\n`;
    } else {
      t += `${company} operates a ${sType} platform through the Website that connects buyers and sellers. ${company} acts as an intermediary and is not a party to any transaction between users unless otherwise specified.\n\n`;
    }

    // 3. User Accounts
    t += `3. USER ACCOUNTS\n`;
    t += `----------------\n`;
    t += `To access certain features of the Website, you may be required to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to:\n`;
    t += `  - Provide accurate and complete registration information\n`;
    t += `  - Keep your account information up to date\n`;
    t += `  - Notify us immediately of any unauthorized use of your account\n`;
    t += `  - Not share your account credentials with others\n\n`;

    // 4. User Conduct
    t += `4. USER CONDUCT\n`;
    t += `---------------\n`;
    t += `You agree not to use the Website to:\n`;
    t += `  - Violate any applicable laws or regulations\n`;
    t += `  - Infringe upon the rights of others\n`;
    t += `  - Transmit harmful, offensive, or objectionable content\n`;
    t += `  - Attempt to gain unauthorized access to our systems\n`;
    t += `  - Interfere with or disrupt the Website or its servers\n`;
    t += `  - Use automated means to access the Website without our permission\n\n`;

    // 5. Payments (if applicable)
    if (serviceType === "saas" || serviceType === "ecommerce" || serviceType === "marketplace") {
      t += `5. PAYMENTS AND BILLING\n`;
      t += `----------------------\n`;
      if (serviceType === "saas") {
        t += `Certain features of the Website may require a paid subscription. By subscribing, you agree to pay the fees associated with your chosen plan. Fees are non-refundable except as required by law. We reserve the right to change our pricing with reasonable notice. If you do not agree to a price change, you may cancel your subscription before the change takes effect.\n\n`;
      } else if (serviceType === "ecommerce") {
        t += `All prices displayed on the Website are in the applicable currency and may be subject to taxes and shipping charges. Payment is required at the time of purchase. We reserve the right to refuse or cancel any order. Refund and return policies are detailed separately on the Website.\n\n`;
      } else {
        t += `Transactions between users on the marketplace may be subject to fees as described on the Website. ${company} may process payments on behalf of sellers and is not responsible for the quality or delivery of goods or services provided by third-party sellers.\n\n`;
      }
    }

    const paymentOffset = (serviceType === "saas" || serviceType === "ecommerce" || serviceType === "marketplace") ? 1 : 0;
    let n = 5 + paymentOffset;

    // Intellectual Property
    t += `${n}. INTELLECTUAL PROPERTY\n`;
    t += `${"─".repeat(22)}\n`;
    t += `All content, features, and functionality of the Website, including but not limited to text, graphics, logos, icons, images, and software, are the property of ${company} or its licensors and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content on the Website without our express written permission.\n\n`;
    n++;

    // Termination
    t += `${n}. TERMINATION\n`;
    t += `-------------\n`;
    t += `We may terminate or suspend your account and access to the Website at our sole discretion, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties. Upon termination, your right to use the Website will immediately cease. All provisions of these Terms that by their nature should survive termination will survive.\n\n`;
    n++;

    // Limitation of Liability
    t += `${n}. LIMITATION OF LIABILITY\n`;
    t += `-------------------------\n`;
    t += `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, ${company.toUpperCase()} SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, OR GOODWILL, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE WEBSITE. OUR TOTAL LIABILITY FOR ALL CLAIMS RELATED TO THE WEBSITE SHALL NOT EXCEED THE AMOUNT YOU HAVE PAID TO US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.\n\n`;
    n++;

    // Disclaimer
    t += `${n}. DISCLAIMER OF WARRANTIES\n`;
    t += `--------------------------\n`;
    t += `THE WEBSITE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE WEBSITE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.\n\n`;
    n++;

    // Indemnification
    t += `${n}. INDEMNIFICATION\n`;
    t += `-----------------\n`;
    t += `You agree to indemnify, defend, and hold harmless ${company}, its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorneys' fees) arising out of or in connection with your use of the Website or violation of these Terms.\n\n`;
    n++;

    // Governing Law
    t += `${n}. GOVERNING LAW\n`;
    t += `---------------\n`;
    t += `These Terms shall be governed by and construed in accordance with the laws of ${gov}, without regard to its conflict of law provisions. Any legal action or proceeding arising out of or relating to these Terms shall be brought exclusively in the courts of ${gov}.\n\n`;
    n++;

    // Severability
    t += `${n}. SEVERABILITY\n`;
    t += `--------------\n`;
    t += `If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that these Terms will otherwise remain in full force and effect.\n\n`;
    n++;

    // Contact
    t += `${n}. CONTACT INFORMATION\n`;
    t += `---------------------\n`;
    t += `If you have any questions about these Terms, please contact us at:\n\n`;
    t += `${company}\n`;
    t += `Email: ${email}\n`;
    t += `Website: ${url}\n`;

    return t;
  }

  function handleCopy() {
    navigator.clipboard.writeText(buildTerms()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  function handleDownload() {
    const blob = new Blob([buildTerms()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `terms-of-service-${(companyName || "company").toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Free Terms of Service Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a terms of service agreement for your website or application.
          Fill in your details below and copy the result.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveTab("generator")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "generator" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Generate Terms
        </button>
        <button
          onClick={() => setActiveTab("comparison")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "comparison" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Compare Service Types
        </button>
      </div>

      {activeTab === "comparison" && (
        <div className="mb-8 overflow-x-auto">
          <p className="text-sm text-[var(--muted)] mb-4">
            Different business types require different Terms of Service clauses. Use this comparison to understand which sections apply to your business.
          </p>
          <table className="w-full border-collapse border border-[var(--border)] text-sm">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="border border-[var(--border)] px-4 py-2 text-left">Clause</th>
                <th className="border border-[var(--border)] px-4 py-2 text-center">SaaS</th>
                <th className="border border-[var(--border)] px-4 py-2 text-center">E-Commerce</th>
                <th className="border border-[var(--border)] px-4 py-2 text-center">Content / Media</th>
                <th className="border border-[var(--border)] px-4 py-2 text-center">Marketplace</th>
              </tr>
            </thead>
            <tbody>
              {[
                { clause: "Acceptance of Terms", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "Service Description", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "User Accounts", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "Payments & Billing", saas: true, ecommerce: true, content: false, marketplace: true },
                { clause: "Subscription Terms", saas: true, ecommerce: false, content: false, marketplace: false },
                { clause: "Refund/Return Policy", saas: false, ecommerce: true, content: false, marketplace: true },
                { clause: "Intellectual Property", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "User-Generated Content", saas: false, ecommerce: false, content: true, marketplace: true },
                { clause: "Third-Party Sellers", saas: false, ecommerce: false, content: false, marketplace: true },
                { clause: "Limitation of Liability", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "Disclaimer of Warranties", saas: true, ecommerce: true, content: true, marketplace: true },
                { clause: "Governing Law", saas: true, ecommerce: true, content: true, marketplace: true },
              ].map((row) => (
                <tr key={row.clause}>
                  <td className="border border-[var(--border)] px-4 py-2 font-medium">{row.clause}</td>
                  {[row.saas, row.ecommerce, row.content, row.marketplace].map((included, i) => (
                    <td key={i} className={`border border-[var(--border)] px-4 py-2 text-center ${included ? "text-green-600" : "text-gray-300"}`}>
                      {included ? "Included" : "N/A"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-[var(--muted)] mt-3">
            Switch to the &ldquo;Generate Terms&rdquo; tab to create a customized Terms of Service for your selected business type.
          </p>
        </div>
      )}

      {activeTab === "generator" && <>
      {/* Disclaimer Banner */}
      <div className="border border-amber-300 bg-amber-50 rounded-lg p-4 mb-8 text-sm text-amber-900">
        <strong>Disclaimer:</strong> This tool generates a template Terms of Service
        based on your inputs. It is not legal advice and should not be treated as such.
        We strongly recommend having a qualified attorney review any legal documents
        before publishing them on your website.
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Business Details</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="Website URL (e.g. https://example.com)"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="email"
                placeholder="Contact Email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Service Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Type of Service</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  {Object.entries(serviceTypeLabels).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Governing Law Jurisdiction</label>
                <input
                  type="text"
                  placeholder="e.g. State of Delaware, United States"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Download .txt
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div>
          <div className="border border-[var(--border)] rounded-lg p-8 bg-white sticky top-8 max-h-[80vh] overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm font-sans leading-relaxed text-[var(--foreground)]">
              {buildTerms()}
            </pre>
          </div>
        </div>
      </div>

      </>}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Understanding Terms of Service Agreements
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A Terms of Service (ToS) agreement is a legal contract between a service
          provider and its users. It establishes the rules and guidelines that users
          must agree to in order to use your website, application, or service. While
          not always legally required, having a Terms of Service is considered best
          practice for any online business and provides important protections for
          both you and your users.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Your Website Needs Terms of Service</h3>
        <p className="text-[var(--muted)] mb-4">
          Terms of Service serve several critical purposes for your business. They
          limit your liability by clearly defining what your service does and does
          not guarantee. They establish acceptable use policies that help prevent
          abuse and protect other users. They clarify intellectual property
          ownership, which is especially important for platforms that host
          user-generated content. And they specify the governing law and dispute
          resolution process, which can save significant time and money if legal
          issues arise.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Sections Every ToS Should Include</h3>
        <p className="text-[var(--muted)] mb-4">
          A thorough Terms of Service should include sections covering acceptance
          of terms, description of your service, user account responsibilities,
          acceptable use policies, payment terms (if applicable), intellectual
          property rights, limitation of liability, disclaimer of warranties,
          termination conditions, and governing law. The specific language and
          emphasis may vary depending on whether you operate a SaaS platform,
          e-commerce store, content site, or marketplace.
        </p>
        <h3 className="text-lg font-semibold mb-2">Template vs. Custom Terms of Service</h3>
        <p className="text-[var(--muted)] mb-4">
          This generator provides a solid starting template based on your business
          type and details. However, every business has unique needs and risks. A
          template cannot account for all industry-specific regulations, special
          business arrangements, or complex legal requirements. We strongly recommend
          using this template as a starting point and having it reviewed by a
          qualified attorney who can tailor it to your specific business needs and
          ensure full compliance with applicable laws.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Write in Plain English", text: "Courts increasingly favor clear, readable terms. Dense legalese can actually work against you if a judge finds the language was designed to confuse users." },
            { title: "Include a Limitation of Liability", text: "Cap your maximum liability to the amount the user paid you in the last 12 months. Without this clause, you could face unlimited damages in a lawsuit." },
            { title: "Add a Dispute Resolution Clause", text: "Specify whether disputes go through arbitration, mediation, or litigation, and in which jurisdiction. This prevents being sued in unfavorable courts." },
            { title: "Cover User-Generated Content", text: "If users can post, upload, or submit content, state clearly who owns it, what license you have to use it, and your right to remove it." },
            { title: "Require Agreement, Not Just Access", text: "Use a clickwrap (checkbox + \"I agree\") rather than browsewrap (using the site = agreement). Clickwrap is far more enforceable in court." },
            { title: "Date and Version Your Terms", text: "Always include a \"Last Updated\" date and keep previous versions accessible. This protects you if users claim they agreed to different terms." },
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
            { step: "Enter your business details", desc: "Provide your company name, website URL, and the type of service or product you offer. This personalizes the generated terms." },
            { step: "Select your service type", desc: "Choose between SaaS, E-Commerce, Content/Media, or Marketplace. Each type generates different clauses. Use the Compare Service Types tab to see which clauses apply." },
            { step: "Set your jurisdiction", desc: "Enter the governing law jurisdiction (e.g., State of Delaware). This determines which legal framework applies to your terms." },
            { step: "Review the live preview", desc: "The tool generates a complete, formatted document in real time. Review each section and copy, download, or print when ready." },
            { step: "Publish and get consent", desc: "Add the terms to your website with a \"Last Updated\" date. Implement a clickwrap agreement at signup for maximum enforceability." },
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
              q: "Do I legally need terms of service for my website?",
              a: "While not always legally required, having terms of service is strongly recommended for any website or online business. Terms of service protect you by limiting liability, establishing acceptable use policies, and defining the legal relationship with your users. Without them, you have fewer legal protections if disputes arise with customers or users of your platform."
            },
            {
              q: "What is the difference between terms of service and a privacy policy?",
              a: "Terms of service define the rules and conditions for using your website, covering topics like acceptable use, intellectual property, liability limitations, and account termination. A privacy policy specifically addresses how you collect, use, and protect user data. Most websites need both documents. Privacy policies are legally required in many jurisdictions, while terms of service are a best practice for legal protection."
            },
            {
              q: "Can I copy terms of service from another website?",
              a: "No, you should not copy terms of service from another website. Terms of service are copyrighted legal documents, and copying them could expose you to intellectual property claims. More importantly, another company's terms may not accurately reflect your business model, services, or legal needs. Always create terms tailored to your specific business using a generator or attorney."
            },
            {
              q: "How do I make my terms of service enforceable?",
              a: "To make your terms of service enforceable, require users to actively agree to them through a clickwrap agreement (such as checking a box before signing up). Display the terms prominently and keep a record of user consent. Avoid burying important clauses in fine print, use clear and plain language, and ensure the terms are reasonable and not unconscionable under applicable law."
            },
            {
              q: "How often should I update my terms of service?",
              a: "Review and update your terms of service at least once a year, or whenever you make significant changes to your business model, services, pricing, or data practices. You should also update them when new laws or regulations take effect that affect your industry. Always notify users of material changes and update the effective date at the top of the document."
            },
            {
              q: "What is a limitation of liability clause?",
              a: "A limitation of liability clause caps the amount of damages a user can recover from your business in a legal dispute. It typically excludes indirect, incidental, and consequential damages and limits total liability to the amount the user has paid you over a specific period. This clause is one of the most important protections in your terms of service, shielding your business from disproportionate legal exposure."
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

      <AffiliateLink
        href="https://www.legalzoom.com"
        label="Get professional legal documents from LegalZoom"
        description="LegalZoom provides attorney-reviewed legal documents and business formation services at affordable prices."
      />
    </div>
  );
}
