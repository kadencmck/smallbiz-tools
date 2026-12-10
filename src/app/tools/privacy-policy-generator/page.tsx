"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const DATA_OPTIONS = [
  { id: "name", label: "Name" },
  { id: "email", label: "Email Address" },
  { id: "phone", label: "Phone Number" },
  { id: "address", label: "Mailing Address" },
  { id: "payment", label: "Payment Information" },
  { id: "cookies", label: "Cookies" },
  { id: "analytics", label: "Analytics / Usage Data" },
  { id: "location", label: "Location Data" },
  { id: "ip", label: "IP Address" },
  { id: "device", label: "Device Information" },
];

const THIRD_PARTY_OPTIONS = [
  { id: "google-analytics", label: "Google Analytics" },
  { id: "stripe", label: "Stripe" },
  { id: "paypal", label: "PayPal" },
  { id: "mailchimp", label: "Mailchimp" },
  { id: "facebook", label: "Facebook Pixel" },
  { id: "google-ads", label: "Google Ads" },
  { id: "aws", label: "Amazon Web Services" },
  { id: "cloudflare", label: "Cloudflare" },
  { id: "intercom", label: "Intercom" },
  { id: "hubspot", label: "HubSpot" },
];

export default function PrivacyPolicyGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [dataCollected, setDataCollected] = useState<string[]>([]);
  const [thirdParties, setThirdParties] = useState<string[]>([]);
  const [jurisdiction, setJurisdiction] = useState("United States");
  const [copied, setCopied] = useState(false);
  const [effectiveDate, setEffectiveDate] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    setEffectiveDate(new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }));
  }, []);

  function toggleItem(id: string, list: string[], setList: (v: string[]) => void) {
    setList(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  }

  function buildPolicy(): string {
    const company = companyName || "[Company Name]";
    const url = websiteUrl || "[Website URL]";
    const email = contactEmail || "[Contact Email]";
    const dataLabels = dataCollected.map(
      (id) => DATA_OPTIONS.find((o) => o.id === id)?.label || id
    );
    const tpLabels = thirdParties.map(
      (id) => THIRD_PARTY_OPTIONS.find((o) => o.id === id)?.label || id
    );

    let p = `PRIVACY POLICY\n${"=".repeat(14)}\n\n`;
    p += `Effective Date: ${effectiveDate || "[Date]"}\n\n`;
    p += `This Privacy Policy describes how ${company} ("we," "us," or "our") collects, uses, and shares information when you visit ${url} (the "Website").\n\n`;

    p += `1. INFORMATION WE COLLECT\n`;
    p += `------------------------\n`;
    if (dataLabels.length > 0) {
      p += `We may collect the following types of information:\n`;
      dataLabels.forEach((label) => {
        p += `  - ${label}\n`;
      });
    } else {
      p += `We may collect personal and non-personal information as described in this policy.\n`;
    }
    p += `\n`;

    p += `2. HOW WE USE YOUR INFORMATION\n`;
    p += `------------------------------\n`;
    p += `We use the information we collect to:\n`;
    p += `  - Provide, maintain, and improve our services\n`;
    p += `  - Communicate with you about our services\n`;
    p += `  - Process transactions and send related information\n`;
    p += `  - Send promotional communications (with your consent)\n`;
    p += `  - Monitor and analyze usage trends\n`;
    p += `  - Detect, investigate, and prevent fraudulent or unauthorized activity\n\n`;

    if (dataCollected.includes("cookies")) {
      p += `3. COOKIES AND TRACKING TECHNOLOGIES\n`;
      p += `------------------------------------\n`;
      p += `We use cookies and similar tracking technologies to track activity on our Website and hold certain information. Cookies are files with a small amount of data that are sent to your browser from a website and stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Website.\n\n`;
    }

    if (tpLabels.length > 0) {
      p += `${dataCollected.includes("cookies") ? "4" : "3"}. THIRD-PARTY SERVICES\n`;
      p += `----------------------\n`;
      p += `We may use the following third-party services that may collect information about you:\n`;
      tpLabels.forEach((label) => {
        p += `  - ${label}\n`;
      });
      p += `\nThese third-party services have their own privacy policies. We encourage you to review their policies to understand how they handle your information.\n\n`;
    }

    const nextNum = (dataCollected.includes("cookies") ? 4 : 3) + (tpLabels.length > 0 ? 1 : 0);

    p += `${nextNum}. DATA SHARING AND DISCLOSURE\n`;
    p += `-------------------------------\n`;
    p += `We do not sell your personal information. We may share your information in the following circumstances:\n`;
    p += `  - With service providers who assist in operating our Website\n`;
    p += `  - To comply with legal obligations\n`;
    p += `  - To protect and defend our rights and property\n`;
    p += `  - With your consent or at your direction\n\n`;

    p += `${nextNum + 1}. DATA SECURITY\n`;
    p += `---------------\n`;
    p += `We implement reasonable security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.\n\n`;

    p += `${nextNum + 2}. YOUR RIGHTS\n`;
    p += `-------------\n`;
    if (jurisdiction.toLowerCase().includes("europe") || jurisdiction.toLowerCase().includes("eu") || jurisdiction.toLowerCase().includes("uk") || jurisdiction.toLowerCase().includes("united kingdom")) {
      p += `Under the General Data Protection Regulation (GDPR), you have the right to access, rectify, port, and erase your data, as well as the right to restrict and object to certain processing of your data. To exercise these rights, please contact us at ${email}.\n\n`;
    } else if (jurisdiction.toLowerCase().includes("california")) {
      p += `If you are a California resident, you have specific rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to request deletion, and the right to opt out of the sale of your personal information. To exercise these rights, please contact us at ${email}.\n\n`;
    } else {
      p += `Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, or delete your data. To exercise any of these rights, please contact us at ${email}.\n\n`;
    }

    p += `${nextNum + 3}. CHILDREN'S PRIVACY\n`;
    p += `--------------------\n`;
    p += `Our Website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete that information.\n\n`;

    p += `${nextNum + 4}. CHANGES TO THIS POLICY\n`;
    p += `------------------------\n`;
    p += `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date. We encourage you to review this Privacy Policy periodically.\n\n`;

    p += `${nextNum + 5}. CONTACT US\n`;
    p += `------------\n`;
    p += `If you have any questions about this Privacy Policy, please contact us at:\n\n`;
    p += `${company}\n`;
    p += `Email: ${email}\n`;
    p += `Website: ${url}\n`;
    p += `Jurisdiction: ${jurisdiction}\n`;

    return p;
  }

  function handleCopy() {
    navigator.clipboard.writeText(buildPolicy()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Free Privacy Policy Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a privacy policy for your website or app. Fill in your details
          below and copy the result.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Website Details</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Company / Website Name"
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
              <div>
                <label className="text-xs text-[var(--muted)]">Country / Jurisdiction</label>
                <input
                  type="text"
                  placeholder="e.g. United States, European Union, California"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Data Collected</legend>
            <div className="grid grid-cols-2 gap-2">
              {DATA_OPTIONS.map((opt) => (
                <label key={opt.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dataCollected.includes(opt.id)}
                    onChange={() => toggleItem(opt.id, dataCollected, setDataCollected)}
                    className="accent-[var(--accent)]"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Third-Party Services</legend>
            <div className="grid grid-cols-2 gap-2">
              {THIRD_PARTY_OPTIONS.map((opt) => (
                <label key={opt.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={thirdParties.includes(opt.id)}
                    onChange={() => toggleItem(opt.id, thirdParties, setThirdParties)}
                    className="accent-[var(--accent)]"
                  />
                  {opt.label}
                </label>
              ))}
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
              {buildPolicy()}
            </pre>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Why Every Website Needs a Privacy Policy
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A privacy policy is a legal document that discloses how your website
          collects, uses, stores, and protects visitor data. In many jurisdictions,
          having a privacy policy is not optional &mdash; it is a legal requirement.
          Laws such as the General Data Protection Regulation (GDPR) in Europe, the
          California Consumer Privacy Act (CCPA), and similar regulations worldwide
          mandate that websites inform users about their data practices.
        </p>
        <h3 className="text-lg font-semibold mb-2">What Should a Privacy Policy Include?</h3>
        <p className="text-[var(--muted)] mb-4">
          A comprehensive privacy policy should explain what personal information
          you collect (such as names, email addresses, payment details, and cookies),
          how you use that information, whether you share it with third parties, and
          how users can control their data. It should also describe the security
          measures you have in place to protect user data and provide contact
          information for privacy-related inquiries.
        </p>
        <h3 className="text-lg font-semibold mb-2">Privacy Policy Requirements by Region</h3>
        <p className="text-[var(--muted)] mb-4">
          Different regions have different requirements. The GDPR requires explicit
          consent for data collection, the right to be forgotten, and data
          portability. The CCPA gives California residents the right to know what
          data is collected and to opt out of its sale. Even if your business is
          small, if you serve users in these regions, you must comply. Third-party
          services like Google Analytics, Stripe, and advertising platforms also
          require that you disclose their use in your privacy policy.
        </p>
        <h3 className="text-lg font-semibold mb-2">Important Disclaimer</h3>
        <p className="text-[var(--muted)] mb-4">
          This generator creates a template privacy policy based on your inputs. It
          is intended as a starting point and should not be considered legal advice.
          We recommend consulting with a qualified attorney to ensure your privacy
          policy fully complies with all applicable laws and regulations in your
          jurisdiction.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "List Every Data Type You Collect", text: "Audit your website thoroughly. Contact forms, analytics, payment processors, and even embedded videos can collect user data. Missing a data source can create legal liability." },
            { title: "Disclose All Third-Party Services", text: "If you use Google Analytics, Stripe, Mailchimp, or any external service that processes visitor data, you must name them in your privacy policy. Check all integrations." },
            { title: "Match Your Jurisdiction", text: "Enter your country or region accurately. GDPR (EU), CCPA (California), and other regulations have different requirements, and the generated policy adjusts accordingly." },
            { title: "Update When You Add New Tools", text: "Every time you add a new analytics tool, payment processor, or marketing integration, update your privacy policy to include it. Set a reminder to review quarterly." },
            { title: "Make It Easy to Find", text: "Link your privacy policy in your website footer on every page. Many ad networks, app stores, and payment processors require a visible, easily accessible privacy policy link." },
            { title: "Use Plain Language", text: "While privacy policies are legal documents, writing in clear, jargon-free language builds trust with users and helps ensure they actually understand their rights." },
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
            { step: "Enter your website details", desc: "Fill in your company name, website URL, contact email, and jurisdiction. This information appears throughout the generated policy." },
            { step: "Select data types collected", desc: "Check every type of personal data your website collects, from names and emails to cookies and location data. Be thorough to ensure full compliance." },
            { step: "Choose third-party services", desc: "Select all external services your website uses that may process visitor data, such as Google Analytics, Stripe, or Facebook Pixel." },
            { step: "Review the live preview", desc: "The privacy policy updates in real time on the right side. Read through it to verify accuracy and completeness before copying." },
            { step: "Copy and publish", desc: "Click 'Copy to Clipboard' and paste the policy into your website. Add it as a dedicated page and link to it from your site footer." },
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
        href="https://www.legalzoom.com"
        label="Recommended: LegalZoom Legal Documents"
        description="Need a privacy policy reviewed by a real attorney? LegalZoom offers affordable legal document review to ensure your privacy policy is fully compliant with GDPR, CCPA, and other regulations."
        sponsored
      />

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "Does my website legally need a privacy policy?",
              a: "In most cases, yes. If your website collects any personal data from visitors, including through cookies, analytics, or contact forms, laws like the GDPR, CCPA, and COPPA require you to have a privacy policy. Even if you are not legally required to have one, platforms like Google AdSense, the Apple App Store, and Google Play require a privacy policy to use their services."
            },
            {
              q: "What is GDPR and does it apply to my website?",
              a: "The General Data Protection Regulation (GDPR) is a European Union privacy law that applies to any website that collects data from EU residents, regardless of where your business is located. If you have visitors from Europe, you should comply with GDPR by disclosing what data you collect, obtaining consent, and providing users with rights to access, correct, and delete their data."
            },
            {
              q: "What is the difference between a privacy policy and terms of service?",
              a: "A privacy policy explains how you collect, use, store, and protect user data. A terms of service (ToS) defines the rules and conditions for using your website or app, including acceptable use, liability limitations, and intellectual property rights. Most websites need both documents, as they serve different legal purposes and are often required by different regulations."
            },
            {
              q: "How often should I update my privacy policy?",
              a: "You should update your privacy policy whenever you change how you collect, use, or share user data, add new third-party services or analytics tools, or when new privacy laws take effect. At minimum, review your privacy policy once a year. Always update the effective date and notify users of significant changes through email or a website banner."
            },
            {
              q: "Do I need a privacy policy if I only use Google Analytics?",
              a: "Yes. Google Analytics collects visitor data including IP addresses, browser information, and browsing behavior through cookies. Google's terms of service require you to disclose the use of Google Analytics in your privacy policy. You must inform visitors that cookies are used and explain what data is collected and how it is processed."
            },
            {
              q: "Is this privacy policy generator free to use?",
              a: "Yes, this privacy policy generator is completely free with no signup required. It creates a customized privacy policy template based on your inputs including your business details, data collection practices, and third-party services. While it provides a strong starting point, we recommend having a qualified attorney review the final document to ensure full legal compliance."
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
