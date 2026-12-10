import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";
import { startupBusinesses } from "@/data/startup-costs";

const BASE_URL = "https://smallbiz-tools.vercel.app";

const blogPosts = [
  "how-to-calculate-profit-margin",
  "how-to-create-an-invoice",
  "how-much-does-it-cost-to-start-a-business",
  "markup-vs-margin",
  "how-to-write-a-job-description",
  "small-business-tax-guide",
  "how-to-price-your-products",
  "do-you-need-an-nda",
  "break-even-analysis-guide",
  "email-marketing-subject-lines",
];

const tools = [
  "invoice-generator",
  "profit-margin-calculator",
  "receipt-maker",
  "markup-calculator",
  "break-even-calculator",
  "sales-tax-calculator",
  "hourly-to-salary-calculator",
  "business-loan-calculator",
  "roi-calculator",
  "tip-calculator",
  "percentage-calculator",
  "paycheck-calculator",
  "business-name-generator",
  "meeting-cost-calculator",
  "email-subject-line-tester",
  "job-description-generator",
  "offer-letter-generator",
  "privacy-policy-generator",
  "terms-of-service-generator",
  "nda-generator",
  "contract-generator",
  "proposal-generator",
  "expense-report-generator",
  "employee-handbook-generator",
  "business-plan-generator",
  "cash-flow-forecast",
  "freelance-rate-calculator",
  "business-structure-comparison",
  "qr-code-generator",
  "color-palette-generator",
  "social-media-bio-generator",
  "logo-text-generator",
  "w9-form-generator",
  "tax-deduction-checklist",
  "domain-name-checker",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}/tools/${tool}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${BASE_URL}/profit-margins/${industry.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const startupCostPages: MetadataRoute.Sitemap = startupBusinesses.map((business) => ({
    url: `${BASE_URL}/startup-costs/${business.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/tools`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/profit-margins`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/startup-costs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    ...toolPages,
    ...industryPages,
    ...startupCostPages,
    ...blogPages,
  ];
}
