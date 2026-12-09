"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function TermsOfServiceGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [serviceType, setServiceType] = useState("saas");
  const [contactEmail, setContactEmail] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [copied, setCopied] = useState(false);
  const [effectiveDate, setEffectiveDate] = useState("");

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

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Free Terms of Service Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a terms of service agreement for your website or application.
          Fill in your details below and copy the result.
        </p>
      </div>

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

          <button
            onClick={handleCopy}
            className="w-full bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            {copied ? "Copied to Clipboard!" : "Copy to Clipboard"}
          </button>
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

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
