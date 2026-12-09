import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Meeting Cost Calculator - See the True Cost of Meetings",
  description:
    "Calculate the real cost of meetings based on attendees, salaries, and duration. Identify expensive meetings and boost team productivity. Free, no signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
