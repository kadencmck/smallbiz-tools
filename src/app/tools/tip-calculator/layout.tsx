import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Tip Calculator - Calculate Tips & Split Bills Easily",
  description:
    "Calculate tips and split bills between multiple people. Choose tip percentage or enter a custom amount. Free and simple to use. No signup required.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
