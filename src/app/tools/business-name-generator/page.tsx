"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";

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
          <h2 className="text-lg font-semibold mb-4">Generated Names ({names.length})</h2>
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

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
