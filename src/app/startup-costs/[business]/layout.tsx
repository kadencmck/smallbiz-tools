import type { Metadata } from "next";
import { getBusinessBySlug, startupBusinesses, formatCurrency } from "@/data/startup-costs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ business: string }>;
}): Promise<Metadata> {
  const { business: slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    return {
      title: "Business Not Found",
    };
  }

  return {
    title: `How Much Does It Cost to Start a ${business.name}? (2026 Guide)`,
    description: `Starting a ${business.name.toLowerCase()} costs between ${formatCurrency(business.lowCost)} and ${formatCurrency(business.highCost)}. See the full cost breakdown, tips for reducing startup costs, and financing options.`,
    openGraph: {
      title: `How Much Does It Cost to Start a ${business.name}? (2026 Guide)`,
      description: `Starting a ${business.name.toLowerCase()} costs between ${formatCurrency(business.lowCost)} and ${formatCurrency(business.highCost)}. Full cost breakdown and tips inside.`,
      type: "article",
    },
  };
}

export function generateStaticParams() {
  return startupBusinesses.map((business) => ({
    business: business.slug,
  }));
}

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
