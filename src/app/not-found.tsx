import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found - SmallBiz Tools",
  description: "The page you're looking for doesn't exist. Browse our free business tools or return to the homepage.",
};

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h1 className="text-6xl font-bold text-[var(--muted)] mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Try one of the links below to find what you need.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-md bg-[var(--accent)] text-white font-medium hover:bg-[var(--accent-hover)] transition-colors"
        >
          Go to Homepage
        </Link>
        <Link
          href="/tools"
          className="px-6 py-2.5 rounded-md border border-[var(--border)] text-[var(--foreground)] font-medium hover:bg-[var(--surface)] transition-colors"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
