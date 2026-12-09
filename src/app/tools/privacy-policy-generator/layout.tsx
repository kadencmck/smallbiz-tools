import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Privacy Policy Generator - Create a Privacy Policy Fast",
  description:
    "Generate a customized privacy policy for your website or app. Covers data collection, cookies, and GDPR basics. Free and easy to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Privacy Policy Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/privacy-policy-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Does my website legally need a privacy policy?", "acceptedAnswer": { "@type": "Answer", "text": "In most cases, yes. If your website collects any personal data from visitors, including through cookies, analytics, or contact forms, laws like the GDPR, CCPA, and COPPA require you to have a privacy policy. Even platforms like Google AdSense and app stores require one." } },
            { "@type": "Question", "name": "What is GDPR and does it apply to my website?", "acceptedAnswer": { "@type": "Answer", "text": "The General Data Protection Regulation (GDPR) is a European Union privacy law that applies to any website that collects data from EU residents, regardless of where your business is located. If you have visitors from Europe, you should comply with GDPR." } },
            { "@type": "Question", "name": "What is the difference between a privacy policy and terms of service?", "acceptedAnswer": { "@type": "Answer", "text": "A privacy policy explains how you collect, use, store, and protect user data. A terms of service defines the rules and conditions for using your website or app, including acceptable use, liability limitations, and intellectual property rights. Most websites need both documents." } },
            { "@type": "Question", "name": "How often should I update my privacy policy?", "acceptedAnswer": { "@type": "Answer", "text": "You should update your privacy policy whenever you change how you collect, use, or share user data, add new third-party services, or when new privacy laws take effect. At minimum, review your privacy policy once a year." } },
            { "@type": "Question", "name": "Do I need a privacy policy if I only use Google Analytics?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Google Analytics collects visitor data including IP addresses, browser information, and browsing behavior through cookies. Google's terms of service require you to disclose the use of Google Analytics in your privacy policy." } },
            { "@type": "Question", "name": "Is this privacy policy generator free to use?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, this privacy policy generator is completely free with no signup required. It creates a customized privacy policy template based on your inputs including your business details, data collection practices, and third-party services." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="privacy-policy-generator" />
      </div>
    </>
  );
}
