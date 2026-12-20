import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import EmailCapture from "@/components/EmailCapture";
import JsonLd from "@/components/JsonLd";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toolsforbiz.com"),
  title: {
    default: "SmallBiz Tools - Free Online Tools for Small Business Owners",
    template: "%s | SmallBiz Tools",
  },
  description:
    "Free online tools for small business owners. Invoice generator, profit margin calculator, business name generator, and more. No signup required.",
  openGraph: {
    title: "SmallBiz Tools - Free Online Tools for Small Business Owners",
    description:
      "Free online tools for small business owners. Invoice generator, profit margin calculator, business name generator, and more. No signup required.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    google: "BE_wgteCj09khl05QGf_LwM6AXH7WMzEoWDrqy3Y0As",
  },
};

function Header() {
  return (
    <header className="border-b border-[var(--border)] no-print">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          SmallBiz Tools
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[var(--muted)]">
          <Link href="/tools" className="hover:text-[var(--foreground)]">
            All Tools
          </Link>
          <Link href="/blog" className="hover:text-[var(--foreground)]">
            Blog
          </Link>
          <Suspense fallback={null}>
            <ThemeToggle />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-auto no-print">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-[var(--muted)]">
        <nav className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
          <Link href="/about" className="hover:text-[var(--foreground)]">
            About
          </Link>
          <Link href="/contact" className="hover:text-[var(--foreground)]">
            Contact
          </Link>
          <Link href="/privacy" className="hover:text-[var(--foreground)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[var(--foreground)]">
            Terms of Service
          </Link>
          <Link href="/affiliate-disclosure" className="hover:text-[var(--foreground)]">
            Affiliate Disclosure
          </Link>
        </nav>
        <p>&copy; 2026 SmallBiz Tools. All tools are free to use. No signup required.</p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
        <head>
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body className="min-h-full flex flex-col">
        <VercelAnalytics />
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "SmallBiz Tools",
            "url": "https://toolsforbiz.com",
            "description": "Free online tools for small business owners",
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        {/* Email capture hidden until Beehiiv is connected
        <div className="no-print">
          <Suspense fallback={null}>
            <EmailCapture />
          </Suspense>
        </div>
        */}
        <Footer />
        <Suspense fallback={null}>
          <CookieConsent />
        </Suspense>
      </body>
    </html>
  );
}
