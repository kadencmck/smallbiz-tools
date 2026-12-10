import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Employee Schedule Maker - Build Weekly Work Schedules",
  description:
    "Build weekly work schedules for your team. Assign shifts, track hours, and print. Free employee scheduling tool, no signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Employee Schedule Maker",
          "url": "https://smallbiz-tools.vercel.app/tools/logo-text-generator",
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
            { "@type": "Question", "name": "How far in advance should I create employee schedules?", "acceptedAnswer": { "@type": "Answer", "text": "Most businesses should publish schedules at least two weeks in advance. This gives employees time to plan their personal lives and request swaps if needed. Some states have predictive scheduling laws that require 7-14 days advance notice, so check your local regulations." } },
            { "@type": "Question", "name": "How many hours can an employee work per week?", "acceptedAnswer": { "@type": "Answer", "text": "Under federal law (FLSA), there is no limit on hours for employees aged 16 and older. However, any hours over 40 in a workweek must be paid at 1.5x the regular rate for non-exempt employees. Some states have additional daily overtime rules. Scheduling 40 hours or fewer per week is standard for full-time staff." } },
            { "@type": "Question", "name": "What is the best shift schedule for a small business?", "acceptedAnswer": { "@type": "Answer", "text": "The best schedule depends on your hours of operation and staffing needs. A fixed schedule with consistent shifts works well for retail and restaurants with predictable demand. Rotating schedules help distribute less-desirable shifts fairly. For businesses open extended hours, split shifts or staggered start times can optimize coverage." } },
            { "@type": "Question", "name": "Do I need to give employees a minimum number of hours off between shifts?", "acceptedAnswer": { "@type": "Answer", "text": "Federal law does not mandate rest time between shifts, but many states and cities do. For example, some jurisdictions require 8-11 hours between closing and opening shifts (sometimes called clopening laws). Best practice is to allow at least 8 hours between shifts to avoid burnout." } },
            { "@type": "Question", "name": "Can I print and post the schedule at my workplace?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. This tool is designed for printing. Generate your weekly schedule, then use the print button to get a clean, formatted version you can post in a break room or share digitally with your team." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="employee-schedule-maker" />
      </div>
    </>
  );
}
