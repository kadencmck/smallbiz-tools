"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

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
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Send the Offer Quickly", text: "Top candidates often have multiple offers. Sending your offer letter within 24 hours of a verbal offer significantly reduces the chance they accept elsewhere." },
            { title: "Be Specific About Compensation", text: "State the exact salary, pay frequency, and start date. Vague terms like \"competitive salary\" create uncertainty and weaken the offer." },
            { title: "Include At-Will Language", text: "In most US states, include a clear at-will employment statement to protect both parties. This should not be buried in fine print." },
            { title: "List Benefits Highlights", text: "Mention health insurance, PTO, 401(k), and any standout perks. Candidates evaluate the total compensation package, not just base pay." },
            { title: "Set a Response Deadline", text: "Give candidates 3-5 business days to respond. This creates appropriate urgency without being pressuring and helps you plan if they decline." },
            { title: "Distinguish Offer from Contract", text: "An offer letter is not an employment contract. Keep it brief and welcoming. Save detailed terms, non-competes, and IP agreements for separate documents." },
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
            { step: "Enter company details", desc: "Fill in your company name, address, and the hiring manager's name and title who will sign the letter." },
            { step: "Add candidate information", desc: "Enter the candidate's full legal name and the position title being offered." },
            { step: "Specify compensation details", desc: "Input the salary or hourly rate, pay schedule, start date, and employment type (full-time, part-time, contract)." },
            { step: "Include benefits and conditions", desc: "Add key benefits, any contingencies (background check, drug test), and the response deadline for the offer." },
            { step: "Generate and send", desc: "Review the generated letter, download as PDF, and email it to your candidate. Follow up with a phone call to walk them through it." },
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
              q: "What should be included in an offer letter?",
              a: "A complete offer letter should include the job title, start date, compensation details (salary, bonuses, equity), employment type (full-time, part-time, or contract), reporting structure, a summary of benefits, and any contingencies such as background checks. It should also include an at-will employment disclaimer if applicable and a deadline for the candidate to accept."
            },
            {
              q: "Is an offer letter legally binding?",
              a: "In most cases, an offer letter is not a legally binding employment contract. It is a formal summary of the terms being offered and serves as a starting point for the employment relationship. However, specific promises made in an offer letter could be enforceable depending on your jurisdiction. To minimize legal risk, include at-will language and avoid guarantees about employment duration."
            },
            {
              q: "What is the difference between an offer letter and an employment contract?",
              a: "An offer letter is a shorter, less formal document that outlines the basic terms of employment such as salary, title, and start date. An employment contract is a detailed legal agreement that may include non-compete clauses, intellectual property provisions, termination conditions, and severance terms. Most at-will positions use offer letters, while executive or specialized roles often require full employment contracts."
            },
            {
              q: "How quickly should I send an offer letter after the interview?",
              a: "Best practice is to send an offer letter within 1 to 3 business days after making the hiring decision. Top candidates are often considering multiple opportunities, and delays can result in losing them to a competitor. A prompt offer letter demonstrates your organization's efficiency and genuine interest in the candidate."
            },
            {
              q: "Can a candidate negotiate after receiving an offer letter?",
              a: "Yes, negotiation is a normal and expected part of the hiring process. Candidates commonly negotiate salary, start date, remote work arrangements, and benefits. Be prepared to discuss these items and have a clear understanding of your flexibility before sending the offer. A well-structured offer letter provides a solid foundation for productive negotiations."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-sm hover:bg-[var(--surface)] transition-colors"
              >
                {faq.q}
                <span className="ml-2 flex-shrink-0 text-[var(--muted)]">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />

      <AffiliateLink
        href="https://gusto.com"
        label="Onboard new hires with Gusto"
        description="From offer letters to payroll setup, Gusto streamlines your entire hiring and onboarding process."
      />
    </div>
  );
}
