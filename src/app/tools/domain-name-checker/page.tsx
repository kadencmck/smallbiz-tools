"use client";

import { useState, useMemo } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const TLD_OPTIONS = [
  { tld: ".com", desc: "Most trusted and recognized", popularity: "Essential" },
  { tld: ".co", desc: "Popular startup alternative", popularity: "High" },
  { tld: ".io", desc: "Favored by tech companies", popularity: "High" },
  { tld: ".net", desc: "Classic alternative to .com", popularity: "Medium" },
  { tld: ".org", desc: "Best for nonprofits & orgs", popularity: "Medium" },
  { tld: ".store", desc: "Great for e-commerce", popularity: "Niche" },
  { tld: ".shop", desc: "Another e-commerce option", popularity: "Niche" },
  { tld: ".app", desc: "Perfect for software/apps", popularity: "Niche" },
];

const PREFIXES = ["get", "try", "use", "my", "the", "go", "hey", "hello"];
const SUFFIXES = ["hq", "app", "co", "hub", "labs", "pro", "now", "online"];

function sanitizeName(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "")
    .trim();
}

function generateAlternatives(baseName: string): string[] {
  if (!baseName) return [];
  const alts: string[] = [];

  for (const prefix of PREFIXES) {
    alts.push(prefix + baseName);
  }
  for (const suffix of SUFFIXES) {
    alts.push(baseName + suffix);
  }

  // Abbreviation if multi-word
  const words = baseName.replace(/([A-Z])/g, " $1").trim().split(/\s+/);
  if (words.length > 1) {
    alts.push(words.map((w) => w[0]).join(""));
  }

  return [...new Set(alts)];
}

function getDomainScore(name: string): { score: number; label: string; color: string } {
  let score = 100;
  if (name.length > 15) score -= 20;
  if (name.length > 20) score -= 20;
  if (name.includes("-")) score -= 15;
  if (/\d/.test(name)) score -= 10;
  if (name.length < 4) score -= 10;
  if (name.length <= 8) score += 10;
  if (name.length <= 6) score += 10;
  score = Math.max(0, Math.min(100, score));

  if (score >= 80) return { score, label: "Excellent", color: "text-green-600" };
  if (score >= 60) return { score, label: "Good", color: "text-yellow-600" };
  if (score >= 40) return { score, label: "Fair", color: "text-orange-600" };
  return { score, label: "Needs work", color: "text-red-600" };
}

function namecheapUrl(domain: string): string {
  return `https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(domain)}`;
}

function godaddyUrl(domain: string): string {
  return `https://www.godaddy.com/domainsearch/find?domainToCheck=${encodeURIComponent(domain)}`;
}

const domainFaqs = [
  {
    q: "Should I always choose a .com domain for my business?",
    a: "While .com is still the most trusted and widely recognized domain extension, it is not always necessary. If your ideal .com is taken, extensions like .co, .io, and .net are legitimate alternatives that many successful businesses use. However, if the .com is available and within your budget, it is generally the safest choice since customers instinctively type .com and it carries the most credibility.",
  },
  {
    q: "How much does it cost to register a domain name?",
    a: "Standard domain registration typically costs between $8 and $15 per year for common extensions like .com, .net, and .org. Newer extensions like .io or .app may cost $25 to $50 per year. Premium or previously registered domains can cost significantly more through domain marketplaces. Always check renewal prices too, as some registrars offer low first-year pricing but charge more for renewals.",
  },
  {
    q: "What should I do if the domain name I want is already taken?",
    a: "You have several options. Try adding a prefix like 'get,' 'try,' or 'use' before your name, or a suffix like 'hq,' 'app,' or 'hub' after it. You can also try alternative TLDs, check if the owner is willing to sell through a WHOIS lookup, or use a domain broker service. This tool generates multiple alternative name ideas automatically to help you find available options.",
  },
  {
    q: "How long should my domain name be?",
    a: "Shorter domain names are generally better. Aim for under 15 characters, excluding the extension. Short names are easier to remember, faster to type, and less prone to typos. The most valuable domains are typically 4 to 8 characters long. Avoid abbreviations that are not widely recognized, as they can confuse potential visitors who hear your domain name spoken aloud.",
  },
  {
    q: "Should I use hyphens or numbers in my domain name?",
    a: "Avoid hyphens and numbers whenever possible. They make your domain harder to communicate verbally, look less professional, and are frequently associated with spam sites. When you tell someone your website address, they will likely forget the hyphen or number placement. If you cannot find a clean alphabetic domain, it is better to choose a different name than to add hyphens or numbers.",
  },
  {
    q: "Do I need to buy multiple domain extensions for my business?",
    a: "It is a good practice to register your brand name with at least the .com and one or two alternative extensions to protect your brand and prevent competitors from registering similar domains. At minimum, secure the .com version even if you use a different extension as your primary domain. You can redirect the additional domains to your main website.",
  },
];

