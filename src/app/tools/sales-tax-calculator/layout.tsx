import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Sales Tax Calculator - Calculate Tax Amount & Total Price",
  description:
    "Calculate sales tax instantly. Enter price and tax rate to find tax amount and total cost. Works for any US state tax rate. Free tool, no signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
