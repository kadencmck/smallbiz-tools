import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HowToWriteAJobDescription() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wide">
            HR
          </span>
          <span className="text-xs text-[var(--muted)]">November 4, 2026</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          How to Write a Job Description That Attracts Top Talent
        </h1>
        <p className="text-lg text-[var(--muted)]">
          Your job description is your first impression on potential candidates.
          A great one attracts the right people. A bad one wastes everyone's time.
        </p>
      </header>

      <div className="prose prose-neutral max-w-none">
        <p>
          Hiring is one of the most important things a small business owner
          does. The right employee can transform your business; the wrong one
          can set you back months. And it all starts with the job description.
        </p>
        <p>
          A well-written job description does three things: it attracts
          qualified candidates, sets clear expectations, and filters out poor
          fits before they even apply. Yet most small businesses treat job
          descriptions as an afterthought --- copying generic templates or
          listing vague requirements.
        </p>
        <p>
          This guide walks you through writing job descriptions that actually
          work. And when you are ready, our{" "}
          <Link href="/tools/job-description-generator" className="text-[var(--accent)] underline">
            free job description generator
          </Link>{" "}
          can help you create a professional posting in minutes.
        </p>

        <AdPlaceholder size="banner" className="my-8" />

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          The Structure of an Effective Job Description
        </h2>
        <p>
          Every great job description follows the same basic structure. Here is
          what to include, in order:
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          1. Job Title
        </h3>
        <p>
          Use a clear, standard title that candidates will actually search for.
          "Marketing Manager" is searchable. "Marketing Ninja" or "Chief
          Happiness Officer" is not. Avoid internal jargon or inflated titles.
          If the role is "Administrative Assistant," call it that.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          2. Company Overview (2-3 sentences)
        </h3>
        <p>
          Briefly describe your company, what you do, and why it matters. This
          is your elevator pitch to potential employees. Focus on what makes
          your company a great place to work: your mission, culture, growth
          trajectory, or impact.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          3. Role Summary (2-3 sentences)
        </h3>
        <p>
          Describe the role at a high level. What is the purpose of this
          position? Who does it report to? What impact will this person have?
          Think of it as the "why" behind the role.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          4. Key Responsibilities (5-8 bullet points)
        </h3>
        <p>
          List the core duties using action verbs. Start each bullet with a
          verb: "Manage," "Develop," "Analyze," "Create." Be specific enough
          to set expectations but not so detailed that you are writing a
          procedures manual. Prioritize the most important responsibilities
          first.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          5. Required Qualifications (3-5 items)
        </h3>
        <p>
          List only the qualifications that are truly necessary. Research shows
          that women and minorities are less likely to apply if they do not meet
          100% of listed requirements. Keep this list tight to avoid
          discouraging strong candidates.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          6. Preferred Qualifications (2-3 items)
        </h3>
        <p>
          Separate "nice to haves" from requirements. This tells candidates
          which qualifications are flexible and encourages a broader applicant
          pool.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          7. Compensation and Benefits
        </h3>
        <p>
          Include a salary range. Job postings with salary information receive
          significantly more applications. Beyond pay, list your benefits:
          health insurance, PTO, remote work options, professional development,
          retirement plans, and any unique perks.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Writing Tips That Make a Difference
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Write to the Candidate, Not About the Role
        </h3>
        <p>
          Use "you" and "your" instead of "the ideal candidate" or "he/she."
          Instead of "The Marketing Manager will oversee campaigns," write
          "You will plan and execute marketing campaigns that drive real
          growth." This creates a personal connection.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Be Honest About Challenges
        </h3>
        <p>
          Every job has downsides. If the role involves long hours during tax
          season, tight deadlines, or difficult customers, say so. Candidates
          who self-select knowing the challenges are far more likely to succeed
          and stay.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Use Inclusive Language
        </h3>
        <p>
          Avoid gendered language ("rock star," "ninja," "aggressive") and
          unnecessary requirements that may exclude diverse candidates.
          Research shows that words like "competitive" and "dominant" attract
          male applicants while discouraging female applicants. Tools like
          Textio can help you check for bias.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Keep It Scannable
        </h3>
        <p>
          Use short paragraphs, bullet points, and clear headings. Most
          candidates spend less than 60 seconds reviewing a job description.
          If they cannot quickly find the key information, they will move on.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Common Mistakes to Avoid
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Listing too many requirements.</strong> More than 8-10
            requirements significantly reduces your applicant pool.
          </li>
          <li>
            <strong>Being vague about compensation.</strong> "Competitive
            salary" tells candidates nothing and suggests you might lowball.
          </li>
          <li>
            <strong>Copying competitors.</strong> Your job description should
            reflect your company and culture, not a generic template.
          </li>
          <li>
            <strong>Forgetting to sell the role.</strong> You are competing for
            talent. Tell candidates why they should want to work for you.
          </li>
          <li>
            <strong>Requiring a degree for roles that do not need one.</strong>{" "}
            Focus on skills and experience instead.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          After the Hire: The Offer Letter
        </h2>
        <p>
          Once you find the right candidate, you need a professional offer
          letter. Our{" "}
          <Link href="/tools/offer-letter-generator" className="text-[var(--accent)] underline">
            offer letter generator
          </Link>{" "}
          creates properly formatted offer letters with all the essential
          terms: compensation, start date, benefits, and employment conditions.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Get Started Now
        </h2>
        <p>
          Writing a great job description does not have to take hours. Our{" "}
          <Link href="/tools/job-description-generator" className="text-[var(--accent)] underline">
            free job description generator
          </Link>{" "}
          guides you through each section and produces a polished, ready-to-post
          description in minutes. Just fill in the details about your role and
          company, and you will have a professional job posting ready to go.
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
