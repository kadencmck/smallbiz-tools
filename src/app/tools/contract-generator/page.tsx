"use client";

import { useState, useEffect } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

type ContractType = "service" | "freelance" | "consulting" | "maintenance";

const CONTRACT_LABELS: Record<ContractType, string> = {
  service: "Service Agreement",
  freelance: "Freelance Contract",
  consulting: "Consulting Agreement",
  maintenance: "Maintenance Contract",
};

function generateContract(
  type: ContractType,
  party1Name: string,
  party1Address: string,
  party2Name: string,
  party2Address: string,
  scope: string,
  paymentTerms: string,
  startDate: string,
  endDate: string,
  governingState: string
): string {
  const p1 = party1Name || "[PARTY 1 NAME]";
  const p1addr = party1Address || "[PARTY 1 ADDRESS]";
  const p2 = party2Name || "[PARTY 2 NAME]";
  const p2addr = party2Address || "[PARTY 2 ADDRESS]";
  const scopeText = scope || "[SCOPE OF WORK]";
  const payment = paymentTerms || "[PAYMENT TERMS]";
  const start = startDate || "[START DATE]";
  const end = endDate || "[END DATE]";
  const state = governingState || "[STATE]";
  const title = CONTRACT_LABELS[type].toUpperCase();

  let roleLabel1 = "Client";
  let roleLabel2 = "Service Provider";
  if (type === "freelance") {
    roleLabel1 = "Client";
    roleLabel2 = "Freelancer";
  } else if (type === "consulting") {
    roleLabel1 = "Client";
    roleLabel2 = "Consultant";
  } else if (type === "maintenance") {
    roleLabel1 = "Property Owner";
    roleLabel2 = "Maintenance Provider";
  }

  let contract = `${title}

This ${CONTRACT_LABELS[type]} (the "Agreement") is entered into as of ${start} by and between:

${roleLabel1}: ${p1}
Address: ${p1addr}

${roleLabel2}: ${p2}
Address: ${p2addr}

(Each a "Party" and collectively the "Parties")


1. SCOPE OF ${type === "maintenance" ? "SERVICES" : "WORK"}

${roleLabel2} agrees to provide the following ${type === "consulting" ? "consulting services" : type === "maintenance" ? "maintenance services" : "services"} to ${roleLabel1}:

${scopeText}

`;

  if (type === "consulting") {
    contract += `${roleLabel2} shall perform the services as an independent contractor and not as an employee of ${roleLabel1}. ${roleLabel2} retains the right to determine the method, manner, and means by which the services will be performed.

`;
  }

  if (type === "freelance") {
    contract += `${roleLabel2} shall perform the work as an independent contractor. ${roleLabel2} is not an employee of ${roleLabel1} and is not entitled to any employee benefits. ${roleLabel2} is responsible for all applicable taxes on compensation received under this Agreement.

`;
  }

  contract += `2. TERM

This Agreement shall commence on ${start} and shall continue until ${end}, unless earlier terminated in accordance with Section 6 of this Agreement.

`;

  if (type === "maintenance") {
    contract += `Upon expiration, this Agreement shall automatically renew for successive one-year periods unless either Party provides written notice of non-renewal at least thirty (30) days prior to the end of the then-current term.

`;
  }

  contract += `3. COMPENSATION AND PAYMENT

${payment}

`;

  if (type === "freelance" || type === "consulting") {
    contract += `${roleLabel2} shall submit invoices for services rendered. ${roleLabel1} shall pay all undisputed invoices within thirty (30) days of receipt. Late payments shall accrue interest at a rate of 1.5% per month or the maximum rate permitted by law, whichever is less.

`;
  } else {
    contract += `Payment is due within thirty (30) days of invoice date unless otherwise specified above. Late payments shall accrue interest at a rate of 1.5% per month or the maximum rate permitted by law, whichever is less.

`;
  }

  contract += `4. CONFIDENTIALITY

Each Party agrees to hold in confidence all proprietary or confidential information received from the other Party during the term of this Agreement. Confidential information shall not be disclosed to any third party without the prior written consent of the disclosing Party. This obligation of confidentiality shall survive the termination of this Agreement for a period of two (2) years.

5. INTELLECTUAL PROPERTY

`;

  if (type === "freelance") {
    contract += `All work product created by ${roleLabel2} under this Agreement shall be considered "work made for hire" and shall be the exclusive property of ${roleLabel1} upon full payment. To the extent any work product does not qualify as work made for hire, ${roleLabel2} hereby assigns all right, title, and interest in such work product to ${roleLabel1}.

`;
  } else if (type === "consulting") {
    contract += `Any materials, reports, or deliverables created specifically for ${roleLabel1} under this Agreement shall become the property of ${roleLabel1} upon full payment. ${roleLabel2} retains ownership of any pre-existing intellectual property, tools, methodologies, or frameworks used in the delivery of services. ${roleLabel2} grants ${roleLabel1} a non-exclusive, perpetual license to use any such pre-existing materials incorporated into the deliverables.

`;
  } else {
    contract += `All work product, deliverables, and materials created under this Agreement shall become the property of ${roleLabel1} upon full payment. Each Party retains ownership of its pre-existing intellectual property.

`;
  }

  contract += `6. TERMINATION

Either Party may terminate this Agreement:

   (a) Upon thirty (30) days written notice to the other Party;
   (b) Immediately, if the other Party materially breaches this Agreement and fails to cure such breach within fifteen (15) days of receiving written notice of the breach;
   (c) Immediately, if the other Party becomes insolvent, files for bankruptcy, or ceases to conduct business in the normal course.

Upon termination, ${roleLabel1} shall pay ${roleLabel2} for all services satisfactorily performed up to the date of termination.

7. LIMITATION OF LIABILITY

NEITHER PARTY SHALL BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO THIS AGREEMENT, REGARDLESS OF WHETHER SUCH DAMAGES ARE BASED ON CONTRACT, TORT, STRICT LIABILITY, OR ANY OTHER THEORY.

${roleLabel2}'s total liability under this Agreement shall not exceed the total amount of fees paid or payable by ${roleLabel1} under this Agreement.

8. INDEMNIFICATION

Each Party agrees to indemnify, defend, and hold harmless the other Party from and against any claims, damages, losses, and expenses (including reasonable attorneys' fees) arising out of the indemnifying Party's breach of this Agreement or negligent or willful acts or omissions.

9. GOVERNING LAW

This Agreement shall be governed by and construed in accordance with the laws of the State of ${state}, without regard to its conflict of laws principles. Any dispute arising under this Agreement shall be resolved in the courts of ${state}.

10. ENTIRE AGREEMENT

This Agreement constitutes the entire agreement between the Parties with respect to the subject matter hereof and supersedes all prior negotiations, agreements, representations, and understandings, whether written or oral.

11. AMENDMENTS

This Agreement may not be amended or modified except by a written instrument signed by both Parties.

12. SEVERABILITY

If any provision of this Agreement is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.

13. NOTICES

All notices under this Agreement shall be in writing and delivered to the addresses set forth above, or to such other address as a Party may designate in writing.


IN WITNESS WHEREOF, the Parties have executed this Agreement as of the date first written above.


${roleLabel1.toUpperCase()}:

Signature: _________________________________

Name: ${p1}

Date: _______________


${roleLabel2.toUpperCase()}:

Signature: _________________________________

Name: ${p2}

Date: _______________`;

  return contract;
}

