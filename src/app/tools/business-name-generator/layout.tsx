import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Business Name Generator - Get Creative Name Ideas",
  description:
    "Generate unique business name ideas instantly. Enter keywords and industry to get creative, brandable name suggestions. Free tool with no signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Business Name Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/business-name-generator",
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
            { "@type": "Question", "name": "How do I choose a good business name?", "acceptedAnswer": { "@type": "Answer", "text": "A good business name should be memorable, easy to spell and pronounce, and relevant to your industry or brand identity. Keep it short (ideally two to three words) so it is easy for customers to remember and search for online. Test the name with friends and potential customers, and make sure it does not have unintended meanings or negative connotations in other languages if you plan to operate internationally." } },
            { "@type": "Question", "name": "Should my business name match my domain name?", "acceptedAnswer": { "@type": "Answer", "text": "Ideally, yes. Having a matching domain name makes it easy for customers to find your website and builds brand consistency. If the exact .com domain is not available, consider alternatives like .co, .io, or adding a word like 'get' or 'try' before your name. Check domain availability early in the naming process so you do not fall in love with a name only to discover the domain is taken or prohibitively expensive." } },
            { "@type": "Question", "name": "Do I need to trademark my business name?", "acceptedAnswer": { "@type": "Answer", "text": "While not legally required, trademarking your business name provides important legal protection against others using a similar name in your industry. Before choosing a name, search the USPTO trademark database to make sure it is not already registered. You can file a federal trademark application yourself or hire a trademark attorney. State-level business name registration (DBA or LLC filing) provides some local protection but is not as comprehensive as a federal trademark." } },
            { "@type": "Question", "name": "What makes a business name brandable?", "acceptedAnswer": { "@type": "Answer", "text": "Brandable names are unique, evoke an emotion or image, and stand out from competitors. They often use creative word combinations, invented words, or unexpected associations rather than generic descriptive terms. Think of names like Spotify, Shopify, or Stripe, which are distinctive and easy to remember. A brandable name gives you more flexibility as your business grows and potentially expands into new products or markets." } },
            { "@type": "Question", "name": "Can I change my business name later?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, but changing your business name can be costly and disruptive. You will need to update legal registrations, business licenses, bank accounts, marketing materials, signage, website, and social media profiles. You may also lose brand recognition and SEO authority you have built over time. It is worth investing extra time upfront to choose a name you can grow with rather than planning to rebrand later." } },
            { "@type": "Question", "name": "Should I use my own name for my business?", "acceptedAnswer": { "@type": "Answer", "text": "Using your personal name works well for personal brands, consulting firms, law practices, and freelance businesses where your reputation is the primary selling point. However, it can limit your options if you eventually want to sell the business or bring on partners. A distinct business name is generally better for companies that aim to grow beyond a single person, as it creates a separate brand identity with its own equity and recognition." } },
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="business-name-generator" />
      </div>
    </>
  );
}
