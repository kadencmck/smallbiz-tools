import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Job Description Generator - Create Professional Job Posts",
  description:
    "Generate professional job descriptions in seconds. Enter role details to get a complete, well-structured job posting. Free for small businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Job Description Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/job-description-generator",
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
            { "@type": "Question", "name": "How do I write a compelling job description?", "acceptedAnswer": { "@type": "Answer", "text": "Start with a clear, accurate job title followed by a brief company overview and role summary. List 5-8 key responsibilities and 4-6 requirements, being specific about must-haves versus nice-to-haves. Include salary range and benefits to increase applicant engagement by up to 75%." } },
            { "@type": "Question", "name": "Should I include salary in a job description?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, including a salary range is strongly recommended. Studies show that job postings with salary information receive significantly more applications and attract higher-quality candidates. Many states and cities now require salary transparency in job postings." } },
            { "@type": "Question", "name": "How long should a job description be?", "acceptedAnswer": { "@type": "Answer", "text": "The ideal job description is between 300 and 700 words. Postings in this range tend to receive the most applications. Too short and candidates lack the information they need to apply confidently. Too long and you risk losing their attention." } },
            { "@type": "Question", "name": "What is the difference between requirements and responsibilities?", "acceptedAnswer": { "@type": "Answer", "text": "Responsibilities describe what the person in the role will do on a day-to-day basis, such as managing projects or analyzing data. Requirements describe the qualifications, skills, and experience a candidate needs to perform those responsibilities." } },
            { "@type": "Question", "name": "How can I make my job posting more inclusive?", "acceptedAnswer": { "@type": "Answer", "text": "Use gender-neutral language and avoid unnecessary jargon or acronyms that may discourage qualified candidates. Focus on skills and competencies rather than specific degree requirements when possible. Include a diversity statement and mention inclusive benefits." } },
            { "@type": "Question", "name": "Can I use this job description generator for free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, this job description generator is completely free to use with no signup or account required. Simply fill in your position details, responsibilities, requirements, and benefits, then copy the formatted output directly to your clipboard." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="job-description-generator" />
      </div>
    </>
  );
}
