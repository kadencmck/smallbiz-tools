"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const prefixes = [
  "Nova", "Apex", "Vibe", "Peak", "Flux", "Core", "Bright", "Swift", "Prime", "Nest",
  "Spark", "Bold", "True", "Rise", "Zen", "Craft", "Edge", "Pure", "Next", "Wise",
  "Blue", "Elite", "Alpha", "Pixel", "Cloud", "Iron", "Pulse", "Mint", "Arc", "Hive",
];

const suffixes = [
  "Labs", "Co", "Hub", "Works", "Studio", "Group", "Media", "Tech", "Forge", "Shift",
  "Link", "Path", "Base", "Nest", "Flow", "Ware", "Point", "Craft", "Mind", "Spot",
  "Ly", "ify", "io", "fy", "ly", "able", "ium", "ist", "ix", "eo",
];

const powerWords = [
  "dynamic", "creative", "strategic", "innovative", "agile", "modern", "digital",
  "smart", "rapid", "trusted", "premier", "global", "expert", "proven", "leading",
];

const industryMap: Record<string, string[]> = {
  tech: ["Byte", "Data", "Code", "Net", "Cyber", "Dev", "App", "Logic", "Stack", "Node"],
  food: ["Fresh", "Savory", "Harvest", "Kitchen", "Plate", "Feast", "Spice", "Grain", "Bite", "Toast"],
  health: ["Vital", "Well", "Care", "Life", "Heal", "Thrive", "Glow", "Bloom", "Fit", "Cure"],
  finance: ["Capital", "Ledger", "Vault", "Fund", "Trust", "Equity", "Profit", "Asset", "Worth", "Sage"],
  retail: ["Market", "Shop", "Store", "Cart", "Deal", "Trend", "Style", "Pick", "Choice", "Goods"],
  creative: ["Ink", "Muse", "Canvas", "Prism", "Hue", "Sketch", "Design", "Color", "Frame", "Lens"],
  default: ["Pro", "Max", "One", "All", "Key", "Top", "Best", "Go", "Up", "Sure"],
};

