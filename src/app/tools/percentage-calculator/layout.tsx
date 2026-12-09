import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Percentage Calculator - Calculate Percentages Instantly",
  description:
    "Calculate percentages, percentage change, and percentage difference instantly. Solve any percentage problem with our free, easy-to-use calculator tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
