import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Invoice Generator - Create & Download PDF Invoices",
  description:
    "Create professional invoices for free. Add line items, tax, notes, and download as PDF. No signup required. Perfect for freelancers and small businesses.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
