import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free ROI Calculator - Calculate Return on Investment",
  description:
    "Calculate return on investment quickly. Enter initial cost and returns to find ROI percentage and net profit. Free tool for business decisions. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
