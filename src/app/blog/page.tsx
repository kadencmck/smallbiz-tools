import Link from "next/link";

const posts = [
  {
    slug: "how-to-calculate-profit-margin",
    title: "How to Calculate Profit Margin: A Complete Guide for Small Businesses",
    date: "2026-12-01",
    category: "Finance",
    excerpt:
      "Learn the formulas for gross, operating, and net profit margin. Understand what good margins look like and how to improve yours.",
  },
  {
    slug: "how-to-create-an-invoice",
    title: "How to Create a Professional Invoice (Free Template + Guide)",
    date: "2026-11-25",
    category: "Finance",
    excerpt:
      "Everything you need to know about creating invoices that get paid on time, including what to include, formatting tips, and a free template.",
  },
  {
    slug: "how-much-does-it-cost-to-start-a-business",
    title: "How Much Does It Cost to Start a Business in 2026?",
    date: "2026-11-18",
    category: "Business",
    excerpt:
      "A realistic breakdown of startup costs by business type, plus tips for keeping your initial investment low.",
  },
  {
    slug: "markup-vs-margin",
    title: "Markup vs. Margin: What's the Difference and Why It Matters",
    date: "2026-11-11",
    category: "Finance",
    excerpt:
      "Markup and margin are not the same thing. Learn the difference, why confusing them costs you money, and how to convert between them.",
  },
  {
    slug: "how-to-write-a-job-description",
    title: "How to Write a Job Description That Attracts Top Talent",
    date: "2026-11-04",
    category: "HR",
    excerpt:
      "A step-by-step guide to writing job descriptions that stand out, attract qualified candidates, and set clear expectations.",
  },
  {
    slug: "small-business-tax-guide",
    title: "Small Business Tax Guide: What You Need to Know in 2026",
    date: "2026-10-28",
    category: "Finance",
    excerpt:
      "Navigate small business taxes with confidence. Covers business structures, deductions, quarterly payments, and common mistakes.",
  },
  {
    slug: "how-to-price-your-products",
    title: "How to Price Your Products: Pricing Strategies for Small Businesses",
    date: "2026-10-21",
    category: "Business",
    excerpt:
      "Explore cost-plus, value-based, competitive, and psychological pricing strategies to find the right price for your products.",
  },
  {
    slug: "do-you-need-an-nda",
    title: "Do You Need an NDA? When and How to Use Non-Disclosure Agreements",
    date: "2026-10-14",
    category: "Legal",
    excerpt:
      "Learn when NDAs are necessary, the different types, what to include, and common mistakes to avoid when using non-disclosure agreements.",
  },
  {
    slug: "break-even-analysis-guide",
    title: "Break-Even Analysis: How to Know When Your Business Will Be Profitable",
    date: "2026-10-07",
    category: "Finance",
    excerpt:
      "Understand break-even analysis, learn the formula, and discover how to use it for pricing, planning, and investor conversations.",
  },
  {
    slug: "email-marketing-subject-lines",
    title: "50 Email Subject Line Examples That Get Opened (+ Tips)",
    date: "2026-09-30",
    category: "Marketing",
    excerpt:
      "Boost your open rates with proven email subject line formulas. Includes 50 examples across promotions, newsletters, and follow-ups.",
  },
];

export default function BlogIndex() {
  return (
    <div>
      <section className="bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Small Business Blog
          </h1>
          <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto">
            Practical guides, tips, and resources to help you start, run, and
            grow your small business.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block border border-[var(--border)] rounded-lg p-6 hover:border-[var(--accent)] hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="text-xs text-[var(--muted)]">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-sm text-[var(--muted)]">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
