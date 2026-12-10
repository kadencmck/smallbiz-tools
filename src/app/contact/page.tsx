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
          you. Use the form below or email us directly.
        </p>

        <div className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] mb-8">
          <p className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Email:</strong>{" "}
            <a
              href="mailto:hello@smallbiztools.com"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@smallbiztools.com
            </a>
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-1.5"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1.5"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full px-3 py-2 rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-y"
              placeholder="Tell us what's on your mind — feedback, tool requests, bug reports, anything."
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-md bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] transition-colors"
          >
            Send Message
          </button>

          <p className="text-sm text-[var(--muted)]">
            This form is not yet connected to a backend. For now, please email
            us directly at{" "}
            <a
              href="mailto:hello@smallbiztools.com"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
            >
              hello@smallbiztools.com
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
