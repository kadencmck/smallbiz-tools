import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Break-Even Calculator - Find Your Break-Even Point",
  description:
    "Calculate your break-even point in units and revenue. Enter fixed costs, variable costs, and price to see when you turn profitable. Free, no signup needed.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
