import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Hourly to Salary Calculator - Convert Wages to Annual Pay",
  description:
    "Convert hourly wages to annual salary and vice versa. Factor in hours per week and weeks per year. Free calculator for employers and job seekers alike.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
