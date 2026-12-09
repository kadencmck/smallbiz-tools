import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Paycheck Calculator - Estimate Take-Home Pay After Taxes",
  description:
    "Estimate your take-home pay after federal and state taxes, deductions, and withholdings. Free paycheck calculator for employees and employers. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
