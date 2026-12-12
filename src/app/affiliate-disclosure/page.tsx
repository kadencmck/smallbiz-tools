import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate Disclosure - SmallBiz Tools",
  description:
    "Affiliate disclosure for SmallBiz Tools. Learn how we use affiliate links and how they support our free online business tools.",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Affiliate Disclosure</h1>
      <p className="text-[var(--muted)] mb-8">Last updated: December 10, 2026</p>

      <div className="space-y-8 text-[var(--foreground)] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold mb-3">
            Overview
          </h2>
          <p>
            SmallBiz Tools (toolsforbiz.com) is a free resource for small
            business owners. To support the operation of this Site and keep our
            tools free, some of the links on our pages are affiliate links. This
            means that SmallBiz Tools may earn a commission if you click on a
            link and make a purchase or sign up for a service. This comes at no
            additional cost to you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            How Affiliate Links Work
          </h2>
          <p>
            When you click on an affiliate link on our Site and complete a
            purchase or sign up for a service, the merchant may pay us a small
            referral commission. The price you pay is the same whether you use
            our affiliate link or go directly to the merchant&apos;s website.
            Affiliate commissions help us cover hosting costs, development time,
            and content creation so we can continue offering free tools.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            Affiliate Networks and Programs
          </h2>
          <p>
            We participate in the following affiliate networks and programs:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              <strong className="text-[var(--foreground)]">
                Awin / ShareASale:
              </strong>{" "}
              A global affiliate network connecting us with a variety of
              merchants offering business-related products and services
            </li>
            <li>
              <strong className="text-[var(--foreground)]">
                Direct affiliate programs:
              </strong>{" "}
              We may also participate in direct affiliate programs with
              individual companies whose products we recommend, including but not
              limited to domain registrars, legal service providers, payroll
              platforms, and accounting software providers
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            Editorial Independence
          </h2>
          <p>
            Our editorial content is not influenced by affiliate relationships.
            We only recommend products and services that we genuinely believe
            will be helpful to small business owners. The presence of affiliate
            links does not affect our editorial opinions, ratings, or the order
            in which products are presented. Our goal is to provide honest,
            useful information to help you make informed business decisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            FTC Compliance
          </h2>
          <p>
            This disclosure is provided in compliance with the Federal Trade
            Commission&apos;s 16 CFR Part 255: &quot;Guides Concerning the Use
            of Endorsements and Testimonials in Advertising.&quot; The FTC
            requires that we disclose any relationship between a product
            manufacturer or service provider when we write about or recommend a
            product or service on our Site.
          </p>
          <p className="mt-3">
            In accordance with FTC guidelines, please assume that any link on
            this Site could be an affiliate link, and that we may receive
            compensation if you click on it and take action (such as making a
            purchase or signing up for a service).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">
            Contact Us
          </h2>
          <p>
            If you have any questions about this Affiliate Disclosure or our use
            of affiliate links, please contact us:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-[var(--muted)]">
            <li>
              Email:{" "}
              <a
                href="mailto:hello@toolsforbiz.com"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
              >
                hello@toolsforbiz.com
              </a>
            </li>
            <li>
              Contact page:{" "}
              <Link
                href="/contact"
                className="text-[var(--accent)] hover:text-[var(--accent-hover)] underline"
              >
                toolsforbiz.com/contact
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
