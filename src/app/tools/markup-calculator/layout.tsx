import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Markup Calculator - Calculate Price Markup & Selling Price",
  description:
    "Calculate markup percentage and selling price instantly. Convert between markup and margin. Free tool for retailers and wholesalers. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
