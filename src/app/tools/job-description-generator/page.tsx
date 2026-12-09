"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

const BENEFIT_OPTIONS = [
  { id: "health", label: "Health Insurance" },
  { id: "dental", label: "Dental Insurance" },
  { id: "vision", label: "Vision Insurance" },
  { id: "401k", label: "401(k) / Retirement Plan" },
  { id: "pto", label: "Paid Time Off" },
  { id: "remote", label: "Remote Work Options" },
  { id: "flexible", label: "Flexible Schedule" },
  { id: "tuition", label: "Tuition Reimbursement" },
  { id: "wellness", label: "Wellness Program" },
  { id: "parental", label: "Parental Leave" },
  { id: "life", label: "Life Insurance" },
  { id: "commuter", label: "Commuter Benefits" },
];

export default function JobDescriptionGenerator() {
  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [department, setDepartment] = useState("");
  const [employmentType, setEmploymentType] = useState("full-time");
  const [experienceLevel, setExperienceLevel] = useState("mid");
  const [responsibilities, setResponsibilities] = useState("");
  const [requirements, setRequirements] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [benefits, setBenefits] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  function toggleBenefit(id: string) {
    setBenefits((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  }

  const experienceLabels: Record<string, string> = {
    entry: "Entry Level (0-2 years)",
    mid: "Mid Level (3-5 years)",
    senior: "Senior Level (6-10 years)",
    lead: "Lead / Principal (10+ years)",
  };

  const employmentLabels: Record<string, string> = {
    "full-time": "Full-Time",
    "part-time": "Part-Time",
    contract: "Contract",
    temporary: "Temporary",
    internship: "Internship",
  };

  function buildDescription(): string {
    const title = jobTitle || "Job Title";
    const company = companyName || "Company Name";

    let desc = `${title}\n`;
    desc += `${"=".repeat(title.length)}\n\n`;

    desc += `Company: ${company}\n`;
    if (department) desc += `Department: ${department}\n`;
    desc += `Employment Type: ${employmentLabels[employmentType]}\n`;
    desc += `Experience Level: ${experienceLabels[experienceLevel]}\n`;
    if (salaryMin || salaryMax) {
      const min = salaryMin ? `$${Number(salaryMin).toLocaleString()}` : "";
      const max = salaryMax ? `$${Number(salaryMax).toLocaleString()}` : "";
      if (min && max) desc += `Salary Range: ${min} - ${max}\n`;
      else if (min) desc += `Salary: Starting at ${min}\n`;
      else desc += `Salary: Up to ${max}\n`;
    }

    desc += `\n---\n\nAbout the Role\n--------------\n`;
    desc += `${company} is looking for a talented ${title} to join ${department ? `our ${department} team` : "our team"}. `;
    desc += `This is a ${employmentLabels[employmentType].toLowerCase()} position ideal for a candidate with ${experienceLabels[experienceLevel].toLowerCase()} experience.\n`;

    if (responsibilities.trim()) {
      desc += `\nKey Responsibilities\n--------------------\n`;
      responsibilities
        .split("\n")
        .filter((line) => line.trim())
        .forEach((line) => {
          desc += `- ${line.trim()}\n`;
        });
    }

    if (requirements.trim()) {
      desc += `\nRequirements\n------------\n`;
      requirements
        .split("\n")
        .filter((line) => line.trim())
        .forEach((line) => {
          desc += `- ${line.trim()}\n`;
        });
    }

    if (benefits.length > 0) {
      desc += `\nBenefits & Perks\n----------------\n`;
      benefits.forEach((id) => {
        const b = BENEFIT_OPTIONS.find((opt) => opt.id === id);
        if (b) desc += `- ${b.label}\n`;
      });
    }

    desc += `\n---\n\n${company} is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees.\n`;
    desc += `\nTo apply, please submit your resume and cover letter.\n`;

    return desc;
  }

  function handleCopy() {
    navigator.clipboard.writeText(buildDescription()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Free Job Description Generator</h1>
        <p className="text-[var(--muted)]">
          Create professional, well-structured job descriptions in seconds. Fill in the
          details below and copy the result.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form Side */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Position Details</legend>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Job Title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Department (e.g. Engineering, Marketing)"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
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
                  <label className="text-xs text-[var(--muted)]">Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  >
                    {Object.entries(experienceLabels).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Role Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Key Responsibilities (one per line)
                </label>
                <textarea
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  placeholder={"Manage project timelines and deliverables\nCollaborate with cross-functional teams\nReport on key metrics"}
                  rows={5}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">
                  Requirements (one per line)
                </label>
                <textarea
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder={"Bachelor's degree in related field\n3+ years of relevant experience\nStrong communication skills"}
                  rows={5}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Salary Range (Optional)</legend>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  placeholder="Minimum"
                  value={salaryMin}
                  onChange={(e) => setSalaryMin(e.target.value)}
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--muted)]">$</span>
                <input
                  type="number"
                  placeholder="Maximum"
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(e.target.value)}
                  className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  min={0}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Benefits &amp; Perks</legend>
            <div className="grid grid-cols-2 gap-2">
              {BENEFIT_OPTIONS.map((opt) => (
                <label key={opt.id} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={benefits.includes(opt.id)}
                    onChange={() => toggleBenefit(opt.id)}
                    className="accent-[var(--accent)]"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            onClick={handleCopy}
            className="w-full bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            {copied ? "Copied to Clipboard!" : "Copy to Clipboard"}
          </button>
        </div>

        {/* Preview Side */}
        <div>
          <div className="border border-[var(--border)] rounded-lg p-8 bg-white sticky top-8">
            <pre className="whitespace-pre-wrap text-sm font-sans leading-relaxed text-[var(--foreground)]">
              {buildDescription()}
            </pre>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Write a Great Job Description
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A well-crafted job description is one of the most important tools in your
          hiring arsenal. It serves as the first impression candidates have of your
          company and the role, and directly impacts the quality of applicants you
          attract. The best job descriptions are clear, specific, and honest about
          what the position entails and what you expect from candidates.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Elements of an Effective Job Description</h3>
        <p className="text-[var(--muted)] mb-4">
          Every job description should include a clear job title that accurately
          reflects the role, a brief overview of the position and how it fits within
          the organization, a detailed list of responsibilities, and specific
          qualifications and requirements. Including the salary range, when possible,
          significantly increases applicant engagement and shows transparency.
          Benefits and perks help differentiate your company from competitors and
          can be a deciding factor for top talent.
        </p>
        <h3 className="text-lg font-semibold mb-2">Tips for Attracting Top Talent</h3>
        <p className="text-[var(--muted)] mb-4">
          Use inclusive language and avoid jargon that may discourage qualified
          candidates from applying. Focus on outcomes rather than rigid requirements
          where possible. For example, instead of requiring a specific degree,
          consider whether equivalent experience would suffice. Highlight your
          company culture, growth opportunities, and unique perks. Keep the
          description concise but thorough &mdash; aim for a balance between
          providing enough information and not overwhelming potential applicants
          with an overly long listing.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Use a Job Description Generator?</h3>
        <p className="text-[var(--muted)] mb-4">
          Writing job descriptions from scratch for every opening can be
          time-consuming, especially for small businesses without a dedicated HR
          team. A job description generator helps you create consistent,
          professional postings quickly so you can focus on reviewing candidates
          and making great hires. This free tool structures your input into a
          ready-to-post format that you can customize further as needed.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
