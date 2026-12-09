import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Receipt Maker - Generate & Download Professional Receipts",
  description:
    "Create professional receipts for free. Add items, taxes, and payment details, then download as PDF. No signup required. Ideal for small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
