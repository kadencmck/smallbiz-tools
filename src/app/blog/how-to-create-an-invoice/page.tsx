import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HowToCreateAnInvoice() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Finance
          </span>
          <span className="text-xs text-[var(--muted)]">November 25, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          How to Create a Professional Invoice (Free Template + Guide)
        </h1>
        <p className="text-lg text-[var(--muted)]">
          A well-crafted invoice does more than request payment. It reinforces
          your professionalism, reduces payment delays, and keeps your books clean.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Invoicing is one of those business tasks that seems simple until you
          actually sit down to do it. What information is required? How do you
          number them? What payment terms should you use? Should you charge late
          fees?
        </p>
        <p>
          Whether you are a freelancer sending your first invoice or a growing
          business that needs to standardize your billing process, this guide
          covers everything. And when you are ready, you can use our{" "}
          <Link href="/tools/invoice-generator" className="text-[var(--accent)] underline">
            free invoice generator
          </Link>{" "}
          to create professional invoices in seconds.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What to Include on Every Invoice
        </h2>
        <p>
          A complete invoice should include the following elements. Missing any
          of these can delay payment or create accounting headaches.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          1. Your Business Information
        </h3>
        <p>
          Include your business name (or your legal name if you are a sole
          proprietor), address, phone number, and email. If you have a logo,
          include it at the top. This establishes credibility and makes it easy
          for clients to contact you with questions.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          2. Client Information
        </h3>
        <p>
          Include the client's business name, contact person, and billing
          address. For larger companies, include a purchase order (PO) number if
          one was provided. Getting this wrong is one of the most common reasons
          invoices get stuck in accounts payable.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          3. Invoice Number
        </h3>
        <p>
          Every invoice needs a unique number. This is essential for tracking and
          tax purposes. Use a sequential system like INV-001, INV-002, or
          incorporate the date like 2026-12-001. Whatever system you choose,
          keep it consistent.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          4. Dates
        </h3>
        <p>
          Include the invoice date (when you are sending it) and the due date.
          Standard payment terms are Net 30 (due within 30 days), but many small
          businesses use Net 15 or even Due on Receipt for smaller amounts.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          5. Line Items with Descriptions
        </h3>
        <p>
          Break down exactly what you are charging for. Each line item should
          include a description, quantity, unit price, and line total. Be
          specific. Instead of "Consulting Services," write "Website Strategy
          Consultation - 3 hours at $150/hr."
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          6. Subtotal, Taxes, and Total
        </h3>
        <p>
          Show the subtotal before tax, any applicable sales tax (with the rate),
          and the grand total. If you are unsure about sales tax in your state,
          check our{" "}
          <Link href="/tools/sales-tax-calculator" className="text-[var(--accent)] underline">
            sales tax calculator
          </Link>
          .
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          7. Payment Instructions
        </h3>
        <p>
          Tell the client exactly how to pay you. Include accepted methods (bank
          transfer, check, credit card, PayPal, etc.) and provide the necessary
          details for each method. The easier you make it to pay, the faster
          you get paid.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Invoice Formatting Best Practices
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Keep it clean and readable.</strong> Use plenty of white
            space, clear fonts, and logical grouping. A cluttered invoice looks
            unprofessional.
          </li>
          <li>
            <strong>Use PDF format.</strong> Always send invoices as PDFs, not
            Word documents or spreadsheets. PDFs cannot be accidentally edited
            and display consistently across devices.
          </li>
          <li>
            <strong>Include your branding.</strong> Add your logo, use your brand
            colors (subtly), and maintain a consistent look across all invoices.
          </li>
          <li>
            <strong>Make the total prominent.</strong> The amount due and due date
            should be the most visible elements on the page.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Payment Terms Explained
        </h2>
        <p>Here are the most common payment terms and when to use each:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Due on Receipt:</strong> Payment expected immediately. Best
            for small amounts or one-time clients.
          </li>
          <li>
            <strong>Net 15:</strong> Due within 15 days. Good for small
            businesses that need faster cash flow.
          </li>
          <li>
            <strong>Net 30:</strong> Due within 30 days. The industry standard
            for most B2B transactions.
          </li>
          <li>
            <strong>Net 60:</strong> Due within 60 days. Sometimes required by
            larger corporations.
          </li>
          <li>
            <strong>2/10 Net 30:</strong> 2% discount if paid within 10 days,
            otherwise due in 30. A good incentive for early payment.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          How to Handle Late Payments
        </h2>
        <p>
          Late payments are a reality of business. Here is a system for dealing
          with them:
        </p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            <strong>Send a reminder the day it is due.</strong> A friendly "just
            a reminder" email works well.
          </li>
          <li>
            <strong>Follow up at 7 days overdue.</strong> Reference the invoice
            number and amount.
          </li>
          <li>
            <strong>Call at 14 days overdue.</strong> A phone call is harder to
            ignore than an email.
          </li>
          <li>
            <strong>Send a formal demand at 30 days overdue.</strong> Include any
            applicable late fees.
          </li>
          <li>
            <strong>Consider collections or legal action at 60+ days.</strong>{" "}
            For significant amounts, consult a lawyer.
          </li>
        </ol>
        <p>
          To avoid late payments, consider requiring deposits for large projects,
          offering early payment discounts, and making your payment methods as
          convenient as possible.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common Invoice Mistakes to Avoid
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Missing or unclear payment terms</li>
          <li>Vague line item descriptions</li>
          <li>Wrong client name or address</li>
          <li>Math errors in totals</li>
          <li>Forgetting to include sales tax</li>
          <li>Not following up on overdue invoices</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Create Your Invoice Now
        </h2>
        <p>
          Skip the formatting headaches and create a professional invoice in
          under a minute. Our{" "}
          <Link href="/tools/invoice-generator" className="text-[var(--accent)] underline">
            free invoice generator
          </Link>{" "}
          includes all the fields mentioned in this guide, calculates totals
          automatically, and exports to PDF. No signup required.
        </p>

        <AdPlaceholder size="banner" className="my-8" />
      </div>

      <footer className="mt-12 pt-8 border-t border-[var(--border)]">
        <Link
          href="/blog"
          className="text-sm text-[var(--accent)] hover:underline"
        >
          &larr; Back to Blog
        </Link>
      </footer>
    </article>
  );
}
