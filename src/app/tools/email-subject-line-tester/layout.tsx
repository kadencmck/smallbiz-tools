import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Email Subject Line Tester - Score & Optimize Subject Lines",
  description:
    "Test and optimize your email subject lines for higher open rates. Get instant scoring on length, word choice, and engagement factors. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Email Subject Line Tester",
          "url": "https://smallbiz-tools.vercel.app/tools/email-subject-line-tester",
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
            { "@type": "Question", "name": "What is a good email subject line score?", "acceptedAnswer": { "@type": "Answer", "text": "A score of 70 or above is considered good, while 85+ is excellent. The score is based on multiple factors including character length, power words, personalization, urgency, and spam risk. Focus on improving the lowest-scoring categories first to see the biggest gains in your overall score and open rates." } },
            { "@type": "Question", "name": "How long should an email subject line be?", "acceptedAnswer": { "@type": "Answer", "text": "The ideal email subject line is between 30 and 50 characters, or roughly 5 to 9 words. This length ensures your subject line displays fully on both desktop and mobile email clients. With over 60% of emails opened on mobile devices, keeping subject lines concise is critical to avoid truncation and lost engagement." } },
            { "@type": "Question", "name": "What are power words in email subject lines?", "acceptedAnswer": { "@type": "Answer", "text": "Power words are emotionally compelling words that trigger curiosity, urgency, or excitement in readers. Examples include \"free,\" \"exclusive,\" \"proven,\" \"discover,\" and \"secret.\" Using one or two power words in your subject line can significantly increase open rates by making your email stand out in a crowded inbox." } },
            { "@type": "Question", "name": "How do I avoid spam filters with my subject line?", "acceptedAnswer": { "@type": "Answer", "text": "Avoid common spam trigger phrases like \"buy now,\" \"act now,\" \"100% free,\" and \"click here.\" Also steer clear of excessive capitalization and multiple exclamation marks. Our tester checks your subject line against a database of known spam triggers and flags any that could hurt your deliverability or land your email in junk folders." } },
            { "@type": "Question", "name": "Does personalization really improve email open rates?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, personalized email subject lines can boost open rates by up to 26% according to multiple industry studies. Using merge tags like {FirstName} to include the recipient's name makes the email feel more relevant and personal." } },
            { "@type": "Question", "name": "Should I use emojis in email subject lines?", "acceptedAnswer": { "@type": "Answer", "text": "Emojis can increase open rates by up to 56% in certain industries, but they should be used sparingly. One or two relevant emojis can help your email stand out in the inbox, but overuse can appear unprofessional or trigger spam filters." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="email-subject-line-tester" />
      </div>
    </>
  );
}