const styleModifiers: Record<string, (words: string[]) => string[]> = {
  professional: (words) => words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)),
  creative: (words) => words.map((w, i) => (i % 2 === 0 ? w.toLowerCase() : w.toUpperCase())),
  modern: (words) => words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()),
  fun: (words) => words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)),
};

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const result = [...arr];
  let s = seed;
  for (let i = result.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function generateNames(
  keywords: string,
  style: string,
  wordCount: number,
  seed: number
): string[] {
  const keywordList = keywords
    .split(/[,\s]+/)
    .filter(Boolean)
    .map((w) => w.trim().toLowerCase());

  const industry = keywordList.find((k) => k in industryMap) || "default";
  const industryWords = industryMap[industry] || industryMap.default;

  const allParts = [
    ...prefixes,
    ...industryWords,
    ...keywordList.filter((k) => k.length > 2).map((w) => w.charAt(0).toUpperCase() + w.slice(1)),
  ];

  const shuffledParts = seededShuffle(allParts, seed);
  const shuffledSuffixes = seededShuffle(suffixes, seed + 1);
  const shuffledPower = seededShuffle(powerWords, seed + 2);

  const names: string[] = [];
  const usedNames = new Set<string>();

  function addUnique(name: string) {
    const cleaned = name.replace(/\s+/g, " ").trim();
    if (!usedNames.has(cleaned.toLowerCase())) {
      usedNames.add(cleaned.toLowerCase());
      names.push(cleaned);
    }
  }

  for (let i = 0; i < 30 && names.length < 20; i++) {
    const p = shuffledParts[i % shuffledParts.length];
    const s = shuffledSuffixes[i % shuffledSuffixes.length];

    if (wordCount === 1) {
      addUnique(p + s);
      addUnique(p + s.toLowerCase());
    } else if (wordCount === 2) {
      addUnique(p + " " + s);
      const ind = industryWords[i % industryWords.length];
      addUnique(p + " " + ind);
    } else {
      const pw = shuffledPower[i % shuffledPower.length];
      const cap = pw.charAt(0).toUpperCase() + pw.slice(1);
      addUnique(p + " " + cap + " " + s);
      addUnique(p + " & " + s);
    }
  }

  const modifier = styleModifiers[style] || styleModifiers.professional;
  return names.slice(0, 20).map((name) => {
    const parts = name.split(/(\s+|&)/);
    const words = parts.filter((p) => p.trim() && p !== "&");
    const modified = modifier(words);
    let result = "";
    let wi = 0;
    for (const part of parts) {
      if (part.trim() && part !== "&") {
        result += modified[wi] || part;
        wi++;
      } else {
        result += part;
      }
    }
    return result;
  });
}

export default function BusinessNameGenerator() {
  const [keywords, setKeywords] = useState("tech");
  const [style, setStyle] = useState("professional");
  const [wordCount, setWordCount] = useState(2);
  const [seed, setSeed] = useState(42);
  const [names, setNames] = useState<string[]>(() =>
    generateNames("tech", "professional", 2, 42)
  );
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiedNames, setCopiedNames] = useState(false);

  const handleCopyNames = useCallback(() => {
    const text = names.map((name, i) => `${i + 1}. ${name} — ${name.replace(/\s+/g, "").toLowerCase()}.com`).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopiedNames(true);
      setTimeout(() => setCopiedNames(false), 2000);
    });
  }, [names]);

  const handleGenerate = useCallback(() => {
    const newSeed = seed + 7;
    setSeed(newSeed);
    setNames(generateNames(keywords, style, wordCount, newSeed));
  }, [keywords, style, wordCount, seed]);

  const handleInputChange = useCallback(
    (newKeywords: string, newStyle: string, newWordCount: number) => {
      setNames(generateNames(newKeywords, newStyle, newWordCount, seed));
    },
    [seed]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Name Generator</h1>
        <p className="text-[var(--muted)]">
          Generate creative business name ideas based on your industry and style preferences. Free, instant, no signup.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,2fr] gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Industry / Keywords</legend>
            <input
              type="text"
              value={keywords}
              onChange={(e) => {
                setKeywords(e.target.value);
                handleInputChange(e.target.value, style, wordCount);
              }}
              placeholder="e.g. tech, food, health, finance"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <p className="text-xs text-[var(--muted)] mt-1">
              Try: tech, food, health, finance, retail, creative
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Style</legend>
            <div className="grid grid-cols-2 gap-2">
              {["professional", "creative", "modern", "fun"].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setStyle(s);
                    handleInputChange(keywords, s, wordCount);
                  }}
                  className={`px-3 py-2 rounded text-sm capitalize transition-colors ${
                    style === s
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Word Count</legend>
            <div className="flex gap-2">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    setWordCount(n);
                    handleInputChange(keywords, style, n);
                  }}
                  className={`flex-1 px-3 py-2 rounded text-sm transition-colors ${
                    wordCount === n
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {n} {n === 1 ? "word" : "words"}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            onClick={handleGenerate}
            className="w-full px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
          >
            Regenerate Names
          </button>
        </div>

        {/* Results */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Generated Names ({names.length})</h2>
            <button
              onClick={handleCopyNames}
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors border border-[var(--border)] rounded px-3 py-1"
            >
              {copiedNames ? "Copied!" : "Copy All Names"}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {names.map((name, i) => (
              <div
                key={i}
                className="border border-[var(--border)] rounded-lg p-4 hover:bg-[var(--surface)] transition-colors"
              >
                <div className="font-semibold text-lg">{name}</div>
                <div className="text-xs text-[var(--muted)] mt-1">
                  {name.replace(/\s+/g, "").toLowerCase()}.com
                </div>
                <p className="text-xs text-[var(--muted)] mt-1 italic">
                  Check domain availability with your preferred registrar
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Choose the Perfect Business Name
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Choosing a business name is one of the most important decisions an entrepreneur makes. Your business name is the foundation of your brand identity, appearing on everything from your website and business cards to legal documents and marketing materials. A strong name communicates what your company does, resonates with your target audience, and sets you apart from competitors.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Principles for Business Naming</h3>
        <p className="text-[var(--muted)] mb-4">
          The best business names are memorable, easy to spell and pronounce, and relevant to your industry. Keep it short when possible since shorter names are easier for customers to remember and type into a search engine. Consider how the name will look as a logo and whether a matching domain name is available. Avoid names that are too similar to existing businesses in your space, as this can cause legal issues and confuse customers.
        </p>
        <h3 className="text-lg font-semibold mb-2">Testing Your Business Name</h3>
        <p className="text-[var(--muted)] mb-4">
          Before committing to a name, test it with potential customers and colleagues. Say it out loud to check how it sounds in conversation. Search for the name online to ensure it is not already in use and check trademark databases. Verify that social media handles are available. A name that works well on paper may not sound right when spoken, so testing across multiple contexts is essential for finding the right fit for your brand.
        </p>
        <h3 className="text-lg font-semibold mb-2">Domain Name Considerations</h3>
        <p className="text-[var(--muted)] mb-4">
          In today&apos;s digital world, securing a matching domain name is critical. While .com remains the gold standard, alternatives like .io, .co, and industry-specific extensions can work well for modern businesses. Use this generator to brainstorm ideas, then verify domain availability through a domain registrar before making your final decision.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Check Domain Availability First", text: "Before falling in love with a name, verify that the .com domain (or your preferred extension) is available. A great name without a matching domain creates branding headaches." },
            { title: "Say It Out Loud", text: "Test how the name sounds when spoken in conversation, on a phone call, and in a podcast intro. If people frequently ask you to spell it, consider a simpler option." },
            { title: "Search Trademark Databases", text: "Check the USPTO trademark database and your state business registry before committing. Using a name too similar to an existing trademark can lead to costly legal issues." },
            { title: "Think About Future Growth", text: "Avoid names that box you into a single product or location. 'Denver Cupcakes' limits you if you expand to other cities or food categories." },
            { title: "Test with Your Target Audience", text: "Share your top three to five name options with potential customers and ask for honest feedback. What sounds clever to you might confuse your audience." },
            { title: "Grab Social Media Handles Early", text: "Once you narrow down your favorites, check availability on Instagram, LinkedIn, Twitter, and TikTok. Consistent handles across platforms build brand recognition." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      <AffiliateLink
        href="https://www.namecheap.com"
        label="Recommended: Namecheap Domain Registration"
        description="Found a name you love? Secure the matching domain before someone else does. Namecheap offers affordable .com domains starting under $10/year with free privacy protection."
        sponsored
      />

      <AdPlaceholder size="rectangle" />

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "How do I choose a good business name?",
              a: "A good business name should be memorable, easy to spell and pronounce, and relevant to your industry or brand identity. Keep it short (ideally two to three words) so it is easy for customers to remember and search for online. Test the name with friends and potential customers, and make sure it does not have unintended meanings or negative connotations in other languages if you plan to operate internationally."
            },
            {
              q: "Should my business name match my domain name?",
              a: "Ideally, yes. Having a matching domain name makes it easy for customers to find your website and builds brand consistency. If the exact .com domain is not available, consider alternatives like .co, .io, or adding a word like 'get' or 'try' before your name. Check domain availability early in the naming process so you do not fall in love with a name only to discover the domain is taken or prohibitively expensive."
            },
            {
              q: "Do I need to trademark my business name?",
              a: "While not legally required, trademarking your business name provides important legal protection against others using a similar name in your industry. Before choosing a name, search the USPTO trademark database to make sure it is not already registered. You can file a federal trademark application yourself or hire a trademark attorney. State-level business name registration (DBA or LLC filing) provides some local protection but is not as comprehensive as a federal trademark."
            },
            {
              q: "What makes a business name brandable?",
              a: "Brandable names are unique, evoke an emotion or image, and stand out from competitors. They often use creative word combinations, invented words, or unexpected associations rather than generic descriptive terms. Think of names like Spotify, Shopify, or Stripe, which are distinctive and easy to remember. A brandable name gives you more flexibility as your business grows and potentially expands into new products or markets."
            },
            {
              q: "Can I change my business name later?",
              a: "Yes, but changing your business name can be costly and disruptive. You will need to update legal registrations, business licenses, bank accounts, marketing materials, signage, website, and social media profiles. You may also lose brand recognition and SEO authority you have built over time. It is worth investing extra time upfront to choose a name you can grow with rather than planning to rebrand later."
            },
            {
              q: "Should I use my own name for my business?",
              a: "Using your personal name works well for personal brands, consulting firms, law practices, and freelance businesses where your reputation is the primary selling point. However, it can limit your options if you eventually want to sell the business or bring on partners. A distinct business name is generally better for companies that aim to grow beyond a single person, as it creates a separate brand identity with its own equity and recognition."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="ml-4 shrink-0 text-[var(--muted)]">{openFaq === i ? "\u2212" : "+"}</span>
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
    </div>
  );
}
