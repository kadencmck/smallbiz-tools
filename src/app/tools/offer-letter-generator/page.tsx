"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function OfferLetterGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [salary, setSalary] = useState("");
  const [employmentType, setEmploymentType] = useState("full-time");
  const [managerName, setManagerName] = useState("");
  const [benefitsSummary, setBenefitsSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [todayDate, setTodayDate] = useState("");

  useEffect(() => {
    setTodayDate(new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }));
  }, []);

  const employmentLabels: Record<string, string> = {
    "full-time": "Full-Time",
    "part-time": "Part-Time",
    contract: "Contract",
  };

  function formatStartDate(): string {
    if (!startDate) return "[Start Date]";
    const d = new Date(startDate + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function formatSalary(): string {
    if (!salary) return "[Salary]";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(salary));
  }

  function buildLetter(): string {
    const company = companyName || "[Company Name]";
    const candidate = candidateName || "[Candidate Name]";
    const title = jobTitle || "[Job Title]";
    const manager = managerName || "[Manager Name]";
    const salaryStr = formatSalary();
    const start = formatStartDate();
    const empType = employmentLabels[employmentType];

    let letter = `${todayDate || "[Date]"}\n\n`;
    letter += `Dear ${candidate},\n\n`;
    letter += `We are pleased to offer you the position of ${title} at ${company}. `;
    letter += `After careful consideration, we believe your skills and experience are an excellent match for our team, and we are excited about the contributions you will bring.\n\n`;

    letter += `Position Details\n`;
    letter += `----------------\n`;
    letter += `Title: ${title}\n`;
    letter += `Employment Type: ${empType}\n`;
    letter += `Reporting To: ${manager}\n`;
    letter += `Start Date: ${start}\n`;
    letter += `Compensation: ${salaryStr}`;
    if (employmentType === "full-time" || employmentType === "part-time") {
      letter += ` per year`;
    }
    letter += `\n\n`;

    if (benefitsSummary.trim()) {
      letter += `Benefits\n`;
      letter += `--------\n`;
      letter += `${benefitsSummary.trim()}\n\n`;
    }

    letter += `Terms & Conditions\n`;
    letter += `------------------\n`;
    letter += `This offer is contingent upon successful completion of a background check and any other pre-employment requirements. `;
    if (employmentType === "full-time" || employmentType === "part-time") {
      letter += `Your employment with ${company} will be on an at-will basis, meaning either you or ${company} may terminate the employment relationship at any time, with or without cause or notice. `;
    }
    letter += `This letter supersedes any prior representations or agreements, whether written or verbal.\n\n`;

    letter += `To accept this offer, please sign below and return this letter by ${start}. `;
    letter += `If you have any questions, please do not hesitate to reach out.\n\n`;

    letter += `We look forward to welcoming you to the ${company} team!\n\n`;

    letter += `Sincerely,\n\n`;
    letter += `${manager}\n`;
    letter += `${company}\n\n\n`;

    letter += `Accepted and Agreed:\n\n`;
    letter += `_________________________          _____________\n`;
    letter += `${candidate}                       Date\n`;

    return letter;
  }

  function handleCopy() {
    navigator.clipboard.writeText(buildLetter()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Offer Letter Generator</h1>
        <p className="text-[var(--muted)]">
          Create a professional employment offer letter template in seconds.
          Fill in the details, then copy or print.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Company Details</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Hiring Manager Name"
                value={managerName}
                onChange={(e) => setManagerName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Candidate &amp; Position</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Candidate Name"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Job Title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--muted)]">Employment Type</label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  >
                    {Object.entries(employmentLabels).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Compensation</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Annual Salary</label>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--muted)]">$</span>
                  <input
                    type="number"
                    placeholder="e.g. 75000"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    min={0}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Benefits Summary</label>
                <textarea
                  value={benefitsSummary}
                  onChange={(e) => setBenefitsSummary(e.target.value)}
                  placeholder={"Health, dental, and vision insurance\n401(k) with company match\n15 days PTO plus holidays\nRemote work flexibility"}
                  rows={4}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              {copied ? "Copied!" : "Copy to Clipboard"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div>
          <div className="border border-[var(--border)] rounded-lg p-8 bg-white print:border-none print:p-0 sticky top-8">
            <pre className="whitespace-pre-wrap text-sm font-sans leading-relaxed text-[var(--foreground)]">
              {buildLetter()}
            </pre>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Write an Effective Offer Letter
        </h2>
        <p className="text-[var(--muted)] mb-4">
          An offer letter is a formal document that extends an employment offer to a
          selected candidate. It outlines the key terms of employment including the
          job title, compensation, start date, and other important details. A
          well-written offer letter sets the tone for the employment relationship
          and demonstrates professionalism from the very beginning.
        </p>
        <h3 className="text-lg font-semibold mb-2">What to Include in an Offer Letter</h3>
        <p className="text-[var(--muted)] mb-4">
          A comprehensive offer letter should include the job title and department,
          the name of the person the candidate will report to, the start date, and
          the compensation details including salary and any bonuses. It should also
          mention the employment type (full-time, part-time, or contract), a
          summary of benefits, and any contingencies such as background checks or
          reference verification. Including an at-will employment disclaimer is
          standard practice in most U.S. states.
        </p>
        <h3 className="text-lg font-semibold mb-2">Offer Letter vs. Employment Contract</h3>
        <p className="text-[var(--muted)] mb-4">
          It is important to distinguish between an offer letter and a formal
          employment contract. An offer letter is typically a shorter, less legally
          binding document that summarizes the terms of employment. An employment
          contract, on the other hand, is a detailed legal agreement that may
          include non-compete clauses, intellectual property provisions, and other
          specific terms. Most at-will employment positions use offer letters rather
          than formal contracts. For specialized roles or executive positions, a
          more detailed employment agreement may be appropriate.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Use an Offer Letter Generator?</h3>
        <p className="text-[var(--muted)] mb-4">
          Small businesses and startups often lack dedicated HR teams to draft
          offer letters for each new hire. This free generator helps you create a
          professional, consistent offer letter template quickly so you can move
          fast when you find the right candidate. Customize it with your specific
          details and have a polished document ready in minutes.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
