"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
    </div>
  );
}