type TabMode = "checker" | "compare";

export default function DomainNameChecker() {
  const [input, setInput] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TabMode>("checker");
  const [compareNames, setCompareNames] = useState<string[]>(["", "", ""]);
  const [showCompare, setShowCompare] = useState(false);

  const baseName = useMemo(() => sanitizeName(input), [input]);
  const domainScore = useMemo(() => getDomainScore(baseName), [baseName]);
  const alternatives = useMemo(() => generateAlternatives(baseName), [baseName]);

  function handleSearch() {
    if (baseName.length > 0) setShowResults(true);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSearch();
  }

  function handleCopyAll() {
    const primary = TLD_OPTIONS.map(({ tld }) => baseName + tld);
    const alts = alternatives.map((a) => a + ".com");
    const text = `Domain suggestions for "${baseName}"\n\nPrimary options:\n${primary.join("\n")}\n\nAlternative ideas:\n${alts.join("\n")}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handlePrint() {
    window.print();
  }

  function handleCompare() {
    const filled = compareNames.filter((n) => sanitizeName(n).length > 0);
    if (filled.length >= 2) setShowCompare(true);
  }

  const comparedDomains = compareNames
    .map((n) => sanitizeName(n))
    .filter((n) => n.length > 0)
    .map((name) => ({
      name,
      score: getDomainScore(name),
      length: name.length,
      hasHyphens: name.includes("-"),
      hasNumbers: /\d/.test(name),
      alternatives: generateAlternatives(name).length,
    }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Domain Name Checker</h1>
      <p className="text-[var(--muted)] mb-8">
        Enter your business or brand name to generate domain suggestions and check
        availability on popular registrars.
      </p>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-8 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab("checker")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "checker" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Domain Checker
        </button>
        <button
          onClick={() => setActiveTab("compare")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "compare" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Compare Names
        </button>
      </div>

      {activeTab === "compare" && (
        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-sm text-[var(--muted)] mb-4">Enter 2-3 domain names to compare them side by side.</p>
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            {compareNames.map((name, i) => (
              <input
                key={i}
                type="text"
                value={name}
                onChange={(e) => {
                  const updated = [...compareNames];
                  updated[i] = e.target.value;
                  setCompareNames(updated);
                  setShowCompare(false);
                }}
                placeholder={`Name ${i + 1}`}
                className="flex-1 border border-[var(--border)] rounded-lg px-4 py-2 text-sm"
              />
            ))}
            <button
              onClick={handleCompare}
              disabled={compareNames.filter((n) => sanitizeName(n).length > 0).length < 2}
              className="bg-[var(--accent)] text-white px-6 py-2 rounded-lg font-medium hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 text-sm"
            >
              Compare
            </button>
          </div>

          {showCompare && comparedDomains.length >= 2 && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-[var(--border)] text-sm">
                <thead>
                  <tr className="bg-[var(--surface)]">
                    <th className="border border-[var(--border)] px-4 py-2 text-left">Metric</th>
                    {comparedDomains.map((d) => (
                      <th key={d.name} className="border border-[var(--border)] px-4 py-2 text-left font-mono">{d.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">Score</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className={`border border-[var(--border)] px-4 py-2 font-bold ${d.score.color}`}>
                        {d.score.score}/100 ({d.score.label})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">Length</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className="border border-[var(--border)] px-4 py-2">
                        {d.length} characters {d.length <= 8 ? "(great)" : d.length <= 15 ? "(good)" : "(long)"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">Hyphens</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className="border border-[var(--border)] px-4 py-2">
                        {d.hasHyphens ? "Yes (not recommended)" : "None (good)"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">Numbers</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className="border border-[var(--border)] px-4 py-2">
                        {d.hasNumbers ? "Yes (not ideal)" : "None (good)"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">.com Available</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className="border border-[var(--border)] px-4 py-2">
                        <a href={namecheapUrl(d.name + ".com")} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">Check on Namecheap</a>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-[var(--border)] px-4 py-2 font-medium">Alternative Ideas</td>
                    {comparedDomains.map((d) => (
                      <td key={d.name} className="border border-[var(--border)] px-4 py-2">{d.alternatives} generated</td>
                    ))}
                  </tr>
                </tbody>
              </table>
              <p className="text-xs text-[var(--muted)] mt-2">
                Shorter names with no hyphens or numbers score highest. The best domain is short, memorable, and available as a .com.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "checker" && <>
      {/* Search Input */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setShowResults(false); }}
            onKeyDown={handleKeyDown}
            placeholder="Enter your business or brand name..."
            className="flex-1 border border-[var(--border)] rounded-lg px-4 py-3 text-lg"
          />
          <button
            onClick={handleSearch}
            disabled={!baseName}
            className="bg-[var(--accent)] text-white px-6 py-3 rounded-lg font-medium hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50"
          >
            Search
          </button>
        </div>
        {baseName && (
          <p className="text-sm text-[var(--muted)] mt-2">
            Sanitized name: <span className="font-mono font-medium">{baseName}</span> ({baseName.length} characters)
            {baseName.length > 15 && (
              <span className="text-orange-600 ml-2">
                Consider a shorter name for better memorability
              </span>
            )}
          </p>
        )}
      </div>

      {showResults && baseName && (
        <>
          {/* Copy All / Print Buttons */}
          <div className="max-w-2xl mx-auto mb-4 flex justify-end gap-2">
            <button
              onClick={handlePrint}
              className="text-sm px-3 py-1.5 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
            >
              Print Results
            </button>
            <button
              onClick={handleCopyAll}
              className="text-sm px-3 py-1.5 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
            >
              {copied ? "Copied!" : "Copy all suggestions"}
            </button>
          </div>

          {/* Domain Score */}
          <div className="max-w-2xl mx-auto mb-8 border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--muted)]">Domain Name Score</p>
                <p className={`text-2xl font-bold ${domainScore.color}`}>
                  {domainScore.score}/100 - {domainScore.label}
                </p>
              </div>
              <div className="text-right text-sm text-[var(--muted)]">
                <p>{baseName.length} characters</p>
                <p>{baseName.includes("-") ? "Contains hyphens" : "No hyphens"}</p>
                <p>{/\d/.test(baseName) ? "Contains numbers" : "Letters only"}</p>
              </div>
            </div>
          </div>

          {/* Primary Domain Suggestions */}
          <div className="max-w-2xl mx-auto mb-8">
            <h2 className="text-xl font-semibold mb-4">Domain Options for &ldquo;{baseName}&rdquo;</h2>
            <div className="space-y-3">
              {TLD_OPTIONS.map(({ tld, desc, popularity }) => {
                const fullDomain = baseName + tld;
                return (
                  <div
                    key={tld}
                    className="border border-[var(--border)] rounded-lg p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-[200px]">
                      <p className="font-mono font-semibold text-lg">{fullDomain}</p>
                      <p className="text-sm text-[var(--muted)]">{desc}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          popularity === "Essential"
                            ? "bg-green-100 text-green-700"
                            : popularity === "High"
                            ? "bg-blue-100 text-blue-700"
                            : popularity === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {popularity}
                      </span>
                      <a
                        href={namecheapUrl(fullDomain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm px-3 py-1.5 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
                      >
                        Namecheap
                      </a>
                      <a
                        href={godaddyUrl(fullDomain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm px-3 py-1.5 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
                      >
                        GoDaddy
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Alternative Suggestions */}
          <div className="max-w-2xl mx-auto mb-8">
            <h2 className="text-xl font-semibold mb-2">Alternative Name Ideas</h2>
            <p className="text-sm text-[var(--muted)] mb-4">
              If your preferred domain is taken, try one of these variations:
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {alternatives.map((alt) => {
                const altScore = getDomainScore(alt);
                return (
                  <div
                    key={alt}
                    className="border border-[var(--border)] rounded-lg p-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-mono text-sm font-medium">{alt}.com</p>
                      <p className="text-xs text-[var(--muted)]">
                        {alt.length} chars - <span className={altScore.color}>{altScore.label}</span>
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <a
                        href={namecheapUrl(alt + ".com")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs px-2 py-1 border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
                      >
                        Check
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Domain Tips */}
          <div className="max-w-2xl mx-auto mb-8 border border-[var(--border)] rounded-lg p-6 bg-[var(--surface)]">
            <h2 className="text-lg font-semibold mb-3">Tips for Choosing a Great Domain Name</h2>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold flex-shrink-0">DO</span>
                <span>Keep it short (under 15 characters) and easy to spell</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold flex-shrink-0">DO</span>
                <span>Use .com if possible - it is still the most trusted extension</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold flex-shrink-0">DO</span>
                <span>Make it memorable and easy to say out loud (the &ldquo;radio test&rdquo;)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold flex-shrink-0">DO</span>
                <span>Check for trademark conflicts before purchasing</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold flex-shrink-0">DON&apos;T</span>
                <span>Use hyphens - they look unprofessional and are hard to communicate</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold flex-shrink-0">DON&apos;T</span>
                <span>Use numbers unless they are part of your brand name</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold flex-shrink-0">DON&apos;T</span>
                <span>Pick a name too similar to an existing well-known brand</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600 font-bold flex-shrink-0">DON&apos;T</span>
                <span>Use obscure TLDs for your primary business domain</span>
              </li>
            </ul>
          </div>
        </>
      )}

      </>}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl no-print">
        <h2 className="text-2xl font-semibold mb-4">
          How to Choose the Right Domain Name for Your Business
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Your domain name is often the first impression potential customers have of your
          business online. It serves as your digital address, your brand identity on the
          web, and a critical component of your marketing strategy. Choosing the right
          domain name can influence everything from search engine rankings to customer
          trust and memorability. A good domain name should be short, easy to remember,
          easy to spell, and ideally include keywords related to your business or industry.
          Taking the time to find the perfect domain is an investment that pays dividends
          for years to come.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Understanding Domain Extensions (TLDs)
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The top-level domain (TLD) is the extension that follows your domain name, such
          as .com, .net, or .io. While .com remains the gold standard for businesses due
          to its universal recognition and trustworthiness, the landscape of available TLDs
          has expanded dramatically. Tech startups have popularized .io, while .co has
          become a legitimate alternative when the .com version is unavailable. For
          e-commerce businesses, .store and .shop are purpose-built options. The key is to
          choose a TLD that your target audience will trust and remember. When in doubt,
          .com is almost always the safest choice, and it is worth paying a premium for it
          if the domain is available.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Domain Name Best Practices
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The best domain names share several characteristics. They are short, typically
          under 15 characters, making them easy to type and reducing the chance of typos.
          They avoid hyphens and numbers, which are confusing when spoken aloud and look
          unprofessional. They are brandable, meaning they sound unique and distinctive
          rather than generic. They pass the &ldquo;radio test&rdquo; &mdash; if someone heard your
          domain name on a podcast or radio ad, they should be able to type it correctly
          without hesitation. Before purchasing, always check that the name does not
          infringe on existing trademarks by searching the USPTO trademark database.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          What to Do When Your Ideal Domain Is Taken
        </h3>
        <p className="text-[var(--muted)] mb-4">
          If your first-choice domain name is already registered, you have several options.
          Adding a common prefix like &ldquo;get,&rdquo; &ldquo;try,&rdquo; or &ldquo;use&rdquo; before your name can yield
          available alternatives (think getslack.com before Slack acquired slack.com).
          Similarly, adding a suffix like &ldquo;hq,&rdquo; &ldquo;app,&rdquo; or &ldquo;co&rdquo; can work well. You can
          also try alternative TLDs, though be aware that customers may default to typing
          .com. Some businesses successfully use domain brokers to negotiate purchasing
          existing domains, though this can be expensive. Whatever you choose, secure the
          domain quickly once you find one you like, as good domain names are registered
          constantly.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Always Prioritize .com", text: "People instinctively type .com. If your .com is taken, consider a different name rather than settling for an alternative extension. Your .io visitor might accidentally go to the .com competitor." },
            { title: "Keep It Short and Memorable", text: "The best domains are under 15 characters, easy to spell, and easy to say out loud. If you have to spell it every time you tell someone, pick a different name." },
            { title: "Avoid Hyphens and Numbers", text: "Hyphens and numbers make domains harder to communicate verbally and look less professional. 'best-deals-4-u.com' loses credibility compared to 'bestdeals.com'." },
            { title: "Check Social Media Availability Too", text: "Before committing to a domain, verify the matching username is available on Instagram, X, TikTok, and LinkedIn. Consistent branding across platforms matters." },
            { title: "Register for Multiple Years", text: "Google considers domain registration length as a minor ranking signal. Registering for 2-3 years also protects you from forgetting to renew and losing your domain." },
            { title: "Buy Misspellings and Variations", text: "If your brand name is commonly misspelled, register those variations too and redirect them. It's cheap insurance against losing traffic to typos." },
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
            { step: "Enter your business or brand name", desc: "Type the name you want as a domain. The tool will automatically clean it up by removing spaces, special characters, and converting to lowercase." },
            { step: "Review the domain score", desc: "The tool rates your domain on length, memorability, and best practices. Aim for a score of 80+ for the best results." },
            { step: "Check alternative TLDs", desc: "See how your name looks with different extensions (.com, .co, .io, .net, etc.) and which ones are most suitable for your type of business." },
            { step: "Browse generated alternatives", desc: "If your preferred name is taken, review the prefix and suffix variations the tool generates. Names like 'getbrandname.com' or 'brandnamehq.com' are proven patterns." },
            { step: "Register your domain", desc: "Once you find the right name, register it immediately. Good domains get taken fast. Use a reputable registrar and enable auto-renewal." },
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
          {domainFaqs.map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--surface)] transition-colors"
              >
                <span className="font-medium text-sm pr-4">{faq.q}</span>
                <span className="text-[var(--muted)] flex-shrink-0">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)]">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.namecheap.com/"
        label="Register Your Domain on Namecheap"
        description="Namecheap offers affordable domain registration starting at $5.98/year with free WHOIS privacy protection included. One of the most trusted registrars for small businesses."
        sponsored
      />
      <AffiliateLink
        href="https://www.godaddy.com/"
        label="Search Domains on GoDaddy"
        description="GoDaddy is the world's largest domain registrar with 24/7 support. Find and register your perfect domain name, plus get website hosting and email."
        sponsored
      />
    </div>
  );
}
