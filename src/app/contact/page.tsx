import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - SmallBiz Tools",
  description:
    "Get in touch with the SmallBiz Tools team. Send us feedback, suggest a new tool, or report an issue.",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <div className="space-y-6 text-[var(--foreground)] leading-relaxed">
        <p className="text-lg">
          Have a question, suggestion, or feedback? We&apos;d love to hear from
          you.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href="mailto:hello@smallbiztools.com"
            className="block p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
          >
            <h2 className="font-semibold mb-1">Email Us</h2>
            <p className="text-[var(--accent)]">hello@smallbiztools.com</p>
            <p className="text-sm text-[var(--muted)] mt-2">
              General questions, partnerships, or feedback.
            </p>
          </a>

          <a
            href="mailto:hello@smallbiztools.com?subject=Bug%20Report"
            className="block p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
          >
            <h2 className="font-semibold mb-1">Report a Bug</h2>
            <p className="text-[var(--accent)]">hello@smallbiztools.com</p>
            <p className="text-sm text-[var(--muted)] mt-2">
              Found something broken? Let us know and we&apos;ll fix it.
            </p>
          </a>
        </div>

        <div className="p-6 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
          <h2 className="font-semibold mb-2">Request a Tool</h2>
          <p className="text-[var(--muted)]">
            Is there a free tool you wish existed? Email us at{" "}
            <a
              href="mailto:hello@smallbiztools.com?subject=Tool%20Request"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@smallbiztools.com
            </a>{" "}
            with your idea and we&apos;ll consider building it. We&apos;re always adding new tools based on what small business owners actually need.
          </p>
        </div>

        <div className="text-sm text-[var(--muted)]">
          <p>We typically respond within 1-2 business days.</p>
        </div>
      </div>
    </div>
  );
}
