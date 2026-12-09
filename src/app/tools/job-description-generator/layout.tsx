import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Job Description Generator - Create Professional Job Posts",
  description:
    "Generate professional job descriptions in seconds. Enter role details to get a complete, well-structured job posting. Free for small businesses. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
