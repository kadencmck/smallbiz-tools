"use client";

import { useState } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

interface PolicySection {
  key: string;
  label: string;
  generate: (company: string, state: string) => string;
}

const POLICIES: PolicySection[] = [
  {
    key: "welcome",
    label: "Welcome & Company Overview",
    generate: (company) =>
      `WELCOME TO ${company.toUpperCase()}\n\nWelcome to ${company}! We are thrilled to have you as a member of our team. This Employee Handbook has been prepared to help you understand our company policies, benefits, and expectations. It is designed to be a reference guide throughout your employment.\n\nPlease read this handbook carefully and keep it accessible for future reference. If you have any questions about the information contained in this handbook, please do not hesitate to reach out to your manager or our HR department.\n\nThis handbook is not an employment contract and does not guarantee employment for any specific period. ${company} reserves the right to modify, amend, or discontinue any policies in this handbook at any time, with or without notice.`,
  },
  {
    key: "at-will",
    label: "At-Will Employment",
    generate: (company) =>
      `AT-WILL EMPLOYMENT\n\nEmployment with ${company} is on an at-will basis. This means that either you or ${company} may terminate the employment relationship at any time, for any reason, with or without cause or advance notice. Nothing in this handbook or any other ${company} document shall be interpreted to be in conflict with or to eliminate or modify the at-will employment status of ${company} employees.\n\nThis at-will employment relationship cannot be changed or modified except by a written agreement specifically identified as an "employment agreement" and signed by an authorized representative of ${company}.`,
  },
  {
    key: "eeo",
    label: "Equal Employment Opportunity",
    generate: (company) =>
      `EQUAL EMPLOYMENT OPPORTUNITY\n\n${company} is committed to providing equal employment opportunities to all employees and applicants without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, marital status, veteran status, or any other characteristic protected by applicable law.\n\nThis policy applies to all terms and conditions of employment, including hiring, placement, promotion, termination, layoff, recall, transfer, leave of absence, compensation, and training. ${company} expressly prohibits any form of unlawful discrimination or harassment.`,
  },
  {
    key: "anti-harassment",
    label: "Anti-Harassment Policy",
    generate: (company) =>
      `ANTI-HARASSMENT POLICY\n\n${company} is committed to providing a work environment free from harassment of any kind. Harassment based on race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, or any other protected characteristic is strictly prohibited.\n\nSexual harassment includes unwelcome sexual advances, requests for sexual favors, and other verbal, visual, or physical conduct of a sexual nature when:\n\n- Submission to such conduct is made either explicitly or implicitly a term or condition of employment\n- Submission to or rejection of such conduct is used as a basis for employment decisions\n- Such conduct has the purpose or effect of unreasonably interfering with work performance or creating an intimidating, hostile, or offensive work environment\n\nIf you believe you have been subjected to harassment, please report it immediately to your supervisor, HR, or any member of management. ${company} will investigate all complaints promptly and thoroughly. Retaliation against anyone who reports harassment or participates in an investigation is strictly prohibited.`,
  },
  {
    key: "pto",
    label: "Paid Time Off (PTO)",
    generate: (company) =>
      `PAID TIME OFF (PTO)\n\n${company} provides paid time off to eligible employees to use for vacation, personal time, and illness. PTO accrual is based on length of service:\n\n- 0-2 years of service: 15 days (120 hours) per year\n- 3-5 years of service: 20 days (160 hours) per year\n- 6+ years of service: 25 days (200 hours) per year\n\nPTO begins accruing on your first day of employment and is earned on a per-pay-period basis. You may begin using PTO after completing 90 days of employment.\n\nTo request time off, please submit your request to your manager at least two weeks in advance for planned absences. For unplanned absences due to illness, notify your manager as soon as possible, preferably before your scheduled start time.\n\nUnused PTO may be carried over into the following year, up to a maximum of 5 days. Any PTO beyond the carryover maximum will be forfeited at year end.`,
  },
  {
    key: "remote-work",
    label: "Remote Work Policy",
    generate: (company) =>
      `REMOTE WORK POLICY\n\n${company} supports flexible work arrangements, including remote work, where business needs permit. Remote work is a privilege, not a right, and may be modified or revoked at any time based on business requirements.\n\nEligibility: Employees may be eligible for remote work after completing their initial onboarding period (typically 90 days), subject to manager approval.\n\nExpectations for Remote Workers:\n- Maintain regular work hours and be available during core business hours (typically 9:00 AM - 3:00 PM local time)\n- Ensure a reliable internet connection and a quiet, professional workspace\n- Respond to communications within a reasonable timeframe\n- Attend all required virtual meetings with camera on when requested\n- Protect company data and maintain information security standards\n- Track and report hours worked accurately\n\n${company} will provide necessary equipment (laptop, etc.) for remote work. Employees are responsible for their own internet service and home office setup unless otherwise arranged.\n\nRemote workers are expected to comply with all ${company} policies, including those related to confidentiality, data security, and workplace conduct.`,
  },
  {
    key: "dress-code",
    label: "Dress Code",
    generate: (company) =>
      `DRESS CODE\n\n${company} maintains a business casual dress code. We believe that professional appearance contributes to a positive work environment and reflects well on our company.\n\nBusiness Casual Guidelines:\n- Collared shirts, blouses, sweaters, and professional tops are appropriate\n- Khakis, slacks, skirts, and dresses of appropriate length are acceptable\n- Clean, closed-toe shoes are preferred; neat casual shoes are acceptable\n- Jeans are permitted on Fridays or as designated by management\n\nThe following are generally not appropriate for the workplace:\n- Athletic wear, sweatpants, or gym shorts\n- Clothing with offensive graphics or language\n- Torn or excessively worn clothing\n- Flip-flops or beach sandals\n\nEmployees who meet with clients or attend formal events may be asked to dress in business professional attire. If you are unsure about the appropriateness of an outfit, please ask your manager.`,
  },
  {
    key: "social-media",
    label: "Social Media Policy",
    generate: (company) =>
      `SOCIAL MEDIA POLICY\n\n${company} recognizes that employees may use social media for personal and professional purposes. This policy provides guidelines to ensure that social media use does not negatively impact ${company}, its employees, or its clients.\n\nPersonal Social Media Use:\n- Do not disclose ${company} confidential or proprietary information\n- Make clear that your views are your own and do not represent ${company}\n- Do not use ${company} logos or branding without authorization\n- Be respectful and professional, even in personal posts\n- Avoid engaging in social media during work hours except during breaks\n\nOfficial ${company} Social Media:\n- Only authorized employees may post on behalf of ${company}\n- All content must be approved before posting\n- Maintain a professional, helpful, and accurate tone\n- Respond to customer inquiries promptly and direct complaints to appropriate channels\n\nViolations of this policy may result in disciplinary action, up to and including termination.`,
  },
  {
    key: "confidentiality",
    label: "Confidentiality & Trade Secrets",
    generate: (company) =>
      `CONFIDENTIALITY & TRADE SECRETS\n\nDuring your employment with ${company}, you may have access to confidential information, including but not limited to: business strategies, financial data, customer lists, vendor information, pricing models, proprietary technology, and other trade secrets.\n\nYou agree to:\n- Keep all confidential information strictly private during and after your employment\n- Use confidential information only for legitimate ${company} business purposes\n- Not copy, reproduce, or distribute confidential materials without authorization\n- Return all ${company} property and confidential materials upon termination of employment\n- Report any suspected breach of confidentiality to management immediately\n\nThis obligation of confidentiality survives the termination of your employment. Violation of this policy may result in disciplinary action, termination, and potential legal action.`,
  },
  {
    key: "termination",
    label: "Termination & Separation",
    generate: (company) =>
      `TERMINATION & SEPARATION\n\nEmployment with ${company} may end for various reasons, including voluntary resignation, involuntary termination, layoff, or retirement.\n\nVoluntary Resignation: Employees who wish to resign are requested to provide at least two weeks written notice to their manager. This allows for a smooth transition of responsibilities.\n\nInvoluntary Termination: ${company} reserves the right to terminate employment at any time, with or without cause, consistent with our at-will employment policy.\n\nFinal Pay: Upon separation, you will receive your final paycheck in accordance with applicable state law, including payment for any accrued but unused PTO where required by law.\n\nReturn of Property: All ${company} property, including laptops, keys, badges, documents, and any other materials, must be returned on or before your last day of employment.\n\nExit Interview: ${company} may conduct an exit interview to gather feedback about your experience. Participation is voluntary but appreciated.`,
  },
  {
    key: "benefits",
    label: "Benefits Overview",
    generate: (company) =>
      `BENEFITS OVERVIEW\n\n${company} is proud to offer a comprehensive benefits package to eligible employees. Benefits eligibility typically begins after a waiting period as described below.\n\nHealth Insurance: ${company} offers medical, dental, and vision insurance plans. Full-time employees are eligible for coverage starting the first of the month following 30 days of employment. ${company} contributes a portion of the monthly premium.\n\nRetirement Plan: ${company} offers a 401(k) retirement savings plan. Employees are eligible to participate after completing 90 days of employment. ${company} may provide a matching contribution; details are available from HR.\n\nLife Insurance: ${company} provides basic life insurance coverage at no cost to full-time employees.\n\nAdditional Benefits may include:\n- Employee Assistance Program (EAP)\n- Professional development and training opportunities\n- Flexible spending accounts (FSA)\n- Commuter benefits\n\nFor complete details on benefits plans, eligibility, and enrollment, please contact HR or refer to the specific plan documents. Plan documents govern in the event of any discrepancy with this summary.`,
  },
  {
    key: "safety",
    label: "Workplace Safety",
    generate: (company) =>
      `WORKPLACE SAFETY\n\n${company} is committed to providing a safe and healthy work environment for all employees, visitors, and contractors. All employees share responsibility for maintaining a safe workplace.\n\nGeneral Safety Guidelines:\n- Report any unsafe conditions, accidents, or injuries to your manager immediately\n- Know the location of emergency exits, fire extinguishers, and first aid kits\n- Keep work areas clean and free of hazards\n- Follow all safety procedures and use required protective equipment\n- Do not operate equipment you have not been trained to use\n\nWorkplace Violence: ${company} has zero tolerance for workplace violence. This includes threats, intimidation, bullying, physical altercations, and possession of weapons on company premises. Any employee who feels threatened should report the situation immediately.\n\nSubstance Abuse: The use, possession, or distribution of illegal drugs or alcohol on company premises or while conducting company business is strictly prohibited. Employees must report to work fit for duty and free from the influence of substances that could impair judgment or performance.`,
  },
  {
    key: "attendance",
    label: "Attendance & Punctuality",
    generate: (company) =>
      `ATTENDANCE & PUNCTUALITY\n\nRegular and punctual attendance is essential to the smooth operation of ${company}. All employees are expected to report to work on time and as scheduled.\n\nIf you are unable to report to work or will be late, you must notify your manager as soon as possible, preferably before your scheduled start time. Provide an estimated return date if you will be absent for more than one day.\n\nExcessive absenteeism or tardiness may result in disciplinary action. ${company} defines excessive absenteeism as three or more unexcused absences within a 30-day period, or a pattern of absences that impacts job performance or team operations.\n\nApproved absences include PTO, company holidays, jury duty, bereavement leave, and leaves protected under applicable law (such as FMLA). These absences will not be counted against attendance records.`,
  },
];

