import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function DoYouNeedAnNDA() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            Legal
          </span>
          <span className="text-xs text-[var(--muted)]">October 14, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Do You Need an NDA? When and How to Use Non-Disclosure Agreements
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Non-disclosure agreements protect your business secrets. But not every
          situation calls for one, and a poorly drafted NDA can be worse than
          none at all.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          As a small business owner, you will inevitably share sensitive
          information with others --- potential partners, employees,
          contractors, investors, and vendors. A non-disclosure agreement (NDA)
          is a legal contract that protects that information from being shared
          or used without your permission.
        </p>
        <p>
          But NDAs are not one-size-fits-all, and using them in the wrong
          situation can actually hurt your business. This guide explains when
          you need an NDA, what type to use, what to include, and when to skip
          it entirely.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What Is an NDA?
        </h2>
        <p>
          A non-disclosure agreement (also called a confidentiality agreement)
          is a legally binding contract between two or more parties that
          restricts the sharing of specified confidential information. If a
          party violates the NDA, the injured party can seek legal remedies,
          including damages and injunctive relief.
        </p>
        <p>
          NDAs do not prevent someone from sharing your information --- they
          create legal consequences if they do. This distinction matters. An
          NDA is a deterrent and a legal remedy, not a physical barrier.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Types of NDAs
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          One-Way (Unilateral) NDA
        </h3>
        <p>
          One party shares confidential information, and the other agrees not
          to disclose it. This is the most common type. Used when:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Hiring employees or contractors</li>
          <li>Sharing business plans with potential investors</li>
          <li>Outsourcing work to a vendor</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Mutual (Bilateral) NDA
        </h3>
        <p>
          Both parties share confidential information and agree to protect each
          other's secrets. Used when:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Exploring a partnership or joint venture</li>
          <li>Merger and acquisition discussions</li>
          <li>Technology licensing negotiations</li>
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Multilateral NDA
        </h3>
        <p>
          Three or more parties are involved. Less common but useful for
          complex business arrangements where multiple parties need to share
          and protect information simultaneously.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          When You Definitely Need an NDA
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Hiring employees with access to trade secrets.</strong>{" "}
            Customer lists, pricing strategies, proprietary processes, and
            product formulas should be protected.
          </li>
          <li>
            <strong>Working with contractors or freelancers.</strong> Anyone
            who will see your internal systems, code, client data, or business
            strategy should sign an NDA.
          </li>
          <li>
            <strong>Sharing your business plan with investors.</strong> While
            some VCs refuse to sign NDAs (more on that below), angel investors
            and lenders often will.
          </li>
          <li>
            <strong>Discussing partnerships or acquisitions.</strong> Due
            diligence requires sharing sensitive financial and operational data.
          </li>
          <li>
            <strong>Licensing proprietary technology.</strong> Protect your IP
            before demonstrating how it works.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          When You Might Not Need an NDA
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Pitching to venture capitalists.</strong> Most VCs see
            hundreds of pitches and refuse to sign NDAs. Insisting on one can
            signal inexperience. Your pitch deck should not contain trade
            secrets anyway.
          </li>
          <li>
            <strong>Sharing publicly available information.</strong> NDAs only
            protect confidential information. If it is already public, an NDA
            adds nothing.
          </li>
          <li>
            <strong>Brief, high-level conversations.</strong> Casual
            networking or early exploratory conversations rarely justify the
            formality of an NDA.
          </li>
          <li>
            <strong>When enforcement is impractical.</strong> An NDA with
            someone in a country where enforcement is difficult may not provide
            meaningful protection.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          What to Include in an NDA
        </h2>
        <p>
          An effective NDA should clearly define:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Definition of confidential information.</strong> Be
            specific about what is covered. Vague definitions are harder to
            enforce.
          </li>
          <li>
            <strong>Obligations of the receiving party.</strong> What they can
            and cannot do with the information.
          </li>
          <li>
            <strong>Exclusions.</strong> Information that is publicly known,
            independently developed, or obtained from other sources is
            typically excluded.
          </li>
          <li>
            <strong>Duration.</strong> How long the obligation lasts. Common
            terms range from 1-5 years, though trade secret protection can be
            indefinite.
          </li>
          <li>
            <strong>Remedies for breach.</strong> What happens if someone
            violates the agreement.
          </li>
          <li>
            <strong>Governing law and jurisdiction.</strong> Which state's laws
            apply and where disputes will be resolved.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common NDA Mistakes
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Making the definition too broad.</strong> "All information
            shared" is hard to enforce. Be specific about what is confidential.
          </li>
          <li>
            <strong>Setting an unreasonable duration.</strong> A 20-year NDA
            for a simple business discussion may be unenforceable.
          </li>
          <li>
            <strong>Using a template without customizing it.</strong> Generic
            NDAs may not cover your specific situation or comply with your
            state's laws.
          </li>
          <li>
            <strong>Not including an exclusions clause.</strong> Without
            carve-outs for public information and independent discovery,
            the NDA may be challenged.
          </li>
          <li>
            <strong>Forgetting to actually have people sign it.</strong> An NDA
            is only effective if signed before confidential information is
            shared.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Protecting Your Business Beyond NDAs
        </h2>
        <p>
          NDAs are one part of a broader protection strategy. Consider also:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Terms of service</strong> for your website and products.
            Our{" "}
            <Link href="/tools/terms-of-service-generator" className="text-[var(--accent)] underline">
              terms of service generator
            </Link>{" "}
            can help you create these.
          </li>
          <li>
            <strong>Limiting access</strong> to sensitive information on a
            need-to-know basis.
          </li>
          <li>
            <strong>Registering trademarks and patents</strong> for your most
            valuable IP.
          </li>
          <li>
            <strong>Proper data security</strong> including encryption,
            access controls, and regular audits.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Create Your NDA
        </h2>
        <p>
          Ready to protect your confidential information? Our{" "}
          <Link href="/tools/nda-generator" className="text-[var(--accent)] underline">
            free NDA generator
          </Link>{" "}
          creates both mutual and one-way non-disclosure agreements customized
          to your situation. Just fill in the details and download your NDA in
          minutes.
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
