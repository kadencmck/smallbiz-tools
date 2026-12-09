import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Domain Name Checker - Find the Perfect Domain for Your Business",
  description:
    "Generate domain name suggestions for your business. Check availability on popular registrars, get alternative name ideas, and find the perfect .com, .io, or .co domain.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Domain Name Checker",
          "url": "https://smallbiz-tools.vercel.app/tools/domain-name-checker",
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
            { "@type": "Question", "name": "Should I always choose a .com domain for my business?", "acceptedAnswer": { "@type": "Answer", "text": "While .com is still the most trusted and widely recognized domain extension, it is not always necessary. Extensions like .co, .io, and .net are legitimate alternatives. However, if the .com is available and within your budget, it is generally the safest choice." } },
            { "@type": "Question", "name": "How much does it cost to register a domain name?", "acceptedAnswer": { "@type": "Answer", "text": "Standard domain registration typically costs between $8 and $15 per year for common extensions like .com, .net, and .org. Newer extensions like .io or .app may cost $25 to $50 per year. Always check renewal prices too." } },
            { "@type": "Question", "name": "What should I do if the domain name I want is already taken?", "acceptedAnswer": { "@type": "Answer", "text": "Try adding a prefix like 'get,' 'try,' or 'use' before your name, or a suffix like 'hq,' 'app,' or 'hub' after it. You can also try alternative TLDs or check if the owner is willing to sell through a WHOIS lookup." } },
            { "@type": "Question", "name": "How long should my domain name be?", "acceptedAnswer": { "@type": "Answer", "text": "Aim for under 15 characters, excluding the extension. Short names are easier to remember, faster to type, and less prone to typos. The most valuable domains are typically 4 to 8 characters long." } },
            { "@type": "Question", "name": "Should I use hyphens or numbers in my domain name?", "acceptedAnswer": { "@type": "Answer", "text": "Avoid hyphens and numbers whenever possible. They make your domain harder to communicate verbally, look less professional, and are frequently associated with spam sites." } },
            { "@type": "Question", "name": "Do I need to buy multiple domain extensions for my business?", "acceptedAnswer": { "@type": "Answer", "text": "It is a good practice to register your brand name with at least the .com and one or two alternative extensions to protect your brand. At minimum, secure the .com version even if you use a different extension as your primary domain." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="domain-name-checker" />
      </div>
    </>
  );
}
