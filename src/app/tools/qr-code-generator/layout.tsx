import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free QR Code Generator - Create QR Codes for Business",
  description:
    "Generate free QR codes for URLs, text, email, phone, WiFi, and vCards. Customize colors and size. Download PNG instantly. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "QR Code Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/qr-code-generator",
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
            { "@type": "Question", "name": "Are QR codes free to create and use commercially?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, standard QR codes are an open technology and completely free to generate and use for any purpose, including commercial use. There are no licensing fees or royalties involved. This generator creates standard QR codes that work with every smartphone camera and QR scanning app worldwide." } },
            { "@type": "Question", "name": "What is the best size for a printed QR code?", "acceptedAnswer": { "@type": "Answer", "text": "The minimum recommended print size for a QR code is about 1 inch by 1 inch (2.5 cm x 2.5 cm) for close-range scanning like business cards. For posters or signage meant to be scanned from a distance, increase the size proportionally. A good rule of thumb is that the QR code should be at least one-tenth the scanning distance." } },
            { "@type": "Question", "name": "Can I customize the colors of my QR code?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can change both the foreground and background colors of your QR code using this generator. However, always maintain high contrast between the two colors for reliable scanning. Dark foreground on a light background works best." } },
            { "@type": "Question", "name": "Do QR codes expire or stop working?", "acceptedAnswer": { "@type": "Answer", "text": "Static QR codes like the ones created by this generator never expire. They encode data directly into the code pattern, so they will work indefinitely as long as the linked content (such as a URL) remains active." } },
            { "@type": "Question", "name": "What type of QR code should I use for my business?", "acceptedAnswer": { "@type": "Answer", "text": "The best QR code type depends on your use case. URL codes are ideal for linking to websites, menus, or landing pages. WiFi codes are perfect for retail stores, restaurants, and offices. vCard codes work great on business cards for instant contact sharing." } },
            { "@type": "Question", "name": "How do I track how many times my QR code is scanned?", "acceptedAnswer": { "@type": "Answer", "text": "Static QR codes do not have built-in tracking. To track scans, link your QR code to a URL that includes UTM parameters and monitor the traffic in Google Analytics. Alternatively, use a URL shortener like Bitly that provides click analytics." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="qr-code-generator" />
      </div>
    </>
  );
}
