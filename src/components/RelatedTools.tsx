import Link from "next/link";

const toolInfo: Record<string, { name: string; description: string }> = {
  "invoice-generator": {
    name: "Invoice Generator",
    description: "Create professional invoices and download as PDF.",
  },
  "profit-margin-calculator": {
    name: "Profit Margin Calculator",
    description: "Calculate gross and net profit margins instantly.",
  },
  "receipt-maker": {
    name: "Receipt Maker",
    description: "Generate and download professional receipts.",
  },
  "markup-calculator": {
    name: "Markup Calculator",
    description: "Calculate price markup and selling price.",
  },
  "break-even-calculator": {
    name: "Break-Even Calculator",
    description: "Find your break-even point in units and revenue.",
  },
  "sales-tax-calculator": {
    name: "Sales Tax Calculator",
    description: "Calculate sales tax amount and total price.",
  },
  "hourly-to-salary-calculator": {
    name: "Hourly to Salary Calculator",
    description: "Convert hourly wages to annual salary and back.",
  },
  "business-loan-calculator": {
    name: "Business Loan Calculator",
    description: "Estimate monthly loan payments and total interest.",
  },
  "roi-calculator": {
    name: "ROI Calculator",
    description: "Calculate return on investment and net profit.",
  },
  "tip-calculator": {
    name: "Tip Calculator",
    description: "Calculate tips and split bills between people.",
  },
  "percentage-calculator": {
    name: "Percentage Calculator",
    description: "Solve any percentage problem instantly.",
  },
  "paycheck-calculator": {
    name: "Paycheck Calculator",
    description: "Estimate take-home pay after taxes and deductions.",
  },
  "business-name-generator": {
    name: "Business Name Generator",
    description: "Get creative, brandable business name ideas.",
  },
  "meeting-cost-calculator": {
    name: "Meeting Cost Calculator",
    description: "See the true cost of meetings by attendee salary.",
  },
  "email-subject-line-tester": {
    name: "Email Subject Line Tester",
    description: "Score and optimize email subject lines.",
  },
  "job-description-generator": {
    name: "Job Description Generator",
    description: "Create professional job postings in seconds.",
  },
  "offer-letter-generator": {
    name: "Offer Letter Generator",
    description: "Generate professional job offer letters instantly.",
  },
  "privacy-policy-generator": {
    name: "Privacy Policy Generator",
    description: "Create a customized privacy policy for your site.",
  },
  "terms-of-service-generator": {
    name: "Terms of Service Generator",
    description: "Generate terms of service for your website or app.",
  },
  "nda-generator": {
    name: "NDA Generator",
    description: "Create non-disclosure agreements online.",
  },
  "contract-generator": {
    name: "Contract Generator",
    description: "Generate service agreements and freelance contracts.",
  },
  "proposal-generator": {
    name: "Proposal Generator",
    description: "Create professional project proposals and estimates.",
  },
  "expense-report-generator": {
    name: "Expense Report Generator",
    description: "Build categorized expense reports for your business.",
  },
  "employee-handbook-generator": {
    name: "Employee Handbook Generator",
    description: "Generate a customized employee handbook.",
  },
  "business-plan-generator": {
    name: "Business Plan Generator",
    description: "Generate a complete business plan outline in minutes.",
  },
  "cash-flow-forecast": {
    name: "Cash Flow Forecast",
    description: "Project your 12-month cash flow with visual charts.",
  },
  "freelance-rate-calculator": {
    name: "Freelance Rate Calculator",
    description: "Calculate your ideal freelance hourly rate.",
  },
  "business-structure-comparison": {
    name: "Business Structure Comparison",
    description: "Compare LLC, S-Corp, C-Corp and find your best fit.",
  },
  "qr-code-generator": {
    name: "QR Code Generator",
    description: "Generate QR codes for URLs, text, and more.",
  },
  "color-palette-generator": {
    name: "Color Palette Generator",
    description: "Generate brand color palettes from one color.",
  },
  "social-media-bio-generator": {
    name: "Social Media Bio Generator",
    description: "Create optimized bios for every platform.",
  },
  "logo-text-generator": {
    name: "Employee Schedule Maker",
    description: "Build weekly work schedules and assign shifts.",
  },
  "employee-schedule-maker": {
    name: "Employee Schedule Maker",
    description: "Build weekly work schedules and assign shifts.",
  },
  "w9-form-generator": {
    name: "W-9 Form Generator",
    description: "Fill out and print W-9 forms for contractors.",
  },
  "tax-deduction-checklist": {
    name: "Tax Deduction Checklist",
    description: "Interactive tax deduction checklist by business type.",
  },
  "domain-name-checker": {
    name: "Domain Name Checker",
    description: "Find and check domain names for your brand.",
  },
};

