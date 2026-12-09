import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Small Business Blog - Tips, Guides & Resources",
  description:
    "Practical guides and tips for small business owners. Learn about profit margins, pricing, hiring, legal documents, and more.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
