import type { Metadata } from "next";
import { getIndustryBySlug, industries } from "@/data/industries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return {
      title: "Industry Not Found",
    };
  }

  return {
    title: `${industry.name} Profit Margin: Average Margins & Benchmarks`,
    description: `The average ${industry.name.toLowerCase()} profit margin is ${industry.avgMargin}%. ${industry.description} Learn how to improve your margins with industry-specific tips and benchmarks.`,
    openGraph: {
      title: `${industry.name} Profit Margin: Average Margins & Benchmarks`,
      description: `The average ${industry.name.toLowerCase()} profit margin is ${industry.avgMargin}%. Learn industry benchmarks and tips to improve profitability.`,
      type: "article",
    },
  };
}

export function generateStaticParams() {
  return industries.map((industry) => ({
    industry: industry.slug,
  }));
}

export default function IndustryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