const relatedMap: Record<string, string[]> = {
  "invoice-generator": ["receipt-maker", "profit-margin-calculator", "sales-tax-calculator"],
  "profit-margin-calculator": ["markup-calculator", "break-even-calculator", "roi-calculator"],
  "receipt-maker": ["invoice-generator", "sales-tax-calculator", "tip-calculator"],
  "markup-calculator": ["profit-margin-calculator", "break-even-calculator", "percentage-calculator"],
  "break-even-calculator": ["profit-margin-calculator", "markup-calculator", "roi-calculator"],
  "sales-tax-calculator": ["tip-calculator", "invoice-generator", "percentage-calculator"],
  "hourly-to-salary-calculator": ["paycheck-calculator", "meeting-cost-calculator", "percentage-calculator"],
  "business-loan-calculator": ["roi-calculator", "break-even-calculator", "percentage-calculator"],
  "roi-calculator": ["profit-margin-calculator", "business-loan-calculator", "break-even-calculator"],
  "tip-calculator": ["sales-tax-calculator", "percentage-calculator", "receipt-maker"],
  "percentage-calculator": ["markup-calculator", "roi-calculator", "tip-calculator"],
  "paycheck-calculator": ["hourly-to-salary-calculator", "sales-tax-calculator", "percentage-calculator"],
  "business-name-generator": ["job-description-generator", "privacy-policy-generator", "nda-generator"],
  "meeting-cost-calculator": ["hourly-to-salary-calculator", "roi-calculator", "paycheck-calculator"],
  "email-subject-line-tester": ["business-name-generator", "job-description-generator", "privacy-policy-generator"],
  "job-description-generator": ["offer-letter-generator", "nda-generator", "business-name-generator"],
  "offer-letter-generator": ["job-description-generator", "nda-generator", "paycheck-calculator"],
  "privacy-policy-generator": ["terms-of-service-generator", "nda-generator", "business-name-generator"],
  "terms-of-service-generator": ["privacy-policy-generator", "nda-generator", "invoice-generator"],
  "nda-generator": ["terms-of-service-generator", "privacy-policy-generator", "contract-generator"],
  "contract-generator": ["nda-generator", "proposal-generator", "terms-of-service-generator"],
  "proposal-generator": ["invoice-generator", "contract-generator", "freelance-rate-calculator"],
  "expense-report-generator": ["receipt-maker", "invoice-generator", "tax-deduction-checklist"],
  "employee-handbook-generator": ["offer-letter-generator", "job-description-generator", "privacy-policy-generator"],
  "business-plan-generator": ["business-structure-comparison", "cash-flow-forecast", "break-even-calculator"],
  "cash-flow-forecast": ["business-plan-generator", "break-even-calculator", "profit-margin-calculator"],
  "freelance-rate-calculator": ["hourly-to-salary-calculator", "proposal-generator", "invoice-generator"],
  "business-structure-comparison": ["business-plan-generator", "tax-deduction-checklist", "business-name-generator"],
  "qr-code-generator": ["color-palette-generator", "social-media-bio-generator", "business-name-generator"],
  "color-palette-generator": ["qr-code-generator", "social-media-bio-generator", "business-name-generator"],
  "social-media-bio-generator": ["email-subject-line-tester", "business-name-generator", "color-palette-generator"],
  "employee-schedule-maker": ["paycheck-calculator", "meeting-cost-calculator", "employee-handbook-generator"],
  "w9-form-generator": ["invoice-generator", "contract-generator", "tax-deduction-checklist"],
  "tax-deduction-checklist": ["w9-form-generator", "paycheck-calculator", "expense-report-generator"],
  "domain-name-checker": ["business-name-generator", "social-media-bio-generator", "qr-code-generator"],
};

export default function RelatedTools({ currentSlug }: { currentSlug: string }) {
  const slugs = relatedMap[currentSlug];
  if (!slugs || slugs.length === 0) return null;

  return (
    <section className="no-print" style={{ marginTop: "3rem" }}>
      <h2
        style={{
          fontSize: "1.25rem",
          fontWeight: 700,
          marginBottom: "1rem",
        }}
      >
        Related Tools
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
        }}
      >
        {slugs.map((slug) => {
          const tool = toolInfo[slug];
          if (!tool) return null;
          return (
            <Link
              key={slug}
              href={`/tools/${slug}`}
              className="block border border-[var(--border)] rounded-lg p-5 no-underline text-inherit transition-colors hover:border-[var(--accent)]"
            >
              <h3
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  marginBottom: "0.375rem",
                  color: "var(--accent)",
                }}
              >
                {tool.name}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {tool.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
