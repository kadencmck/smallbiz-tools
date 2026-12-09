import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free NDA Generator - Create Non-Disclosure Agreements Online",
  description:
    "Generate a customized non-disclosure agreement in minutes. Choose mutual or one-way NDA, set terms, and download as PDF. Free for businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
