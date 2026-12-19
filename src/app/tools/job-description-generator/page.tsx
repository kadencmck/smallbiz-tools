"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type TabMode = "generator" | "templates";

interface JobTemplate {
  title: string;
  department: string;
  employmentType: string;
  experienceLevel: string;
  responsibilities: string;
  requirements: string;
  benefits: string[];
}

const JOB_TEMPLATES: Record<string, JobTemplate> = {
  "Marketing Manager": {
    title: "Marketing Manager",
    department: "Marketing",
    employmentType: "full-time",
    experienceLevel: "senior",
    responsibilities: "Develop and execute marketing strategies across digital and traditional channels\nManage marketing budget and allocate resources effectively\nLead a team of marketing coordinators and content creators\nAnalyze campaign performance and optimize for ROI\nCollaborate with sales team to align marketing efforts with revenue goals\nOversee brand messaging and ensure consistency across all touchpoints",
    requirements: "Bachelor's degree in Marketing, Business, or related field\n5+ years of marketing experience with at least 2 years in a leadership role\nExperience with marketing automation tools (HubSpot, Marketo, etc.)\nStrong analytical skills and proficiency with Google Analytics\nExcellent written and verbal communication skills\nProven track record of driving measurable results",
    benefits: ["health", "dental", "401k", "pto", "remote"],
  },
  "Software Engineer": {
    title: "Software Engineer",
    department: "Engineering",
    employmentType: "full-time",
    experienceLevel: "mid",
    responsibilities: "Design, develop, and maintain scalable web applications\nWrite clean, well-tested, and documented code\nParticipate in code reviews and provide constructive feedback\nCollaborate with product managers and designers to define features\nTroubleshoot and debug production issues\nContribute to architecture decisions and technical documentation",
    requirements: "Bachelor's degree in Computer Science or equivalent experience\n3+ years of professional software development experience\nProficiency in at least one modern language (TypeScript, Python, Go, Java)\nExperience with cloud platforms (AWS, GCP, or Azure)\nFamiliarity with CI/CD pipelines and version control (Git)\nStrong problem-solving and communication skills",
    benefits: ["health", "dental", "vision", "401k", "pto", "remote", "flexible"],
  },
  "Sales Representative": {
    title: "Sales Representative",
    department: "Sales",
    employmentType: "full-time",
    experienceLevel: "entry",
    responsibilities: "Prospect and qualify new sales leads through outbound outreach\nConduct product demonstrations and presentations to potential clients\nManage and maintain a healthy sales pipeline in CRM\nNegotiate contracts and close deals to meet monthly quotas\nBuild and maintain long-term relationships with clients\nCollaborate with marketing team on lead generation campaigns",
    requirements: "Bachelor's degree or equivalent work experience\n1+ years of sales or customer-facing experience preferred\nExcellent verbal and written communication skills\nSelf-motivated with a results-driven mindset\nComfortable with cold calling and outbound prospecting\nExperience with CRM software (Salesforce, HubSpot) is a plus",
    benefits: ["health", "dental", "401k", "pto", "commuter"],
  },
  "Customer Support Specialist": {
    title: "Customer Support Specialist",
    department: "Customer Success",
    employmentType: "full-time",
    experienceLevel: "entry",
    responsibilities: "Respond to customer inquiries via email, chat, and phone\nTroubleshoot product issues and escalate complex problems to engineering\nCreate and maintain help center articles and documentation\nTrack customer feedback and report trends to product team\nMeet or exceed response time and customer satisfaction targets\nOnboard new customers and conduct training sessions",
    requirements: "1+ years of customer support or service experience\nExcellent written communication with attention to detail\nAbility to explain technical concepts in simple terms\nExperience with support tools (Zendesk, Intercom, Freshdesk)\nPatience, empathy, and a customer-first mindset\nAbility to work in a fast-paced environment and manage multiple conversations",
    benefits: ["health", "pto", "remote", "flexible", "wellness"],
  },
  "Office Manager": {
    title: "Office Manager",
    department: "Operations",
    employmentType: "full-time",
    experienceLevel: "mid",
    responsibilities: "Manage day-to-day office operations and administrative functions\nCoordinate meetings, events, and travel arrangements\nMaintain office supplies inventory and vendor relationships\nSupport onboarding of new employees and manage office space\nHandle correspondence and serve as point of contact for facilities\nAssist with budget tracking and expense reporting",
    requirements: "2+ years of office management or administrative experience\nStrong organizational skills and attention to detail\nProficiency in Microsoft Office or Google Workspace\nExcellent interpersonal and communication skills\nAbility to multitask and prioritize in a dynamic environment\nExperience with budgeting and vendor management preferred",
    benefits: ["health", "dental", "401k", "pto", "commuter"],
  },
  "Graphic Designer": {
    title: "Graphic Designer",
    department: "Creative",
    employmentType: "full-time",
    experienceLevel: "mid",
    responsibilities: "Create visual designs for digital and print marketing materials\nDevelop brand assets including logos, icons, and style guides\nDesign social media graphics, email templates, and landing pages\nCollaborate with marketing and product teams on creative briefs\nMaintain consistency across all visual brand touchpoints\nStay current with design trends and present new creative ideas",
    requirements: "Bachelor's degree in Graphic Design or related field\n3+ years of professional design experience\nExpert proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)\nExperience with Figma or Sketch for UI/UX design\nStrong portfolio demonstrating range and creativity\nAbility to manage multiple projects and meet deadlines",
    benefits: ["health", "dental", "pto", "remote", "flexible", "tuition"],
  },
};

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
  const [activeTab, setActiveTab] = useState<TabMode>("generator");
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
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  function handlePrint() {
    window.print();
  }

  const handleDownload = useCallback(() => {
    const text = buildDescription();
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(jobTitle || "job-description").replace(/\s+/g, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [jobTitle]);

  function loadTemplate(template: JobTemplate) {
    setJobTitle(template.title);
    setDepartment(template.department);
    setEmploymentType(template.employmentType);
    setExperienceLevel(template.experienceLevel);
    setResponsibilities(template.responsibilities);
    setRequirements(template.requirements);
    setBenefits(template.benefits);
    setActiveTab("generator");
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

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-6 no-print">
        <button
          onClick={() => setActiveTab("generator")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "generator" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Generator
        </button>
        <button
          onClick={() => setActiveTab("templates")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "templates" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Templates
        </button>
      </div>

      {/* Templates Tab */}
      {activeTab === "templates" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {Object.entries(JOB_TEMPLATES).map(([name, template]) => (
            <div key={name} className="border border-[var(--border)] rounded-lg p-5 hover:border-[var(--accent)] transition-colors">
              <h3 className="font-semibold mb-1">{name}</h3>
              <p className="text-xs text-[var(--muted)] mb-3">
                {template.department} &middot; {template.employmentType === "full-time" ? "Full-Time" : template.employmentType} &middot; {template.experienceLevel === "entry" ? "Entry Level" : template.experienceLevel === "mid" ? "Mid Level" : template.experienceLevel === "senior" ? "Senior Level" : "Lead"}
              </p>
              <p className="text-sm text-[var(--muted)] mb-4 line-clamp-3">
                {template.responsibilities.split("\n")[0]}
              </p>
              <button
                onClick={() => loadTemplate(template)}
                className="w-full bg-[var(--accent)] text-white rounded px-3 py-2 text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
              >
                Use Template
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === "generator" && <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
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

          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Download
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div>
          <div className="border border-[var(--border)] rounded-lg p-8 bg-white sticky top-8">
            <pre className="whitespace-pre-wrap text-sm font-sans leading-relaxed text-[var(--foreground)]">
              {buildDescription()}
            </pre>
          </div>
        </div>
      </div>}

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

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Lead with What the Role Offers", text: "Candidates skim dozens of listings. Start with what makes this role compelling -- growth opportunity, interesting problems, team culture -- not a paragraph about your company history." },
            { title: "Separate Must-Haves from Nice-to-Haves", text: "Listing 15 \"required\" skills discourages qualified candidates (especially women and minorities) from applying. Keep requirements to 5-6 genuine must-haves." },
            { title: "Include Salary Range", text: "Job posts with salary ranges get 30-50% more applicants. Many states now require it by law. Transparency builds trust from the first interaction." },
            { title: "Use Inclusive Language", text: "Avoid words like \"rockstar,\" \"ninja,\" or \"he/she.\" Use \"they\" and focus on outcomes rather than personality traits. Tools like Textio can flag biased language." },
            { title: "Describe a Typical Day or Week", text: "Candidates want to picture themselves in the role. A brief \"what you'll do in a typical week\" section is more informative than a vague bullet list." },
            { title: "Keep It Under 700 Words", text: "Listings over 700 words see a significant drop in application completion rates. Be concise and cut any section that doesn't help candidates self-select." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job Posting Platform Comparison */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Where to Post Your Job Description</h2>
        <p className="text-sm text-[var(--muted)] mb-4">Compare the top job posting platforms to find the best fit for your hiring needs:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Platform</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Free Posting?</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Best For</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Reach</th>
              </tr>
            </thead>
            <tbody>
              {[
                { platform: "Indeed", free: "Yes (basic)", best: "All roles, high volume", reach: "250M+ monthly visitors" },
                { platform: "LinkedIn", free: "1 free post", best: "Professional & white-collar roles", reach: "1B+ members" },
                { platform: "Google for Jobs", free: "Yes (via schema)", best: "SEO-driven passive candidates", reach: "Aggregates from many boards" },
                { platform: "ZipRecruiter", free: "Trial only", best: "SMB hiring, AI matching", reach: "25M+ monthly visitors" },
                { platform: "Glassdoor", free: "Yes (basic)", best: "Employer branding + hiring", reach: "55M+ monthly visitors" },
                { platform: "Handshake", free: "Free for employers", best: "Entry-level & internships", reach: "10M+ students & grads" },
              ].map((row) => (
                <tr key={row.platform} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">{row.platform}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.free}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.best}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.reach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Enter the job title and department", desc: "Provide the exact title you plan to use on job boards. Specific titles like \"Senior React Developer\" perform better than generic ones like \"Software Engineer.\"" },
            { step: "Define key responsibilities", desc: "List the core duties and outcomes expected. Focus on what the person will accomplish, not just tasks they'll perform." },
            { step: "Set qualifications and experience", desc: "Specify required education, years of experience, certifications, and technical skills. Be realistic about what's truly necessary." },
            { step: "Add compensation and benefits", desc: "Include salary range, benefits highlights, and any unique perks. This information dramatically increases application rates." },
            { step: "Generate and customize", desc: "Review the generated description, adjust tone and details to match your company voice, then copy it to your job boards." },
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
              q: "How do I write a compelling job description?",
              a: "Start with a clear, accurate job title followed by a brief company overview and role summary. List 5-8 key responsibilities and 4-6 requirements, being specific about must-haves versus nice-to-haves. Include salary range and benefits to increase applicant engagement by up to 75%. Use inclusive language and focus on outcomes rather than rigid credentials."
            },
            {
              q: "Should I include salary in a job description?",
              a: "Yes, including a salary range is strongly recommended. Studies show that job postings with salary information receive significantly more applications and attract higher-quality candidates. Many states and cities now require salary transparency in job postings. Being upfront about compensation also saves time by filtering out candidates whose expectations do not align."
            },
            {
              q: "How long should a job description be?",
              a: "The ideal job description is between 300 and 700 words. Postings in this range tend to receive the most applications. Too short and candidates lack the information they need to apply confidently. Too long and you risk losing their attention. Focus on the most important details and use bullet points to make responsibilities and requirements easy to scan."
            },
            {
              q: "What is the difference between requirements and responsibilities?",
              a: "Responsibilities describe what the person in the role will do on a day-to-day basis, such as managing projects or analyzing data. Requirements describe the qualifications, skills, and experience a candidate needs to perform those responsibilities, such as a degree in a related field or proficiency with specific software. Keeping these sections distinct helps candidates quickly assess if they are a fit."
            },
            {
              q: "How can I make my job posting more inclusive?",
              a: "Use gender-neutral language and avoid unnecessary jargon or acronyms that may discourage qualified candidates. Focus on skills and competencies rather than specific degree requirements when possible. Include a diversity statement and mention inclusive benefits like parental leave and flexible schedules. Research shows that women and minorities are less likely to apply if they do not meet 100% of listed requirements, so distinguish between required and preferred qualifications."
            },
            {
              q: "Can I use this job description generator for free?",
              a: "Yes, this job description generator is completely free to use with no signup or account required. Simply fill in your position details, responsibilities, requirements, and benefits, then copy the formatted output directly to your clipboard. You can use it as many times as you need for different roles and customize the output further before posting."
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
        href="https://www.indeed.com/hire"
        label="Post your job description on Indeed"
        description="Reach millions of job seekers. Post your generated job description and start receiving applications."
      />
    </div>
  );
}