export default function EmployeeHandbookGenerator() {
  const [companyName, setCompanyName] = useState("");
  const [state, setState] = useState("");
  const [selectedPolicies, setSelectedPolicies] = useState<Set<string>>(
    new Set(["welcome", "at-will", "eeo", "anti-harassment", "pto", "confidentiality", "termination"])
  );
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function togglePolicy(key: string) {
    const next = new Set(selectedPolicies);
    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
    }
    setSelectedPolicies(next);
  }

  function selectAll() {
    setSelectedPolicies(new Set(POLICIES.map((p) => p.key)));
  }

  function selectNone() {
    setSelectedPolicies(new Set());
  }

  const company = companyName || "[Company Name]";
  const stateVal = state || "[State]";

  const handbookSections = POLICIES.filter((p) => selectedPolicies.has(p.key)).map((p) =>
    p.generate(company, stateVal)
  );

  const fullHandbook = handbookSections.join("\n\n" + "=".repeat(60) + "\n\n");

  function handleCopy() {
    navigator.clipboard.writeText(fullHandbook).then(() => {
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
        <h1 className="text-3xl font-bold mb-2">Free Employee Handbook Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a customized employee handbook for your small business. Select the policies
          you need, enter your company name, and get a ready-to-use document.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Company Info</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Inc."
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option value="">Select a state...</option>
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Policies to Include</legend>
            <div className="flex gap-3 mb-3">
              <button onClick={selectAll} className="text-xs text-[var(--accent)] hover:underline">
                Select All
              </button>
              <button onClick={selectNone} className="text-xs text-[var(--accent)] hover:underline">
                Clear All
              </button>
            </div>
            <div className="space-y-2">
              {POLICIES.map((policy) => (
                <label key={policy.key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedPolicies.has(policy.key)}
                    onChange={() => togglePolicy(policy.key)}
                    className="accent-[var(--accent)]"
                  />
                  <span className="text-sm">{policy.label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-[var(--muted)] mt-3">
              {selectedPolicies.size} of {POLICIES.length} policies selected
            </p>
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

          <div className="border border-amber-300 bg-amber-50 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium mb-1">Disclaimer</p>
            <p className="text-xs text-amber-700">
              This handbook generator provides general template text for informational purposes
              only and does not constitute legal advice. Employment laws vary by state and
              locality. You should have a qualified employment attorney review your handbook
              before distributing it to employees.
            </p>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2 no-print">Handbook Preview</h2>
            <div className="border border-[var(--border)] rounded-lg p-8 bg-white text-black max-h-[80vh] overflow-y-auto print-area">
              {selectedPolicies.size === 0 ? (
                <p className="text-gray-400 text-center py-12">
                  Select policies from the left to generate your handbook.
                </p>
              ) : (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold">{company}</h2>
                    <h3 className="text-lg text-gray-600 mt-1">Employee Handbook</h3>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">Table of Contents</h4>
                    <ol className="list-decimal list-inside text-sm space-y-1">
                      {POLICIES.filter((p) => selectedPolicies.has(p.key)).map((p) => (
                        <li key={p.key}>{p.label}</li>
                      ))}
                    </ol>
                  </div>

                  <hr className="my-6 border-gray-300" />

                  {POLICIES.filter((p) => selectedPolicies.has(p.key)).map((p, i) => (
                    <div key={p.key} className={i > 0 ? "mt-8 pt-6 border-t border-gray-200" : ""}>
                      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                        {p.generate(company, stateVal)}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          Why Every Small Business Needs an Employee Handbook
        </h2>
        <p className="text-[var(--muted)] mb-4">
          An employee handbook is one of the most important documents a small business can create.
          It sets clear expectations, communicates company policies, and provides a reference that
          both employers and employees can rely on. Even businesses with just a handful of employees
          benefit from having written policies in place. Without a handbook, you risk inconsistent
          enforcement of rules, misunderstandings about benefits and expectations, and potential
          legal liability.
        </p>
        <h3 className="text-lg font-semibold mb-2">Legal Protection for Your Business</h3>
        <p className="text-[var(--muted)] mb-4">
          A well-drafted employee handbook provides important legal protections. It demonstrates
          that employees were informed about workplace policies, anti-harassment procedures, and
          at-will employment status. In the event of a dispute or lawsuit, having documented
          policies that were distributed to employees can be a critical defense. Many employment
          attorneys consider a handbook essential risk management for businesses of any size.
        </p>
        <h3 className="text-lg font-semibold mb-2">What Policies Should You Include?</h3>
        <p className="text-[var(--muted)] mb-4">
          At minimum, most small business handbooks should include an at-will employment statement,
          equal employment opportunity policy, anti-harassment policy, PTO and leave policies,
          confidentiality expectations, and termination procedures. Depending on your industry and
          workforce, you may also want to include remote work guidelines, social media policies,
          dress code expectations, and workplace safety procedures. The key is to tailor the
          handbook to your specific business needs while covering legally required disclosures
          for your state.
        </p>
        <h3 className="text-lg font-semibold mb-2">Keeping Your Handbook Current</h3>
        <p className="text-[var(--muted)] mb-4">
          Employment laws change regularly at the federal, state, and local levels. Review your
          employee handbook at least once a year to ensure it reflects current laws and company
          practices. When you make updates, distribute the revised version to all employees and
          have them acknowledge receipt. This ongoing maintenance is an essential part of responsible
          business management and helps prevent costly compliance issues.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Make It Readable, Not Legal-Heavy", text: "Your handbook should be something employees actually read. Use clear headings, short paragraphs, and plain language. Save the dense legal language for standalone policy documents." },
            { title: "Include an At-Will Disclaimer", text: "If your state recognizes at-will employment, state clearly that the handbook is not a contract and does not guarantee employment. Have an attorney review this language." },
            { title: "Cover Required Federal and State Policies", text: "FMLA, ADA, EEO, sexual harassment, and workplace safety are legally required disclosures. Missing these creates significant liability even for small employers." },
            { title: "Get a Signed Acknowledgment", text: "Have every employee sign an acknowledgment page confirming they received and read the handbook. Store these signatures in personnel files." },
            { title: "Review and Update Annually", text: "Employment laws change frequently. Review your handbook at least once a year and redistribute it whenever significant policies change." },
            { title: "Include Your Company Culture", text: "Beyond policies, describe your mission, values, and workplace norms. This sets expectations for new hires and reinforces culture for existing staff." },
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
            { step: "Enter your company information", desc: "Provide your business name, industry, number of employees, and state of operation. This determines which policies are legally required." },
            { step: "Select handbook sections", desc: "Choose which sections to include: welcome and culture, employment policies, compensation, benefits, conduct, safety, and legal disclaimers." },
            { step: "Customize policy details", desc: "Fill in specifics like PTO days, work hours, dress code, remote work policies, and disciplinary procedures that match your actual practices." },
            { step: "Generate the handbook", desc: "The tool creates a professionally formatted document with all selected sections. Review each section carefully for accuracy." },
            { step: "Have it reviewed and distribute", desc: "Have an employment attorney review the final document, then distribute to all employees and collect signed acknowledgment pages." },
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
              q: "Does my small business really need an employee handbook?",
              a: "Yes, even businesses with just one or two employees benefit from having a written handbook. An employee handbook sets clear expectations, communicates company policies consistently, and provides legal protection in case of disputes. It demonstrates that employees were informed about workplace rules, anti-harassment policies, and at-will employment status, which can be critical if a situation ever escalates to a legal claim."
            },
            {
              q: "What policies are legally required in an employee handbook?",
              a: "Requirements vary by state and company size, but most businesses should include at-will employment disclosures, equal employment opportunity statements, anti-harassment policies, FMLA leave information (for 50+ employees), and workers compensation details. Some states require specific policies such as paid sick leave, domestic violence leave, or pregnancy accommodation. Consult an employment attorney familiar with your state to ensure compliance."
            },
            {
              q: "How often should I update my employee handbook?",
              a: "Review and update your employee handbook at least once per year. Employment laws change frequently at the federal, state, and local levels, and your handbook must reflect current regulations. Additionally, update the handbook whenever you change company policies, add new benefits, or modify work arrangements. Always have employees acknowledge receipt of the updated version in writing."
            },
            {
              q: "Can I use this generated handbook as-is for my business?",
              a: "This tool generates a solid starting template that covers the most common policy areas. However, you should customize the content to match your specific business practices and have an employment attorney review the final document before distributing it. Employment laws vary significantly by state and locality, and a legal review ensures your handbook complies with all applicable regulations."
            },
            {
              q: "Should my handbook include a remote work policy?",
              a: "If any of your employees work remotely, even occasionally, including a remote work policy is strongly recommended. A good remote work policy covers eligibility requirements, core working hours expectations, communication standards, equipment and internet responsibilities, data security requirements, and performance expectations. Clear remote work guidelines prevent misunderstandings and ensure consistent treatment of all employees."
            },
            {
              q: "How do I distribute the handbook to employees?",
              a: "The most common approach is to provide the handbook during onboarding and have new employees sign an acknowledgment form confirming they received and read it. For existing employees, distribute updated versions via email or your HR platform and collect signed acknowledgments. Store these acknowledgments in personnel files. Many businesses now use digital handbooks that employees can access anytime through a company portal."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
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

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://gusto.com"
        label="Manage HR, Payroll & Benefits with Gusto"
        description="Gusto helps small businesses onboard employees, manage handbooks, run payroll, and administer benefits all in one platform."
        sponsored
      />
    </div>
  );
}