export default function ContractGenerator() {
  const [contractType, setContractType] = useState<ContractType>("service");
  const [party1Name, setParty1Name] = useState("");
  const [party1Address, setParty1Address] = useState("");
  const [party2Name, setParty2Name] = useState("");
  const [party2Address, setParty2Address] = useState("");
  const [scope, setScope] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [governingState, setGoverningState] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setStartDate(`${yyyy}-${mm}-${dd}`);
    const future = new Date(today);
    future.setFullYear(future.getFullYear() + 1);
    const fy = future.getFullYear();
    const fm = String(future.getMonth() + 1).padStart(2, "0");
    const fd = String(future.getDate()).padStart(2, "0");
    setEndDate(`${fy}-${fm}-${fd}`);
  }, []);

  function formatDate(dateStr: string): string {
    if (!dateStr) return "[Date]";
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }

  const contractText = generateContract(
    contractType,
    party1Name,
    party1Address,
    party2Name,
    party2Address,
    scope,
    paymentTerms,
    formatDate(startDate),
    formatDate(endDate),
    governingState
  );

  function handleCopy() {
    navigator.clipboard.writeText(contractText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  const roleLabels: Record<ContractType, [string, string]> = {
    service: ["Client", "Service Provider"],
    freelance: ["Client", "Freelancer"],
    consulting: ["Client", "Consultant"],
    maintenance: ["Property Owner", "Maintenance Provider"],
  };

  const [role1Label, role2Label] = roleLabels[contractType];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8 no-print">
        <h1 className="text-3xl font-bold mb-2">Free Contract Generator</h1>
        <p className="text-[var(--muted)]">
          Generate a professional business contract template. Choose the contract type,
          fill in the details, and print or copy your contract.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Form */}
        <div className="space-y-6 no-print">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Contract Type</legend>
            <select
              value={contractType}
              onChange={(e) => setContractType(e.target.value as ContractType)}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            >
              {(Object.entries(CONTRACT_LABELS) as [ContractType, string][]).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
            <p className="text-xs text-[var(--muted)] mt-2">
              {contractType === "service" &&
                "A general agreement for providing professional services to a client."}
              {contractType === "freelance" &&
                "An independent contractor agreement for freelance work with IP assignment."}
              {contractType === "consulting" &&
                "An agreement for consulting engagements with shared IP provisions."}
              {contractType === "maintenance" &&
                "A recurring agreement for maintenance or support services with auto-renewal."}
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">{role1Label} (Party 1)</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Full Legal Name</label>
                <input
                  type="text"
                  value={party1Name}
                  onChange={(e) => setParty1Name(e.target.value)}
                  placeholder="e.g. Acme Corporation"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Address</label>
                <input
                  type="text"
                  value={party1Address}
                  onChange={(e) => setParty1Address(e.target.value)}
                  placeholder="e.g. 123 Main St, Suite 100, New York, NY 10001"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">{role2Label} (Party 2)</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Full Legal Name</label>
                <input
                  type="text"
                  value={party2Name}
                  onChange={(e) => setParty2Name(e.target.value)}
                  placeholder="e.g. John Smith Consulting LLC"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Address</label>
                <input
                  type="text"
                  value={party2Address}
                  onChange={(e) => setParty2Address(e.target.value)}
                  placeholder="e.g. 456 Oak Ave, Los Angeles, CA 90001"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Agreement Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-[var(--muted)]">Scope of Work</label>
                <textarea
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Describe the services, deliverables, and responsibilities in detail..."
                  rows={4}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Payment Terms</label>
                <textarea
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                  placeholder="e.g. $5,000 per month, payable on the 1st of each month. Total contract value: $60,000."
                  rows={3}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[var(--muted)]">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--muted)]">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-[var(--muted)]">Governing State</label>
                <select
                  value={governingState}
                  onChange={(e) => setGoverningState(e.target.value)}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                >
                  <option value="">Select a state...</option>
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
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

          <div className="border border-amber-300 bg-amber-50 rounded-lg p-4">
            <p className="text-sm text-amber-800 font-medium mb-1">Legal Disclaimer</p>
            <p className="text-xs text-amber-700">
              This contract generator provides general templates for informational purposes only
              and does not constitute legal advice. These templates may not be suitable for your
              specific situation or jurisdiction. You should consult with a qualified attorney
              before using any legal document. Use of these templates is at your own risk.
            </p>
          </div>
        </div>

        {/* Preview */}
        <div>
          <div className="sticky top-4">
            <h2 className="text-sm font-medium mb-2 no-print">Contract Preview</h2>
            <div className="border border-[var(--border)] rounded-lg p-8 bg-white text-black max-h-[80vh] overflow-y-auto print-area">
              <pre className="whitespace-pre-wrap font-serif text-sm leading-relaxed">
                {contractText}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          Small Business Contracts: What You Need to Know
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Contracts are the foundation of professional business relationships. Whether you are
          hiring a freelancer, engaging a consultant, or providing services to a client, a written
          contract protects both parties by clearly defining expectations, responsibilities, and
          remedies. Without a written agreement, misunderstandings about scope, payment, and
          deliverables can quickly escalate into costly disputes.
        </p>
        <h3 className="text-lg font-semibold mb-2">Types of Business Contracts</h3>
        <p className="text-[var(--muted)] mb-4">
          A Service Agreement is the most common type of business contract, used when one party
          provides professional services to another. A Freelance Contract is specifically designed
          for independent contractor relationships and typically includes provisions for intellectual
          property assignment. A Consulting Agreement is similar but often includes provisions for
          the consultant to retain ownership of their pre-existing methodologies and frameworks.
          A Maintenance Contract establishes an ongoing relationship for recurring services and
          often includes auto-renewal provisions.
        </p>
        <h3 className="text-lg font-semibold mb-2">Essential Contract Clauses</h3>
        <p className="text-[var(--muted)] mb-4">
          Every business contract should include several key provisions. The scope of work defines
          exactly what services will be provided and what deliverables are expected. Payment terms
          specify the amount, schedule, and method of payment. The term clause defines when the
          contract starts and ends. Termination provisions explain how either party can end the
          agreement early. Confidentiality clauses protect sensitive business information. And the
          governing law clause determines which state's laws apply in the event of a dispute.
        </p>
        <h3 className="text-lg font-semibold mb-2">When to Use a Contract Template vs. an Attorney</h3>
        <p className="text-[var(--muted)] mb-4">
          Contract templates are a great starting point for straightforward business relationships
          where the scope and terms are clearly defined. They save time and money for routine
          engagements. However, for high-value contracts, complex arrangements, or situations
          involving significant risk, it is worth investing in an attorney who can customize the
          agreement to your specific needs and ensure compliance with applicable laws. Many
          small businesses use templates for day-to-day contracts and engage an attorney for
          larger or more complex deals.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.docusign.com"
        label="Sign Contracts Electronically with DocuSign"
        description="Send contracts for e-signature, track signing status in real time, and store executed agreements securely in the cloud."
        sponsored
      />
    </div>
  );
}
