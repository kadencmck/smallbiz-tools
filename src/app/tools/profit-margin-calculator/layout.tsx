import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Profit Margin Calculator - Calculate Gross & Net Margins",
  description:
    "Calculate profit margins instantly with our free tool. Find gross margin, net margin, and markup percentages. Essential for pricing and business planning.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
