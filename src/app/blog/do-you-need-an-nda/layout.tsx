import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Do You Need an NDA? When and How to Use Non-Disclosure Agreements",
  description:
    "Learn when NDAs are necessary, the difference between mutual and one-way NDAs, what to include, and common mistakes to avoid.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
