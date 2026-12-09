import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Business Loan Calculator - Estimate Monthly Payments",
  description:
    "Calculate business loan payments, total interest, and amortization schedule. Compare loan terms and rates to find the best option. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
