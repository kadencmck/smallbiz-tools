import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy - SmallBiz Tools",
  description:
    "Privacy policy for SmallBiz Tools. Learn how we collect, use, and protect your information when you use our free online business tools.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-[var(--muted)] mb-8">Last updated: December 9, 2026</p>

      <div className="space-y-8 text-[var(--foreground)] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
          <p>
            SmallBiz Tools (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
            operates the website at toolsforbiz.com (the
            &quot;Site&quot;). This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you visit our Site and
            use our free online tools.
          </p>
          <p className="mt-3">
            By using the Site, you agree to the collection and use of
            information in accordance with this policy. If you do not agree with
            this policy, please do not use our Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            2. Information We Collect
          </h2>

          <h3 className="text-lg font-medium mt-4 mb-2">
            2.1 Automatically Collected Information
          </h3>
          <p>
            When you visit our Site, certain information is collected
            automatically through cookies and similar tracking technologies:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Usage data:
              </strong>{" "}
              Pages visited, time spent on pages, referring URLs, browser type,
              device type, and operating system
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                IP address:
              </strong>{" "}
              Your IP address may be collected by our analytics and advertising
              partners
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Cookies:
              </strong>{" "}
              Small data files stored on your device to improve your experience
              and enable advertising
            </li>
          </ul>

          <h3 className="text-lg font-medium mt-4 mb-2">
            2.2 Information You Provide
          </h3>
          <p>
            If you subscribe to our email list, we collect your email address.
            If you contact us, we may collect your name, email address, and
            message content.
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            2.3 Tool Data
          </h3>
          <p>
            All data you enter into our tools (invoices, calculations, generated
            documents, etc.) is processed entirely in your browser. We do not
            transmit, store, or have access to the data you input into our
            tools.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            3. How We Use Your Information
          </h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>Operate and maintain the Site</li>
            <li>Analyze usage patterns to improve our tools and content</li>
            <li>Display relevant advertisements through Google AdSense</li>
            <li>
              Send occasional emails if you have opted into our email list
            </li>
            <li>Respond to your inquiries and support requests</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            4. Third-Party Services
          </h2>
          <p>
            We use the following third-party services that may collect
            information about you:
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            4.1 Google Analytics
          </h3>
          <p>
            We use Google Analytics to understand how visitors interact with our
            Site. Google Analytics collects information such as how often users
            visit the Site, what pages they visit, and what other sites they
            used prior to coming to our Site. We use this information solely to
            improve our Site. Google Analytics collects only the IP address
            assigned to you on the date you visit the Site. Google&apos;s
            ability to use and share information collected by Google Analytics is
            governed by the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              Google Privacy Policy
            </a>
            .
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            4.2 Google AdSense
          </h3>
          <p>
            We use Google AdSense to display advertisements on our Site. Google
            AdSense uses cookies and web beacons to serve ads based on your
            prior visits to our Site and other websites. Google&apos;s use of
            advertising cookies enables it and its partners to serve ads based
            on your visit to our Site and/or other sites on the Internet. You
            may opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              Google Ads Settings
            </a>
            .
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            4.3 Hosting and Infrastructure
          </h3>
          <p>
            Our Site is hosted on Vercel. Vercel may collect server logs
            including your IP address, browser type, and access times. See the{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              Vercel Privacy Policy
            </a>{" "}
            for more information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">5. Cookies</h2>
          <p>
            Cookies are small text files placed on your device by websites you
            visit. We use the following types of cookies:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Essential cookies:
              </strong>{" "}
              Required for the Site to function properly
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Analytics cookies:
              </strong>{" "}
              Used by Google Analytics to track visitor behavior
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Advertising cookies:
              </strong>{" "}
              Used by Google AdSense to display relevant advertisements
            </li>
          </ul>
          <p className="mt-3">
            You can control cookies through your browser settings. Disabling
            cookies may limit your ability to use certain features of the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">6. Your Rights</h2>
          <p>
            Depending on your location, you may have the following rights
            regarding your personal data:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Right to access:
              </strong>{" "}
              Request a copy of the personal data we hold about you
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to deletion:
              </strong>{" "}
              Request that we delete your personal data
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to opt out:
              </strong>{" "}
              Opt out of personalized advertising and email communications
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to correction:
              </strong>{" "}
              Request correction of inaccurate personal data
            </li>
          </ul>
          <p className="mt-3">
            To exercise any of these rights, please contact us at{" "}
            <a
              href="mailto:hello@toolsforbiz.com"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@toolsforbiz.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            7. California Privacy Rights (CCPA)
          </h2>
          <p>
            If you are a California resident, the California Consumer Privacy Act
            (CCPA) provides you with additional rights regarding your personal
            information:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Right to know:
              </strong>{" "}
              You may request that we disclose what personal information we have
              collected about you, the sources of that information, the business
              purpose for collecting it, and the categories of third parties with
              whom we share it.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to delete:
              </strong>{" "}
              You may request that we delete the personal information we have
              collected about you, subject to certain exceptions.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to opt out of sale:
              </strong>{" "}
              We do not sell your personal information in the traditional sense.
              However, the use of advertising cookies by Google AdSense may
              constitute a &quot;sale&quot; under the CCPA. You can opt out of
              personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
              >
                Google Ads Settings
              </a>{" "}
              or by declining cookies when prompted on our Site.
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Right to non-discrimination:
              </strong>{" "}
              We will not discriminate against you for exercising any of your
              CCPA rights.
            </li>
          </ul>
          <p className="mt-3">
            To exercise your CCPA rights, contact us at{" "}
            <a
              href="mailto:hello@toolsforbiz.com"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@toolsforbiz.com
            </a>{" "}
            with the subject line &quot;CCPA Request.&quot;
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            8. European Privacy Rights (GDPR)
          </h2>
          <p>
            If you are located in the European Economic Area (EEA), the United
            Kingdom, or Switzerland, the General Data Protection Regulation
            (GDPR) provides you with additional rights regarding your personal
            data.
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            8.1 Legal Basis for Processing
          </h3>
          <p>We process your personal data under the following legal bases:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Legitimate interest:
              </strong>{" "}
              For analytics and improving our Site and services
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Consent:
              </strong>{" "}
              For advertising cookies and personalized ads, which you may accept
              or decline when prompted
            </li>
          </ul>

          <h3 className="text-lg font-medium mt-4 mb-2">
            8.2 Your Rights Under GDPR
          </h3>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">Access:</strong>{" "}
              Request a copy of the personal data we hold about you
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Rectification:
              </strong>{" "}
              Request correction of inaccurate or incomplete personal data
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Erasure:</strong>{" "}
              Request deletion of your personal data
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Restriction:
              </strong>{" "}
              Request that we restrict the processing of your personal data
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Portability:
              </strong>{" "}
              Request a copy of your data in a structured, machine-readable
              format
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Objection:</strong>{" "}
              Object to the processing of your personal data based on legitimate
              interest
            </li>
          </ul>

          <h3 className="text-lg font-medium mt-4 mb-2">
            8.3 Withdrawal of Consent
          </h3>
          <p>
            Where we rely on your consent to process personal data, you have the
            right to withdraw that consent at any time. You can withdraw consent
            for advertising cookies by declining cookies when prompted or by
            clearing your browser cookies and declining on your next visit.
            Withdrawal of consent does not affect the lawfulness of processing
            carried out before the withdrawal.
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            8.4 Right to Lodge a Complaint
          </h3>
          <p>
            You have the right to lodge a complaint with a supervisory authority
            in the EU/EEA member state of your habitual residence, place of work,
            or place of the alleged infringement if you believe that our
            processing of your personal data violates the GDPR.
          </p>

          <h3 className="text-lg font-medium mt-4 mb-2">
            8.5 International Data Transfers
          </h3>
          <p>
            Please note that your data may be transferred to and processed in the
            United States, where our servers and service providers are located.
            The United States may not provide the same level of data protection
            as your home country. By using our Site, you acknowledge this
            transfer.
          </p>

          <p className="mt-3">
            To exercise any of your GDPR rights, please contact us at{" "}
            <a
              href="mailto:hello@toolsforbiz.com"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@toolsforbiz.com
            </a>{" "}
            with the subject line &quot;GDPR Request.&quot;
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            9. Data Security
          </h2>
          <p>
            We take reasonable measures to protect the information collected
            through our Site. However, no method of transmission over the
            Internet or method of electronic storage is 100% secure. While we
            strive to protect your personal information, we cannot guarantee its
            absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            10. Children&apos;s Privacy
          </h2>
          <p>
            Our Site is not directed to children under the age of 13. We do not
            knowingly collect personal information from children under 13. If
            you are a parent or guardian and believe your child has provided us
            with personal information, please contact us and we will delete such
            information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            11. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page
            and updating the &quot;Last updated&quot; date. Your continued use
            of the Site after any changes constitutes your acceptance of the
            updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">12. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              Email:{" "}
              <a
                href="mailto:hello@toolsforbiz.com"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
              >
                hello@toolsforbiz.com
              </a>
            </li>
            <li>
              Contact page:{" "}
              <Link
                href="/contact"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
              >
                toolsforbiz.com/contact
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
