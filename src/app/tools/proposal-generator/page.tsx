"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

interface LineItem {
  id: number;
  description: string;
  price: string;
}

let nextId = 1;

export default function ProposalGenerator() {
  const [businessName, setBusinessName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [timeline, setTimeline] = useState("");
  const [terms, setTerms] = useState(
    "50% deposit required before work begins. Remaining balance due upon project completion. Payment is due within 30 days of invoice date."
  );
  const [validUntil, setValidUntil] = useState("");
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: nextId++, description: "", price: "" },
  ]);
  const [copied, setCopied] = useState(false);
  const [todayDate, setTodayDate] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setTodayDate(`${yyyy}-${mm}-${dd}`);
    const future = new Date(today);
    future.setDate(future.getDate() + 30);
    const fy = future.getFullYear();
    const fm = String(future.getMonth() + 1).padStart(2, "0");
    const fd = String(future.getDate()).padStart(2, "0");
    setValidUntil(`${fy}-${fm}-${fd}`);
  }, []);

  function addLineItem() {
    setLineItems([...lineItems, { id: nextId++, description: "", price: "" }]);
  }

  function removeLineItem(id: number) {
    if (lineItems.length <= 1) return;
    setLineItems(lineItems.filter((item) => item.id !== id));
  }

  function updateLineItem(id: number, field: "description" | "price", value: string) {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  const total = lineItems.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  function formatDate(dateStr: string): string {
    if (!dateStr) return "[Date]";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  function handlePrint() {
    window.print();
  }

  function handleCopy() {
    const biz = businessName || "[Your Business Name]";
    const client = clientName || "[Client Name]";
    const title = projectTitle || "[Project Title]";
    let text = `PROPOSAL\n\nFrom: ${biz}\n`;
    if (businessEmail) text += `Email: ${businessEmail}\n`;
    text += `\nTo: ${client}\n`;
    if (clientEmail) text += `Email: ${clientEmail}\n`;
    text += `\nDate: ${formatDate(todayDate)}\nValid Until: ${formatDate(validUntil)}\n`;
    text += `\n${"=".repeat(50)}\n${title}\n${"=".repeat(50)}\n`;
    if (projectDescription) text += `\nScope of Work\n${"-".repeat(20)}\n${projectDescription}\n`;
    if (timeline) text += `\nTimeline\n${"-".repeat(20)}\n${timeline}\n`;
    text += `\nPricing\n${"-".repeat(20)}\n`;
    lineItems.forEach((item) => {
      if (item.description || item.price) {
        text += `${item.description || "[Item]"} — ${formatCurrency(parseFloat(item.price) || 0)}\n`;
      }
    });
    text += `\nTotal: ${formatCurrency(total)}\n`;
    if (terms) text += `\nTerms & Conditions\n${"-".repeat(20)}\n${terms}\n`;
    text += `\n\nSignature: _________________________  Date: ___________\n`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Proposal &amp; Estimate Generator</h1>
        <p className="text-[var(--muted)]">
          Create a professional business proposal or project estimate in minutes. Fill in the
          details, add line items, and print or save as PDF.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Your Business</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Smith Design Studio"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Business Email</label>
                <input
                  type="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="you@business.com"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Client</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Client Name</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Acme Corporation"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Client Email</label>
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Project Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Project Title</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Website Redesign"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Scope of Work</label>
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Describe the work to be performed, deliverables, and expectations..."
                  rows={4}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Timeline</label>
                <textarea
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder="e.g. Phase 1: Discovery (Week 1-2), Phase 2: Design (Week 3-4)..."
                  rows={3}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--muted)]">Proposal Date</label>
                  <input
                    type="date"
                    value={todayDate}
                    onChange={(e) => setTodayDate(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">Valid Until</label>
                  <input
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Line Items</legend>
            <div className="space-y-3">
              {lineItems.map((item, index) => (
                <div key={item.id} className="flex gap-2 items-start">
                  <span className="text-xs text-[var(--muted)] mt-3 w-5 shrink-0">
                    {index + 1}.
                  </span>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                    placeholder="Description"
                    className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                  <div className="flex items-center gap-1">
                    <span className="text-[var(--muted)] text-sm">$</span>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => updateLineItem(item.id, "price", e.target.value)}
                      placeholder="0.00"
                      min={0}
                      step={0.01}
                      className="w-28 border border-[var(--border)] rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    onClick={() => removeLineItem(item.id)}
                    disabled={lineItems.length <= 1}
                    className="text-red-400 hover:text-red-600 disabled:opacity-30 px-2 py-2 text-sm"
                    title="Remove item"
                  >
                    X
                  </button>
                </div>
              ))}
              <button
                onClick={addLineItem}
                className="text-sm text-[var(--accent)] hover:underline"
              >
                + Add Line Item
              </button>
              <div className="text-right font-semibold text-lg border-t border-[var(--border)] pt-3">
                Total: {formatCurrency(total)}
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Terms &amp; Conditions</legend>
            <textarea
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              rows={4}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
          </fieldset>

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 bg-[var(--accent)] text-white rounded-lg py-3 font-medium hover:bg-[var(--accent-hover)] transition-colors"
            >
              {copied ? "Copied!" : "Copy to Clipboard"}
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 border border-[var(--border)] rounded-lg py-3 font-medium hover:bg-[var(--surface)] transition-colors"
            >
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2 no-print">Document Preview</h2>
            <div className="border border-[var(--border)] rounded-lg p-8 bg-white text-black max-h-[80vh] overflow-y-auto print-area">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold uppercase tracking-wide">Proposal</h2>
              </div>

              <div className="flex justify-between mb-6 text-sm">
                <div>
                  <p className="font-semibold">{businessName || "[Your Business Name]"}</p>
                  {businessEmail && <p className="text-gray-600">{businessEmail}</p>}
                </div>
                <div className="text-right">
                  <p>Date: {formatDate(todayDate)}</p>
                  <p>Valid Until: {formatDate(validUntil)}</p>
                </div>
              </div>

              <div className="mb-6 text-sm">
                <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Prepared For</p>
                <p className="font-semibold">{clientName || "[Client Name]"}</p>
                {clientEmail && <p className="text-gray-600">{clientEmail}</p>}
              </div>

              <hr className="my-6 border-gray-300" />

              <h3 className="text-lg font-bold mb-2">
                {projectTitle || "[Project Title]"}
              </h3>

              {projectDescription && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">Scope of Work</h4>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{projectDescription}</p>
                </div>
              )}

              {timeline && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">Timeline</h4>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{timeline}</p>
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">Pricing</h4>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-2">Description</th>
                      <th className="text-right py-2">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lineItems.map((item) => (
                      <tr key={item.id} className="border-b border-gray-200">
                        <td className="py-2">{item.description || "[Item description]"}</td>
                        <td className="text-right py-2">
                          {formatCurrency(parseFloat(item.price) || 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-gray-300">
                      <td className="py-3 font-bold">Total</td>
                      <td className="text-right py-3 font-bold text-lg">{formatCurrency(total)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {terms && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold uppercase text-gray-500 mb-2">
                    Terms &amp; Conditions
                  </h4>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{terms}</p>
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-gray-300">
                <div className="grid grid-cols-2 gap-8 text-sm">
                  <div>
                    <p className="text-gray-500 mb-6">Accepted by Client:</p>
                    <p className="border-b border-gray-400 mb-1">&nbsp;</p>
                    <p className="text-xs text-gray-500">Signature &amp; Date</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-6">Issued by:</p>
                    <p className="border-b border-gray-400 mb-1">&nbsp;</p>
                    <p className="text-xs text-gray-500">Signature &amp; Date</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          How to Write a Winning Business Proposal
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A business proposal is a formal document sent to a prospective client that outlines the
          services you will provide, the scope of work, timeline, and pricing. A well-crafted
          proposal can be the difference between winning and losing a project. It demonstrates
          professionalism, sets clear expectations, and builds trust with potential clients before
          work even begins.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Elements of an Effective Proposal</h3>
        <p className="text-[var(--muted)] mb-4">
          Every strong proposal includes several essential components. Start with a clear executive
          summary that explains the problem you are solving and your approach. Follow with a detailed
          scope of work that lists specific deliverables so both parties understand exactly what is
          included. Add a realistic timeline with milestones, an itemized pricing breakdown, and
          clear payment terms. Finally, include terms and conditions that protect both parties and
          establish expectations around revisions, ownership, and cancellation.
        </p>
        <h3 className="text-lg font-semibold mb-2">Proposal vs. Estimate vs. Quote</h3>
        <p className="text-[var(--muted)] mb-4">
          While these terms are sometimes used interchangeably, there are distinctions. A proposal
          is the most comprehensive document, including scope, strategy, and pricing. An estimate
          is an approximate cost calculation that may change as the project evolves. A quote is a
          fixed price commitment for a defined scope of work. For most service-based small businesses,
          a proposal that includes an itemized estimate is the most effective way to win new clients.
        </p>
        <h3 className="text-lg font-semibold mb-2">Tips for Winning More Projects</h3>
        <p className="text-[var(--muted)] mb-4">
          Personalize every proposal to the specific client and their needs rather than using a
          generic template. Respond quickly since the first vendor to submit a professional proposal
          often wins the work. Include social proof such as testimonials or case studies when
          possible. Set a clear expiration date to create urgency. And always follow up within a
          few days if you have not heard back. These small steps dramatically increase your close rate.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Lead with the Client's Problem", text: "Start by restating the client's pain point in their own words. This shows you listened and immediately makes the proposal feel personalized rather than templated." },
            { title: "Offer Tiered Pricing", text: "Provide 3 options (basic, standard, premium). Most clients pick the middle tier, which should be your ideal engagement. This also anchors the conversation away from \"yes or no\" to \"which one.\"" },
            { title: "Include a Timeline with Milestones", text: "Break the project into phases with specific deliverables and dates. This builds confidence that you have a plan and gives clients checkpoints to evaluate progress." },
            { title: "Add Social Proof", text: "Include 1-2 brief case studies or testimonials from similar clients. Specific results (\"increased revenue 34%\") are far more persuasive than generic praise." },
            { title: "Set a Proposal Expiration Date", text: "Give proposals a 14-30 day validity window. This creates urgency, prevents clients from sitting on proposals indefinitely, and protects you from cost changes." },
            { title: "Make Acceptance Easy", text: "Include a clear next step: a signature line, a link to schedule a kickoff call, or a payment link. Every extra step between reading and signing reduces conversion." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Enter your business information", desc: "Add your company name, contact details, and branding. This appears on the proposal header for a professional look." },
            { step: "Add client details", desc: "Enter the prospective client's name, company, and the project or engagement title." },
            { step: "Describe the scope of work", desc: "Outline what you will deliver, the approach you will take, and any assumptions or exclusions. Be specific to prevent scope creep later." },
            { step: "Set pricing and timeline", desc: "Add your pricing (fixed, hourly, or tiered), payment schedule, and project milestones with estimated dates." },
            { step: "Review and send", desc: "Preview the proposal, download as PDF, and send it to your client. Follow up within 2-3 days if you haven't heard back." },
          ].map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--accent)] text-white text-sm flex items-center justify-center font-bold">{i + 1}</span>
              <div>
                <p className="font-semibold">{item.step}</p>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "What should I include in a business proposal?",
              a: "A strong business proposal should include an executive summary, a detailed scope of work describing what you will deliver, a clear timeline with milestones, an itemized pricing breakdown, payment terms, and terms and conditions. Including a client signature block adds professionalism and makes it easy for the client to accept your proposal on the spot."
            },
            {
              q: "How long should a business proposal be?",
              a: "Most small business proposals should be two to five pages long. The length depends on the complexity of the project. For straightforward services, a concise one-to-two page proposal works well. Larger projects with multiple phases, detailed specifications, or government contracts may require longer documents with appendices and supporting materials."
            },
            {
              q: "What is the difference between a proposal and an invoice?",
              a: "A proposal is sent before work begins to outline what you will do, how long it will take, and how much it will cost. An invoice is sent after work is completed (or at agreed milestones) to request payment for services rendered. Think of a proposal as a plan and an invoice as a bill. Many businesses convert accepted proposals directly into invoices."
            },
            {
              q: "How do I set pricing for my proposal?",
              a: "Start by calculating your costs including labor, materials, overhead, and desired profit margin. Research what competitors charge for similar work. Consider using value-based pricing where you price based on the value delivered to the client rather than just your time. Always itemize your pricing so clients can see exactly what they are paying for and understand the value of each component."
            },
            {
              q: "Should I include terms and conditions in my proposal?",
              a: "Yes, including terms and conditions protects both you and your client. Key terms to include are payment schedule and due dates, revision policy and limits, intellectual property ownership, cancellation or termination clauses, and liability limitations. Having clear terms upfront prevents misunderstandings and disputes later in the project."
            },
            {
              q: "How do I follow up on a proposal I sent?",
              a: "Follow up within three to five business days if you have not heard back. Send a brief, polite email referencing the proposal and asking if they have any questions. If there is still no response after a week, try a phone call. Setting an expiration date on your proposal (typically 30 days) creates natural urgency and gives you a reason to follow up before it expires."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 text-[var(--muted)] flex-shrink-0">{openFaq === i ? "\u2212" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.freshbooks.com"
        label="Need More Professional Proposals? Try FreshBooks"
        description="FreshBooks makes it easy to create beautiful proposals, track when clients view them, and convert accepted proposals into invoices automatically."
        sponsored
      />
    </div>
  );
}
