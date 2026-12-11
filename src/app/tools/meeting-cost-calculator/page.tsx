"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export default function MeetingCostCalculator() {
  const [attendees, setAttendees] = useState<number>(5);
  const [avgSalary, setAvgSalary] = useState<number>(50);
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState<string>("weekly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const totalCost = (attendees * avgSalary * durationMinutes) / 60;
  const costPerMinute = attendees > 0 && durationMinutes > 0 ? totalCost / durationMinutes : 0;
  const costPerAttendee = attendees > 0 ? totalCost / attendees : 0;

  const frequencyMultiplier: Record<string, number> = {
    daily: 260,
    weekly: 52,
    biweekly: 26,
    monthly: 12,
    quarterly: 4,
  };

  const annualCost = isRecurring ? totalCost * (frequencyMultiplier[frequency] || 52) : 0;
  const annualMeetings = isRecurring ? frequencyMultiplier[frequency] || 52 : 0;
  const annualHours = isRecurring ? (annualMeetings * durationMinutes * attendees) / 60 : 0;

  function handleCopy() {
    let text = "MEETING COST ANALYSIS\n\n";
    text += `Attendees: ${attendees}\n`;
    text += `Average Hourly Salary: ${formatCurrency(avgSalary)}\n`;
    text += `Duration: ${durationMinutes} minutes\n\n`;
    text += `Total Meeting Cost: ${formatCurrency(totalCost)}\n`;
    text += `Cost Per Minute: ${formatCurrency(costPerMinute)}\n`;
    text += `Cost Per Attendee: ${formatCurrency(costPerAttendee)}\n`;
    text += `Total Person-Hours: ${((attendees * durationMinutes) / 60).toFixed(1)} hrs\n`;
    if (isRecurring) {
      text += `\nRECURRING (${frequency})\n`;
      text += `Annual Cost: ${formatCurrency(annualCost)}\n`;
      text += `Meetings Per Year: ${annualMeetings}\n`;
      text += `Total Person-Hours Per Year: ${annualHours.toFixed(0)} hrs\n`;
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Meeting Cost Calculator</h1>
        <p className="text-[var(--muted)]">
          Calculate the true cost of meetings based on attendee salaries and duration. Free, instant, no signup.
        </p>
      </div>

      {/* Prominent cost per minute display */}
      {totalCost > 0 && (
        <div className="bg-[var(--surface)] border-2 border-[var(--accent)] rounded-xl p-8 mb-8 text-center">
          <p className="text-[var(--muted)] text-sm mb-1">This meeting costs</p>
          <p className="text-5xl font-bold text-[var(--accent)]">
            {formatCurrency(costPerMinute)}
          </p>
          <p className="text-[var(--muted)] text-lg">per minute</p>
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Meeting Details</legend>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-[var(--muted)]">Number of Attendees</label>
                <input
                  type="number"
                  value={attendees || ""}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  placeholder="5"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={1}
                  step={1}
                />
              </div>

              <div>
                <label className="text-xs text-[var(--muted)]">Average Hourly Salary ($)</label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    value={avgSalary || ""}
                    onChange={(e) => setAvgSalary(Number(e.target.value))}
                    placeholder="50"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                    step={1}
                  />
                  <span className="text-xs text-[var(--muted)]">/hr</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-[var(--muted)]">Meeting Duration (minutes)</label>
                <input
                  type="number"
                  value={durationMinutes || ""}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  placeholder="60"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={1}
                  step={5}
                />
                <div className="flex gap-2 mt-2">
                  {[15, 30, 45, 60, 90].map((m) => (
                    <button
                      key={m}
                      onClick={() => setDurationMinutes(m)}
                      className={`px-2 py-1 text-xs rounded transition-colors ${
                        durationMinutes === m
                          ? "bg-[var(--accent)] text-white"
                          : "border border-[var(--border)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Recurring Meeting</legend>
            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e) => setIsRecurring(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm">This is a recurring meeting</span>
              </label>

              {isRecurring && (
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option value="daily">Daily (260/year)</option>
                  <option value="weekly">Weekly (52/year)</option>
                  <option value="biweekly">Biweekly (26/year)</option>
                  <option value="monthly">Monthly (12/year)</option>
                  <option value="quarterly">Quarterly (4/year)</option>
                </select>
              )}
            </div>
          </fieldset>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <h3 className="font-medium mb-4">Meeting Cost Breakdown</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">Total Meeting Cost</td>
                  <td className="py-3 text-right text-xl font-bold">{formatCurrency(totalCost)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">Cost Per Minute</td>
                  <td className="py-3 text-right font-semibold">{formatCurrency(costPerMinute)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">Cost Per Attendee</td>
                  <td className="py-3 text-right">{formatCurrency(costPerAttendee)}</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-3 text-[var(--muted)]">Total Person-Hours</td>
                  <td className="py-3 text-right">
                    {((attendees * durationMinutes) / 60).toFixed(1)} hrs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {isRecurring && (
            <div className="border border-[var(--border)] rounded-lg p-6 border-l-4 border-l-red-400">
              <h3 className="font-medium mb-4">Annual Impact</h3>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-3 text-[var(--muted)]">Annual Cost</td>
                    <td className="py-3 text-right text-xl font-bold text-red-600">
                      {formatCurrency(annualCost)}
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--border)]">
                    <td className="py-3 text-[var(--muted)]">Meetings Per Year</td>
                    <td className="py-3 text-right">{annualMeetings}</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-[var(--muted)]">Total Person-Hours Per Year</td>
                    <td className="py-3 text-right font-semibold">{annualHours.toFixed(0)} hrs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Visual cost indicator */}
          <div className="border border-[var(--border)] rounded-lg p-6">
            <h3 className="font-medium mb-3">Cost Context</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Every 5 minutes costs</span>
                <span className="font-semibold">{formatCurrency(costPerMinute * 5)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Every 10 minutes late costs</span>
                <span className="font-semibold text-red-600">{formatCurrency(costPerMinute * 10)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Running 15 min over costs</span>
                <span className="font-semibold text-red-600">{formatCurrency(costPerMinute * 15)}</span>
              </div>
            </div>
          </div>

          {/* Copy & Print */}
          <div className="flex gap-3 no-print">
            <button
              onClick={handleCopy}
              className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
            >
              {copied ? "Copied!" : "Copy Results"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          The True Cost of Business Meetings
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Meetings are essential for collaboration, alignment, and decision-making, but they come at a significant cost that many organizations underestimate. When you gather a group of employees in a room or on a video call, the meter is running based on each person&apos;s salary. Understanding the true cost of meetings helps teams make better decisions about when meetings are necessary, who needs to attend, and how long they should last.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Meeting Costs Matter</h3>
        <p className="text-[var(--muted)] mb-4">
          Research shows that the average employee spends over 30% of their work week in meetings, and executives can spend up to 50% or more. Many of these meetings are unproductive, lack clear agendas, or include people who do not need to be there. By quantifying the cost, teams can be more intentional about scheduling meetings and ensuring they deliver value that exceeds their cost.
        </p>
        <h3 className="text-lg font-semibold mb-2">Tips for Reducing Meeting Costs</h3>
        <p className="text-[var(--muted)] mb-4">
          Start by auditing your recurring meetings. Cancel any that no longer serve a clear purpose. Reduce attendee lists to only essential participants. Set strict time limits and use agendas to keep discussions focused. Consider asynchronous alternatives like shared documents or recorded video updates for information sharing that does not require real-time discussion. Every minute saved in unnecessary meetings is a minute your team can spend on productive work.
        </p>
        <h3 className="text-lg font-semibold mb-2">The Impact of Late Starts</h3>
        <p className="text-[var(--muted)] mb-4">
          Starting a meeting even five minutes late has a multiplied cost: five minutes times the number of attendees times their hourly rate. For a team of ten people earning $50 per hour, a five-minute delay costs over $40. Across hundreds of meetings per year, these delays add up to thousands of dollars in lost productivity.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Default to 25 or 50 Minutes", text: "Instead of scheduling 30 or 60-minute meetings, use 25 or 50 minutes. The buffer gives people time to transition and reduces back-to-back meeting fatigue across your team." },
            { title: "Require an Agenda for Every Meeting", text: "No agenda, no meeting. This simple rule eliminates most unnecessary meetings and ensures the ones that happen are focused and productive." },
            { title: "Halve Your Invite List", text: "Every person you add increases the cost linearly. Ask: does this person need to decide, contribute, or just be informed? Informed people can read the notes afterward." },
            { title: "Calculate the Opportunity Cost Too", text: "The salary cost is just the floor. Each hour in a meeting is an hour not spent on revenue-generating work, product development, or customer relationships." },
            { title: "Audit Recurring Meetings Quarterly", text: "Recurring meetings accumulate silently. Review every recurring meeting each quarter and ask: is this still necessary? Can the frequency be reduced? Can it be replaced with an async update?" },
            { title: "Share the Cost With Your Team", text: "Showing people the actual dollar cost of meetings changes behavior. Teams that see meeting costs tend to shorten meetings, reduce attendance, and cancel unnecessary ones." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Enter the number of attendees", desc: "Count everyone who will be in the meeting, including the organizer. Remote attendees count too -- their time costs just as much." },
            { step: "Set the average hourly rate", desc: "Use the average fully-loaded cost per attendee. If you don't know exact salaries, divide the average annual salary by 2,080 (40 hrs x 52 weeks) for a rough hourly rate." },
            { step: "Set the meeting duration", desc: "Enter the scheduled length in minutes. Be honest -- if your 30-minute meetings always run 45 minutes, enter 45." },
            { step: "Toggle recurring meeting mode", desc: "If this is a recurring meeting, enable the toggle and select the frequency. The annual cost of a weekly team standup might surprise you." },
            { step: "Review and take action", desc: "Use the total cost to justify cutting unnecessary meetings, reducing attendees, or shortening duration. Share the numbers with leadership to drive meeting culture changes." },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">{i + 1}</span>
              <div>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "How do you calculate the cost of a meeting?",
              a: "To calculate meeting cost, multiply the number of attendees by their average hourly salary and by the meeting duration in hours. For example, a 1-hour meeting with 8 people earning an average of $50/hour costs $400. This calculation reveals the true cost of pulling people away from productive work and helps teams make better decisions about when meetings are necessary."
            },
            {
              q: "How much time does the average employee spend in meetings?",
              a: "Research shows that the average employee spends about 31 hours per month in meetings, which is roughly 35-40% of their work week. Managers and executives often spend even more, with some reporting 50% or more of their time in meetings. This enormous time investment makes it critical to ensure that every meeting has a clear purpose and delivers value that exceeds its cost."
            },
            {
              q: "What is the average cost of a one-hour meeting?",
              a: "The cost depends entirely on who attends, but for a typical team of 6 people with an average salary of $50/hour, a one-hour meeting costs $300. For a meeting of senior executives earning $100/hour or more, the same meeting could cost $600 or more. When you factor in recurring weekly meetings, a single standing meeting can cost a company $15,000 to $30,000 or more per year."
            },
            {
              q: "How can I reduce meeting costs without hurting collaboration?",
              a: "Start by auditing all recurring meetings and canceling those without a clear ongoing purpose. Reduce attendee lists to only essential participants and make recordings or notes available for others. Set strict time limits and always use an agenda. Replace information-sharing meetings with asynchronous alternatives like shared documents, Loom videos, or Slack updates. Reserve synchronous meetings for decisions that require real-time discussion."
            },
            {
              q: "How much does a late meeting start actually cost?",
              a: "A late start multiplies across all attendees. If 10 people wait 5 minutes for a meeting to begin, that is 50 minutes of lost productivity. At an average hourly rate of $50, that 5-minute delay costs over $40. Across an organization with hundreds of meetings per week, chronic late starts can cost tens of thousands of dollars annually in wasted time."
            },
            {
              q: "Should I include meeting prep time in the cost calculation?",
              a: "For a more accurate picture, yes. Many meetings require preparation time for creating presentations, reviewing documents, or gathering data. If each of 6 attendees spends 15 minutes preparing, that adds 1.5 person-hours to the meeting cost. Including prep time often doubles or triples the true cost of a meeting and can help justify investing in better agendas and pre-reads to reduce unnecessary preparation."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 shrink-0 text-[var(--muted)]">{openFaq === i ? "\u2212" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AffiliateLink
        href="https://calendly.com"
        label="Reduce unnecessary meetings with Calendly"
        description="Calendly helps you schedule only the meetings that matter, with automated scheduling and time zone detection."
      />
    </div>
  );
}
