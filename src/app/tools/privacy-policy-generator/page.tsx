"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
