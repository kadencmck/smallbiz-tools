import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Meeting Cost Calculator - See the True Cost of Meetings",
  description:
    "Calculate the real cost of meetings based on attendees, salaries, and duration. Identify expensive meetings and boost team productivity. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Meeting Cost Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/meeting-cost-calculator",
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
            { "@type": "Question", "name": "How do you calculate the cost of a meeting?", "acceptedAnswer": { "@type": "Answer", "text": "To calculate meeting cost, multiply the number of attendees by their average hourly salary and by the meeting duration in hours. For example, a 1-hour meeting with 8 people earning an average of $50/hour costs $400. This calculation reveals the true cost of pulling people away from productive work and helps teams make better decisions about when meetings are necessary." } },
            { "@type": "Question", "name": "How much time does the average employee spend in meetings?", "acceptedAnswer": { "@type": "Answer", "text": "Research shows that the average employee spends about 31 hours per month in meetings, which is roughly 35-40% of their work week. Managers and executives often spend even more, with some reporting 50% or more of their time in meetings. This enormous time investment makes it critical to ensure that every meeting has a clear purpose and delivers value that exceeds its cost." } },
            { "@type": "Question", "name": "What is the average cost of a one-hour meeting?", "acceptedAnswer": { "@type": "Answer", "text": "The cost depends entirely on who attends, but for a typical team of 6 people with an average salary of $50/hour, a one-hour meeting costs $300. For a meeting of senior executives earning $100/hour or more, the same meeting could cost $600 or more. When you factor in recurring weekly meetings, a single standing meeting can cost a company $15,000 to $30,000 or more per year." } },
            { "@type": "Question", "name": "How can I reduce meeting costs without hurting collaboration?", "acceptedAnswer": { "@type": "Answer", "text": "Start by auditing all recurring meetings and canceling those without a clear ongoing purpose. Reduce attendee lists to only essential participants and make recordings or notes available for others. Set strict time limits and always use an agenda. Replace information-sharing meetings with asynchronous alternatives like shared documents, Loom videos, or Slack updates. Reserve synchronous meetings for decisions that require real-time discussion." } },
            { "@type": "Question", "name": "How much does a late meeting start actually cost?", "acceptedAnswer": { "@type": "Answer", "text": "A late start multiplies across all attendees. If 10 people wait 5 minutes for a meeting to begin, that is 50 minutes of lost productivity. At an average hourly rate of $50, that 5-minute delay costs over $40. Across an organization with hundreds of meetings per week, chronic late starts can cost tens of thousands of dollars annually in wasted time." } },
            { "@type": "Question", "name": "Should I include meeting prep time in the cost calculation?", "acceptedAnswer": { "@type": "Answer", "text": "For a more accurate picture, yes. Many meetings require preparation time for creating presentations, reviewing documents, or gathering data. If each of 6 attendees spends 15 minutes preparing, that adds 1.5 person-hours to the meeting cost. Including prep time often doubles or triples the true cost of a meeting and can help justify investing in better agendas and pre-reads to reduce unnecessary preparation." } },
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="meeting-cost-calculator" />
      </div>
    </>
  );
}
