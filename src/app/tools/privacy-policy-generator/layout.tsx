import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Privacy Policy Generator - Create a Privacy Policy Fast",
  description:
    "Generate a customized privacy policy for your website or app. Covers data collection, cookies, and GDPR basics. Free and easy to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
