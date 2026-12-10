import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About SmallBiz Tools - Free Online Tools for Small Business",
  description:
    "SmallBiz Tools provides free online tools for small business owners. No signup, no credit card. Built to help entrepreneurs save time and money.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">About SmallBiz Tools</h1>

      <div className="space-y-6 text-[var(--foreground)] leading-relaxed">
        <p className="text-lg">
          SmallBiz Tools is a collection of free online tools built specifically
          for small business owners, freelancers, and entrepreneurs. Every tool
          on this site is completely free to use — no signup, no credit card, no
          hidden fees.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Why We Built This</h2>
        <p>
          Running a small business means wearing a dozen hats at once. You
          shouldn&apos;t have to pay for expensive software just to calculate
          your profit margins, generate an invoice, or draft a basic contract.
          We believe the essential tools every business needs should be
          accessible to everyone, regardless of budget.
        </p>

        <h2 className="text-2xl font-semibold mt-8">What We Offer</h2>
        <p>
          Our growing library includes over 35 free tools across finance,
          legal, HR, marketing, and general business operations:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-[var(--muted)]">
          <li>
            <strong className="text-[var(--foreground)]">Finance tools</strong>{" "}
            — Invoice generator, profit margin calculator, break-even analysis,
            cash flow forecasting, and more
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Legal tools</strong>{" "}
            — Privacy policy generator, terms of service generator, NDA
            generator, and contract templates
          </li>
          <li>
            <strong className="text-[var(--foreground)]">HR tools</strong> — Job
            description generator, offer letter generator, employee handbook
            builder
          </li>
          <li>
            <strong className="text-[var(--foreground)]">Marketing tools</strong>{" "}
            — QR code generator, color palette generator, social media bio
            creator, and email subject line tester
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">Our Approach</h2>
        <p>
          We keep things simple. Every tool works right in your browser — no
          downloads, no accounts, no data stored on our servers. Your information
          stays on your device. We make money through non-intrusive advertising,
          which lets us keep everything free for you.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Always Improving</h2>
        <p>
          We regularly add new tools and improve existing ones based on what
          small business owners actually need. If there&apos;s a tool you wish
          existed, we&apos;d love to hear about it on our{" "}
          <Link
            href="/contact"
            className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
          >
            contact page
          </Link>
          .
        </p>

        <div className="mt-10 p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
          <p className="text-center text-[var(--muted)]">
            Ready to get started?{" "}
            <Link
              href="/tools"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline font-medium"
            >
              Browse all tools
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
