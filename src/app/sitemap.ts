import type { MetadataRoute } from "next";
import { industries } from "@/data/industries";

const BASE_URL = "https://smallbiz-tools.vercel.app";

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
    ...toolPages,
    ...industryPages,
  ];
}
