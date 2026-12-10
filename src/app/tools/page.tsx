import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Free Business Tools",
  description:
    "Browse all free online tools for small business owners. Invoice generators, calculators, templates, and more. No signup required.",
};

const tools = [
  { name: "Invoice Generator", description: "Create professional invoices in seconds. Download as PDF.", href: "/tools/invoice-generator", category: "Finance" },
  { name: "Profit Margin Calculator", description: "Calculate gross, operating, and net profit margins for any business.", href: "/tools/profit-margin-calculator", category: "Finance" },
  { name: "Receipt Maker", description: "Generate itemized receipts for your business. Print or save as PDF.", href: "/tools/receipt-maker", category: "Finance" },
  { name: "Markup Calculator", description: "Calculate markup, margin, and selling price from your cost.", href: "/tools/markup-calculator", category: "Finance" },
  { name: "Break-Even Calculator", description: "Find out how many units you need to sell to cover your costs.", href: "/tools/break-even-calculator", category: "Finance" },
  { name: "Sales Tax Calculator", description: "Calculate sales tax for any US state. Tax-inclusive and tax-exclusive modes.", href: "/tools/sales-tax-calculator", category: "Finance" },
  { name: "Hourly to Salary Calculator", description: "Convert between hourly wages and annual salary with overtime.", href: "/tools/hourly-to-salary-calculator", category: "Finance" },
  { name: "Business Loan Calculator", description: "Calculate monthly payments, total interest, and amortization schedules.", href: "/tools/business-loan-calculator", category: "Finance" },
  { name: "ROI Calculator", description: "Calculate return on investment and compare multiple investments.", href: "/tools/roi-calculator", category: "Finance" },
  { name: "Tip Calculator", description: "Calculate tips and split bills between any number of people.", href: "/tools/tip-calculator", category: "Finance" },
  { name: "Percentage Calculator", description: "Calculate percentages, percentage changes, and reverse percentages.", href: "/tools/percentage-calculator", category: "Finance" },
  { name: "Paycheck Calculator", description: "Estimate your take-home pay after federal and state taxes.", href: "/tools/paycheck-calculator", category: "Finance" },
  { name: "Business Name Generator", description: "Generate creative business name ideas for any industry.", href: "/tools/business-name-generator", category: "Business" },
  { name: "Meeting Cost Calculator", description: "Find out how much your meetings actually cost per minute.", href: "/tools/meeting-cost-calculator", category: "Business" },
  { name: "Email Subject Line Tester", description: "Score and optimize your email subject lines before you send.", href: "/tools/email-subject-line-tester", category: "Marketing" },
  { name: "Job Description Generator", description: "Create professional job descriptions with the right structure.", href: "/tools/job-description-generator", category: "HR" },
  { name: "Offer Letter Generator", description: "Generate professional offer letters for new hires.", href: "/tools/offer-letter-generator", category: "HR" },
  { name: "Privacy Policy Generator", description: "Create a privacy policy for your website. GDPR and CCPA aware.", href: "/tools/privacy-policy-generator", category: "Legal" },
  { name: "Terms of Service Generator", description: "Generate terms of service for SaaS, e-commerce, or content sites.", href: "/tools/terms-of-service-generator", category: "Legal" },
  { name: "NDA Generator", description: "Create non-disclosure agreements. Mutual or one-way.", href: "/tools/nda-generator", category: "Legal" },
  { name: "Contract Generator", description: "Generate service agreements, freelance contracts, and consulting agreements.", href: "/tools/contract-generator", category: "Legal" },
  { name: "Proposal Generator", description: "Create professional project proposals and estimates. Download as PDF.", href: "/tools/proposal-generator", category: "Business" },
  { name: "Expense Report Generator", description: "Build expense reports with categories, totals, and print-ready layout.", href: "/tools/expense-report-generator", category: "Finance" },
  { name: "Employee Handbook Generator", description: "Generate a customized employee handbook with policies you choose.", href: "/tools/employee-handbook-generator", category: "HR" },
  { name: "Business Plan Generator", description: "Create a structured business plan outline tailored to your business.", href: "/tools/business-plan-generator", category: "Business" },
  { name: "Cash Flow Forecast", description: "Project your monthly cash flow for 12 months and find your runway.", href: "/tools/cash-flow-forecast", category: "Finance" },
  { name: "Freelance Rate Calculator", description: "Calculate your ideal hourly, daily, and project rates as a freelancer.", href: "/tools/freelance-rate-calculator", category: "Finance" },
  { name: "Business Structure Comparison", description: "Compare LLC, S-Corp, C-Corp, and sole proprietorship side by side.", href: "/tools/business-structure-comparison", category: "Business" },
  { name: "QR Code Generator", description: "Generate QR codes for URLs, text, email, phone, and WiFi.", href: "/tools/qr-code-generator", category: "Marketing" },
  { name: "Color Palette Generator", description: "Generate brand color palettes from a single base color.", href: "/tools/color-palette-generator", category: "Marketing" },
  { name: "Social Media Bio Generator", description: "Create optimized bios for Instagram, LinkedIn, Twitter, and more.", href: "/tools/social-media-bio-generator", category: "Marketing" },
  { name: "Employee Schedule Maker", description: "Build weekly work schedules for your team. Assign shifts, track hours, and print.", href: "/tools/logo-text-generator", category: "HR" },
  { name: "W-9 Form Generator", description: "Fill out and print a W-9 form for contractors and vendors.", href: "/tools/w9-form-generator", category: "Finance" },
  { name: "Tax Deduction Checklist", description: "Interactive checklist of tax deductions by business type.", href: "/tools/tax-deduction-checklist", category: "Finance" },
  { name: "Domain Name Checker", description: "Find available domain names and get suggestions for your brand.", href: "/tools/domain-name-checker", category: "Business" },
];

export default function ToolsIndex() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">All Free Business Tools</h1>
      <p className="text-[var(--muted)] mb-8">
        Every tool is free, works instantly in your browser, and requires no
        signup.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="block border border-[var(--border)] rounded-lg p-6 hover:border-[var(--accent)] hover:shadow-sm transition-all"
          >
            <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
              {tool.category}
            </span>
            <h2 className="text-lg font-semibold mt-2">{tool.name}</h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
