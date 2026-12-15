"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

// ── Industry Word Pools ──────────────────────────────────────────────

type IndustryKey = "tech" | "food" | "health" | "finance" | "construction" | "retail" | "creative" | "consulting" | "general";

interface IndustryPool {
  label: string;
  nouns: string[];
  adjectives: string[];
  verbs: string[];
  metaphors: string[];
  tradeWords: string[];
}

const industryPools: Record<IndustryKey, IndustryPool> = {
  tech: {
    label: "Tech / Software",
    nouns: ["Byte", "Node", "Stack", "Pixel", "Circuit", "Signal", "Grid", "Logic", "Data", "Cloud", "Code", "Core", "Link", "Net", "Quantum", "Stream", "Vector", "Cipher", "Matrix", "Synth"],
    adjectives: ["Smart", "Agile", "Rapid", "Digital", "Infinite", "Scalable", "Neural", "Swift", "Stealth", "Hyper", "Nimble", "Atomic", "Modular", "Adaptive", "Precise"],
    verbs: ["Sync", "Deploy", "Parse", "Render", "Compile", "Stream", "Encode", "Iterate", "Automate", "Connect", "Launch", "Scale", "Integrate", "Optimize", "Transmit"],
    metaphors: ["Lighthouse", "Catalyst", "Prism", "Meridian", "Helix", "Orbit", "Atlas", "Zenith", "Forge", "Nexus", "Pulsar", "Horizon", "Vortex", "Pinnacle", "Eclipse"],
    tradeWords: ["Solutions", "Systems", "Labs", "Technologies", "Software", "Digital", "Computing", "Analytics", "Platforms", "AI", "Tech", "Dynamics", "Logic", "Networks", "Innovations"],
  },
  food: {
    label: "Food / Restaurant",
    nouns: ["Kitchen", "Plate", "Harvest", "Spice", "Grain", "Hearth", "Table", "Pantry", "Garden", "Grove", "Morsel", "Basil", "Olive", "Pepper", "Crust", "Ember", "Brine", "Sage", "Saffron", "Clove"],
    adjectives: ["Fresh", "Savory", "Golden", "Rustic", "Artisan", "Wholesome", "Crisp", "Tender", "Wild", "Roasted", "Smoked", "Handmade", "Seasonal", "Organic", "Ripe"],
    verbs: ["Simmer", "Savor", "Nourish", "Gather", "Feast", "Bake", "Brew", "Cure", "Forage", "Toast", "Roast", "Blend", "Pickle", "Steep", "Churn"],
    metaphors: ["Orchard", "Meadow", "Sunrise", "Hearthstone", "Fireside", "Copper", "Willow", "Ivy", "Thyme", "Honeycomb", "Clover", "Amber", "Birch", "Ironstone", "Maple"],
    tradeWords: ["Kitchen", "Eatery", "Bistro", "Cafe", "Grill", "Bakery", "Creamery", "Provisions", "Cookhouse", "Market", "Pantry", "Table", "Fare", "Suppers", "Deli"],
  },
  health: {
    label: "Health / Wellness",
    nouns: ["Vitality", "Bloom", "Pulse", "Balance", "Root", "Aura", "Calm", "Breath", "Summit", "Haven", "Core", "Flow", "Stride", "Peak", "Lotus", "Oasis", "Zen", "Harmony", "Radiance", "Spirit"],
    adjectives: ["Vital", "Pure", "Whole", "Radiant", "Mindful", "Resilient", "Renewed", "Centered", "Luminous", "Serene", "Balanced", "Grounded", "Vibrant", "Nourished", "Holistic"],
    verbs: ["Thrive", "Heal", "Restore", "Renew", "Nourish", "Elevate", "Align", "Awaken", "Flourish", "Sustain", "Revive", "Energize", "Strengthen", "Recharge", "Nurture"],
    metaphors: ["Evergreen", "River", "Aurora", "Horizon", "Mountain", "Spring", "Willow", "Sage", "Coral", "Amber", "Elm", "Meadow", "Dawn", "Harbor", "Summit"],
    tradeWords: ["Wellness", "Health", "Therapeutics", "Care", "Fitness", "Nutrition", "Holistic", "Medical", "Vitality", "Life", "Body", "Mind", "Balance", "Recovery", "Studio"],
  },
  finance: {
    label: "Finance / Accounting",
    nouns: ["Ledger", "Vault", "Capital", "Equity", "Asset", "Summit", "Trust", "Harbor", "Pinnacle", "Sterling", "Reserve", "Keystone", "Compass", "Bastion", "Cornerstone", "Foundation", "Pillar", "Benchmark", "Meridian", "Citadel"],
    adjectives: ["Trusted", "Premier", "Steadfast", "Prudent", "Strategic", "Sovereign", "Fiduciary", "Vested", "Solid", "Enduring", "Secure", "Proven", "Elite", "Principal", "Established"],
    verbs: ["Invest", "Secure", "Prosper", "Compound", "Navigate", "Steward", "Advise", "Optimize", "Diversify", "Safeguard", "Allocate", "Accrue", "Hedge", "Leverage", "Underwrite"],
    metaphors: ["Ironclad", "Lighthouse", "Anchor", "Fortress", "Shield", "Oak", "Granite", "Bedrock", "Helm", "Beacon", "Bulwark", "Rampart", "Sentinel", "Basalt", "Monolith"],
    tradeWords: ["Capital", "Financial", "Advisors", "Partners", "Wealth", "Investments", "Group", "Associates", "Consulting", "Advisory", "Holdings", "Asset Management", "Fiduciary", "Accounting", "Tax"],
  },
  construction: {
    label: "Construction / Trades",
    nouns: ["Hammer", "Beam", "Rafter", "Stone", "Timber", "Iron", "Steel", "Mortar", "Ridge", "Foundation", "Plumb", "Level", "Truss", "Bolt", "Rivet", "Slate", "Concrete", "Girder", "Joist", "Masonry"],
    adjectives: ["Solid", "Rugged", "Built", "Sturdy", "Precision", "Heavy", "Reinforced", "Custom", "Master", "Reliable", "Durable", "Hardened", "Structural", "Industrial", "Robust"],
    verbs: ["Build", "Construct", "Frame", "Raise", "Forge", "Erect", "Craft", "Weld", "Lay", "Install", "Hoist", "Fasten", "Anchor", "Hammer", "Plumb"],
    metaphors: ["Titan", "Atlas", "Cornerstone", "Anvil", "Rampart", "Bastion", "Stronghold", "Bedrock", "Summit", "Pinnacle", "Ironwood", "Granite", "Colossus", "Citadel", "Bulwark"],
    tradeWords: ["Construction", "Builders", "Contracting", "Services", "Renovations", "Homes", "Development", "Masonry", "Plumbing", "Electric", "Roofing", "Carpentry", "Excavation", "Paving", "Restoration"],
  },
  retail: {
    label: "Retail / E-commerce",
    nouns: ["Market", "Cart", "Shelf", "Bazaar", "Boutique", "Gallery", "Emporium", "Trove", "Cache", "Vault", "Aisle", "Display", "Counter", "Nook", "Loft", "Exchange", "Pavilion", "Quarter", "Lane", "Arcade"],
    adjectives: ["Curated", "Select", "Prime", "Choice", "Trending", "Handpicked", "Modern", "Local", "Artisan", "Unique", "Bespoke", "Exclusive", "Premium", "Boutique", "Signature"],
    verbs: ["Shop", "Discover", "Browse", "Find", "Pick", "Style", "Collect", "Deliver", "Source", "Offer", "Curate", "Bundle", "Stock", "Display", "Feature"],
    metaphors: ["Compass", "Lantern", "Mosaic", "Pebble", "Feather", "Thread", "Arrow", "Canopy", "Harbor", "Gem", "Prism", "Loom", "Ivy", "Birch", "Ember"],
    tradeWords: ["Market", "Shop", "Store", "Goods", "Supply", "Co", "Outfitters", "Collective", "Mercantile", "Trading", "Boutique", "Emporium", "Exchange", "Depot", "General"],
  },
  creative: {
    label: "Creative / Design",
    nouns: ["Canvas", "Prism", "Hue", "Muse", "Sketch", "Frame", "Lens", "Palette", "Studio", "Ink", "Pixel", "Thread", "Grain", "Motif", "Contour", "Vignette", "Serif", "Ligature", "Silhouette", "Stencil"],
    adjectives: ["Bold", "Vivid", "Minimal", "Abstract", "Luminous", "Raw", "Polished", "Eclectic", "Handcrafted", "Textured", "Chromatic", "Kinetic", "Refined", "Dynamic", "Tactile"],
    verbs: ["Design", "Create", "Craft", "Shape", "Compose", "Illustrate", "Render", "Envision", "Sculpt", "Animate", "Sketch", "Print", "Brand", "Direct", "Produce"],
    metaphors: ["Ember", "Coral", "Indigo", "Aurora", "Dusk", "Flint", "Amber", "Sage", "Cobalt", "Ivory", "Obsidian", "Vermillion", "Opal", "Sienna", "Sable"],
    tradeWords: ["Studio", "Design", "Creative", "Agency", "Media", "Productions", "Visuals", "Atelier", "Workshop", "Press", "Collective", "Lab", "House", "Brand", "Works"],
  },
  consulting: {
    label: "Consulting / Professional Services",
    nouns: ["Summit", "Bridge", "Compass", "Meridian", "Fulcrum", "Keystone", "Catalyst", "Vantage", "Nexus", "Vertex", "Pinnacle", "Helm", "Harbinger", "Vector", "Tenet", "Praxis", "Acumen", "Rubicon", "Paradigm", "Matrix"],
    adjectives: ["Strategic", "Insight", "Expert", "Leading", "Premier", "Executive", "Principal", "Senior", "Trusted", "Proven", "Visionary", "Decisive", "Authoritative", "Proficient", "Seasoned"],
    verbs: ["Advise", "Guide", "Strategize", "Transform", "Consult", "Navigate", "Optimize", "Align", "Elevate", "Empower", "Mentor", "Facilitate", "Implement", "Architect", "Accelerate"],
    metaphors: ["Lighthouse", "North Star", "Compass", "Beacon", "Horizon", "Vanguard", "Trailhead", "Spire", "Bastion", "Paragon", "Lodestar", "Keystone", "Meridian", "Zenith", "Waypoint"],
    tradeWords: ["Consulting", "Advisors", "Group", "Partners", "Associates", "Strategy", "Solutions", "Advisory", "Management", "Services", "Insights", "Alliance", "Collective", "Counsel", "Strategies"],
  },
  general: {
    label: "General / Other",
    nouns: ["Apex", "Spark", "Nest", "Hive", "Arc", "Cove", "Mesa", "Glen", "Fern", "Cedar", "Aspen", "Maple", "Birch", "Pine", "Flint", "Cobalt", "Onyx", "Jade", "Pearl", "Coral"],
    adjectives: ["Bright", "Swift", "True", "Bold", "Elite", "Agile", "Prime", "Keen", "Noble", "Vivid", "Steadfast", "Resolute", "Dynamic", "Genuine", "Maverick"],
    verbs: ["Rise", "Launch", "Grow", "Thrive", "Lead", "Pioneer", "Build", "Drive", "Unite", "Propel", "Ignite", "Forge", "Rally", "Kindle", "Venture"],
    metaphors: ["Phoenix", "Atlas", "Titan", "Mercury", "Orion", "Summit", "Harbor", "Beacon", "Arrow", "Evergreen", "Hawk", "Redwood", "Compass", "Ember", "Trident"],
    tradeWords: ["Co", "Group", "Works", "Hub", "Collective", "Ventures", "Enterprise", "Company", "Partners", "Agency", "Industries", "Global", "United", "Alliance", "Foundry"],
  },
};

const founderNames = ["Smith", "Hayes", "Brooks", "Morgan", "Ellis", "Parker", "Carter", "Reed", "Bennett", "Clarke", "Cooper", "Mason", "Walker", "Hunter", "Bailey", "Fletcher", "Turner", "Ward", "Grant", "Cole"];

type NamingStyle = "modern" | "classic" | "playful" | "professional" | "descriptive";

interface GeneratedName {
  id: number;
  name: string;
  strategy: string;
  rationale: string;
  domain: string;
}

// ── Seeded PRNG ──────────────────────────────────────────────────────

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function seededPick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function seededShuffle<T>(arr: T[], rng: () => number): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function hashString(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) & 0xffffffff;
  }
  return hash || 1;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function toDomain(name: string): string {
  return name.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() + ".com";
}

// ── Syllable extraction for portmanteaus ─────────────────────────────

function getSyllables(word: string): string[] {
  const w = word.toLowerCase();
  const vowels = "aeiouy";
  const syls: string[] = [];
  let current = "";
  let prevIsVowel = false;
  for (let i = 0; i < w.length; i++) {
    const isVowel = vowels.includes(w[i]);
    current += w[i];
    if (prevIsVowel && !isVowel && i < w.length - 1) {
      syls.push(current);
      current = "";
    }
    prevIsVowel = isVowel;
  }
  if (current) syls.push(current);
  if (syls.length === 0) return [w];
  return syls;
}

// ── Acronym generation ───────────────────────────────────────────────

function makeAcronym(words: string[]): string | null {
  if (words.length < 2) return null;
  const letters = words.slice(0, 5).map(w => w[0].toUpperCase()).join("");
  if (letters.length < 2 || letters.length > 5) return null;
  if (/[AEIOU]/.test(letters)) return letters;
  return null;
}

// ── Style application ────────────────────────────────────────────────

function applyStyle(name: string, style: NamingStyle): string {
  switch (style) {
    case "playful":
      return name.replace(/\b\w/g, c => c.toUpperCase());
    case "modern":
      if (name.split(" ").length === 2 && name.length < 20) {
        return name.split(" ").map(w => capitalize(w)).join("");
      }
      return name;
    default:
      return name;
  }
}

// ── Main generation ──────────────────────────────────────────────────

function generateNames(
  industry: IndustryKey,
  keywordsRaw: string,
  style: NamingStyle,
  seed: number,
): GeneratedName[] {
  const pool = industryPools[industry];
  const keywords = keywordsRaw
    .split(",")
    .map(k => k.trim())
    .filter(k => k.length > 0);

  const inputHash = hashString(industry + keywordsRaw + style + seed);
  const rng = seededRandom(inputHash);

  const results: GeneratedName[] = [];
  const usedNames = new Set<string>();
  let idCounter = 0;

  function add(name: string, strategy: string, rationale: string) {
    const cleaned = name.replace(/\s+/g, " ").trim();
    const key = cleaned.toLowerCase().replace(/\s/g, "");
    if (usedNames.has(key) || cleaned.length < 3) return;
    usedNames.add(key);
    results.push({
      id: idCounter++,
      name: applyStyle(cleaned, style),
      strategy,
      rationale,
      domain: toDomain(cleaned),
    });
  }

  const shuffledNouns = seededShuffle(pool.nouns, rng);
  const shuffledAdj = seededShuffle(pool.adjectives, rng);
  const shuffledVerbs = seededShuffle(pool.verbs, rng);
  const shuffledMeta = seededShuffle(pool.metaphors, rng);
  const shuffledTrade = seededShuffle(pool.tradeWords, rng);
  const shuffledFounders = seededShuffle(founderNames, rng);

  // Keywords or fallback nouns to work with
  const userWords = keywords.length > 0
    ? keywords.map(k => capitalize(k))
    : [shuffledNouns[0], shuffledNouns[1], shuffledAdj[0]];

  // ── Strategy 1: Descriptive (adjective + keyword + business word) ──
  for (let i = 0; i < 5; i++) {
    const adj = shuffledAdj[i % shuffledAdj.length];
    const noun = keywords.length > 0
      ? capitalize(keywords[i % keywords.length])
      : shuffledNouns[i % shuffledNouns.length];
    const trade = shuffledTrade[i % shuffledTrade.length];

    if (i < 3) {
      add(`${adj} ${noun} ${trade}`, "Descriptive", `Communicates quality ("${adj.toLowerCase()}") and your focus ("${noun.toLowerCase()}") directly`);
    } else {
      add(`${noun} ${trade}`, "Descriptive", `Simple and direct — instantly tells customers what you do`);
    }
  }

  // ── Strategy 2: Compound (merge two relevant words) ────────────────
  for (let i = 0; i < 5; i++) {
    const w1 = userWords[i % userWords.length];
    const w2 = shuffledNouns[(i + 3) % shuffledNouns.length];

    const cutLen = Math.min(w1.length, 3 + Math.floor(rng() * 3));
    const front = w1.slice(0, cutLen);
    const backLen = Math.max(0, w2.length - 3 - Math.floor(rng() * 2));
    const back = w2.slice(backLen);
    const compound = capitalize(front) + back.toLowerCase();
    add(compound, "Compound", `Fuses "${w1.toLowerCase()}" and "${w2.toLowerCase()}" into one memorable brand word`);

    const verb = shuffledVerbs[i % shuffledVerbs.length];
    const nounPart = shuffledNouns[(i + 1) % shuffledNouns.length];
    add(capitalize(verb) + capitalize(nounPart), "Compound", `Action-oriented: "${verb.toLowerCase()}" conveys energy paired with "${nounPart.toLowerCase()}"`);
  }

  // ── Strategy 3: Invented (syllable blend + modern suffix) ──────────
  const inventedSuffixes = ["ify", "ly", "io", "ara", "ova", "ix", "eo", "ia", "ium", "ive"];
  for (let i = 0; i < 5; i++) {
    const baseWord = userWords[i % userWords.length];
    const baseSyls = getSyllables(baseWord);
    const suffix = inventedSuffixes[Math.floor(rng() * inventedSuffixes.length)];
    const stem = baseSyls.length > 1 ? baseSyls[0] : baseWord.slice(0, Math.max(3, baseWord.length - 1));
    const invented = capitalize(stem) + suffix;
    add(invented, "Invented", `Coined from "${baseWord.toLowerCase()}" with a modern suffix — unique and trademarkable`);

    // Portmanteau: blend two keywords or keyword + industry word
    if (keywords.length >= 2 || (keywords.length >= 1 && i < 3)) {
      const wordA = keywords[i % Math.max(keywords.length, 1)];
      const wordB = shuffledNouns[(i + 2) % shuffledNouns.length].toLowerCase();
      const sylsA = getSyllables(wordA);
      const sylsB = getSyllables(wordB);
      const portmanteau = capitalize(sylsA[0]) + sylsB[sylsB.length - 1];
      if (portmanteau.length >= 4 && portmanteau.length <= 12) {
        add(portmanteau, "Invented", `Blends "${wordA}" and "${wordB}" — sounds natural but entirely original`);
      }
    }
  }

  // ── Strategy 4: Metaphor (evocative nature/mythology + trade) ──────
  for (let i = 0; i < 5; i++) {
    const meta = shuffledMeta[i % shuffledMeta.length];
    const trade = shuffledTrade[(i + 2) % shuffledTrade.length];

    add(`${meta} ${trade}`, "Metaphor", `"${meta}" evokes strength and aspiration — memorable without being literal`);

    if (i < 3) {
      const adj = shuffledAdj[(i + 5) % shuffledAdj.length];
      add(`${adj} ${meta}`, "Metaphor", `Pairs an aspirational quality with a vivid image customers remember`);
    }
  }

  // ── Strategy 5: Acronym (pronounceable abbreviations) ──────────────
  const acronymSources = [...userWords, ...shuffledNouns.slice(0, 3)];
  for (let i = 0; i < 4; i++) {
    const start = Math.floor(rng() * Math.max(1, acronymSources.length - 2));
    const slice = acronymSources.slice(start, start + 2 + Math.floor(rng() * 2));
    const acr = makeAcronym(slice);
    if (acr) {
      const trade = shuffledTrade[(i + 4) % shuffledTrade.length];
      add(`${acr} ${trade}`, "Acronym", `Short, punchy initials (${slice.join(", ")}) paired with what you do`);
    }
  }

  // ── Strategy 6: Classic ([Word] & [Word] / [Word] [Trade] Co.) ─────
  for (let i = 0; i < 4; i++) {
    const founder = shuffledFounders[i % shuffledFounders.length];
    const founder2 = shuffledFounders[(i + 1) % shuffledFounders.length];
    const tradeName = shuffledTrade[(i + 3) % shuffledTrade.length];
    add(`${founder} & ${founder2} ${tradeName}`, "Classic", `Timeless partnership format — conveys heritage and personal accountability`);

    const noun = shuffledNouns[(i + 5) % shuffledNouns.length];
    const trade2 = shuffledTrade[(i + 1) % shuffledTrade.length];
    add(`${noun} ${trade2} Co.`, "Classic", `Traditional business styling — builds trust through classic naming convention`);
  }

  return results.slice(0, 30);
}

// ── Strategy Color Map ──────────────────────────────────────────────

const strategyColors: Record<string, string> = {
  "Descriptive": "border-blue-400 bg-blue-50 text-blue-700",
  "Compound": "border-emerald-400 bg-emerald-50 text-emerald-700",
  "Invented": "border-purple-400 bg-purple-50 text-purple-700",
  "Metaphor": "border-amber-400 bg-amber-50 text-amber-700",
  "Acronym": "border-rose-400 bg-rose-50 text-rose-700",
  "Classic": "border-orange-400 bg-orange-50 text-orange-700",
};

// ── Component ────────────────────────────────────────────────────────

export default function BusinessNameGenerator() {
  const [industry, setIndustry] = useState<IndustryKey>("general");
  const [keywords, setKeywords] = useState("");
  const [activeTab, setActiveTab] = useState<"generate" | "favorites">("generate");
  const [style, setStyle] = useState<NamingStyle>("modern");
  const [names, setNames] = useState<GeneratedName[]>([]);
  const [favorites, setFavorites] = useState<GeneratedName[]>([]);
  const [seedCounter, setSeedCounter] = useState(0);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleGenerate = useCallback(() => {
    const newSeed = seedCounter + 1;
    setSeedCounter(newSeed);
    setNames(generateNames(industry, keywords, style, newSeed));
    setHasGenerated(true);
  }, [industry, keywords, style, seedCounter]);

  const handleGenerateMore = useCallback(() => {
    const newSeed = seedCounter + 7;
    setSeedCounter(newSeed);
    setNames(generateNames(industry, keywords, style, newSeed));
  }, [industry, keywords, style, seedCounter]);

  const toggleFavorite = useCallback((item: GeneratedName) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.name === item.name);
      if (exists) return prev.filter(f => f.name !== item.name);
      return [...prev, item];
    });
  }, []);

  const isFavorite = useCallback((name: string) => {
    return favorites.some(f => f.name === name);
  }, [favorites]);

  const handleCopyFavorites = useCallback(() => {
    const text = favorites.map((f, i) => `${i + 1}. ${f.name} (${f.strategy}) — ${f.domain}`).join("\n");
    navigator.clipboard.writeText(text);
  }, [favorites]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Business Name Generator</h1>
        <p className="text-[var(--muted)]">
          Generate creative, industry-specific business name ideas using six different naming strategies. Free, instant, no signup required.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,2fr] gap-8">
        {/* ── Inputs ────────────────────────────────── */}
        <div className="space-y-5">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Industry / Niche</legend>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value as IndustryKey)}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm bg-white"
            >
              {Object.entries(industryPools).map(([key, pool]) => (
                <option key={key} value={key}>{pool.label}</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Keywords (comma-separated)</legend>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. fresh, organic, local"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <p className="text-xs text-[var(--muted)] mt-1">
              Words that describe your business, products, or values
            </p>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Naming Style</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["modern", "classic", "playful", "professional", "descriptive"] as NamingStyle[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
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

          <button
            onClick={handleGenerate}
            className="w-full px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
          >
            {hasGenerated ? "Generate New Names" : "Generate Names"}
          </button>

          {hasGenerated && (
            <button
              onClick={handleGenerateMore}
              className="w-full px-4 py-3 border border-[var(--accent)] text-[var(--accent)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
            >
              Generate More
            </button>
          )}

          {/* ── Favorites Shortlist ────────────────── */}
          {favorites.length > 0 && (
            <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-sm">Favorites ({favorites.length})</h3>
                <button
                  onClick={handleCopyFavorites}
                  className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors border border-[var(--border)] rounded px-2 py-1"
                >
                  Copy All Favorites
                </button>
              </div>
              <ul className="space-y-1">
                {favorites.map((f) => (
                  <li key={f.id} className="flex justify-between items-center text-sm">
                    <span className="font-medium">{f.name}</span>
                    <button
                      onClick={() => toggleFavorite(f)}
                      className="text-xs text-[var(--muted)] hover:text-red-500 ml-2"
                      aria-label={`Remove ${f.name} from favorites`}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ── Results ───────────────────────────────── */}
        <div>
          {!hasGenerated ? (
            <div className="border border-[var(--border)] border-dashed rounded-lg p-12 text-center">
              <p className="text-[var(--muted)] text-lg mb-2">Choose your industry, add keywords, and click Generate</p>
              <p className="text-[var(--muted)] text-sm">
                You will get 20-30 unique names across six different naming strategies: descriptive, compound, invented, metaphor, acronym, and classic formats.
              </p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Generated Names ({names.length})</h2>
              </div>
              <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-3">
                {names.map((item) => {
                  const fav = isFavorite(item.name);
                  const colorClass = strategyColors[item.strategy] || "border-gray-400 bg-gray-50 text-gray-700";
                  return (
                    <div
                      key={item.id}
                      className={`border rounded-lg p-4 transition-colors ${
                        fav ? "border-[var(--accent)] bg-[var(--surface)]" : "border-[var(--border)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-lg">{item.name}</span>
                            <span className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full border ${colorClass}`}>
                              {item.strategy}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--muted)] mt-1">{item.rationale}</p>
                          <p className="text-xs text-[var(--muted)] mt-2">
                            {item.domain}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleFavorite(item)}
                          className={`shrink-0 px-3 py-1 rounded text-sm border transition-colors ${
                            fav
                              ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--surface)]"
                              : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          }`}
                          aria-label={fav ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
                        >
                          {fav ? "Saved" : "Save"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── How-To Section (5 steps) ─────────────────── */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-6">
          How to Use This Business Name Generator
        </h2>
        <ol className="space-y-4 list-decimal list-inside">
          <li className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Select your industry.</strong>{" "}
            Pick the category closest to your business from the dropdown. This ensures every generated name uses vocabulary, metaphors, and trade words that fit your field. A bakery will get food-centric names, not tech jargon.
          </li>
          <li className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Enter two to four keywords.</strong>{" "}
            Type comma-separated words that capture what makes your business different — your specialty, values, or unique selling point. The generator weaves these into every naming strategy for personalized results.
          </li>
          <li className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Choose a naming style.</strong>{" "}
            Modern creates sleek compound words. Classic produces traditional formats. Playful adds energy. Professional emphasizes authority. Descriptive prioritizes clarity. Try multiple styles to see the same concepts expressed differently.
          </li>
          <li className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Save favorites and generate more.</strong>{" "}
            Click the Save button on any name you like to add it to your shortlist. Hit Generate More for a fresh batch. Most entrepreneurs review 50 to 100 names before finding the one that clicks.
          </li>
          <li className="text-[var(--muted)]">
            <strong className="text-[var(--foreground)]">Validate your top picks.</strong>{" "}
            Copy your favorites list and check domain availability through a registrar. Search the USPTO trademark database and your state&apos;s business registry. Test the name out loud, over the phone, and on a mock business card before committing.
          </li>
        </ol>
      </section>

      {/* ── Tips Section (6 tips) ─────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Naming Tips &amp; Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Match Name to Naming Strategy", text: "Different businesses benefit from different naming approaches. A law firm works best with a Classic name (e.g., 'Bennett & Clarke Legal'), while a SaaS startup shines with an Invented name (e.g., 'Syncova'). Let your industry guide your choice." },
            { title: "Check Domain Availability First", text: "Before falling in love with a name, verify that the .com domain (or your preferred extension) is available. A great name without a matching domain creates branding headaches. Each generated name shows the suggested .com domain." },
            { title: "Say It Out Loud 10 Times", text: "Test how the name sounds when spoken in conversation, on a phone call, and in a podcast intro. If people frequently ask you to spell it, consider a simpler option. Compound and invented names especially need the phone test." },
            { title: "Search Trademark Databases", text: "Check the USPTO trademark database and your state business registry before committing. Invented names are safest since they are unique by design. Descriptive names face the highest risk of conflicts." },
            { title: "Consider Future Growth", text: "Avoid names that box you into a single product or location. 'Denver Cupcakes' limits you if you expand. Metaphor and invented names give you the most flexibility to grow into new products, markets, or geographies." },
            { title: "Save and Compare, Don't Decide Immediately", text: "Use the favorites feature to save every name that catches your eye. Sleep on it. Share your top five with potential customers and partners. The name that keeps coming back to mind after a few days is usually the right one." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Naming Strategies Comparison Table ─────── */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Naming Strategy Comparison</h2>
        <p className="text-sm text-[var(--muted)] mb-4">
          Each naming strategy has different strengths. Use this table to pick the right approach for your business goals.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Strategy</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Best For</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Trademark Strength</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Example</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Descriptive", "Clarity-first businesses", "Weak", "Swift Digital Solutions"],
                ["Compound", "Startups, tech companies", "Medium", "BuildForge"],
                ["Invented", "Brands seeking uniqueness", "Very Strong", "Syncova"],
                ["Metaphor", "Aspirational brands", "Strong", "Pinnacle Consulting"],
                ["Acronym", "Professional services", "Medium", "NVC Analytics"],
                ["Classic", "Law, finance, partnerships", "Medium", "Bennett & Clarke Co."],
              ].map(([strategy, bestFor, trademark, example], i) => (
                <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]"}>
                  <td className="px-4 py-2 font-medium border-b border-[var(--border)]">{strategy}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{bestFor}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{trademark}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)] text-[var(--muted)]">{example}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

      {/* ── FAQ Section (6 questions) ─────────────────── */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "What naming strategies does this generator use?",
              a: "This generator uses six proven strategies: Descriptive (adjective + keyword + business word), Compound (two relevant words merged), Invented (syllable blends with modern suffixes like -ify, -ly, -io), Metaphor (evocative nature and mythology words paired with trade terms), Acronym (pronounceable abbreviations from keyword combos), and Classic (traditional formats like Word & Word or Word Trade Co.). These are the same approaches professional branding agencies use."
            },
            {
              q: "How do I choose the right naming style?",
              a: "Modern style creates sleek, tech-forward names by merging words together (e.g., 'BuildForge'). Classic produces traditional business names with ampersands and 'Co.' suffixes. Playful adds energy and approachability with capitalization. Professional emphasizes authority and trust. Descriptive prioritizes clarity about what you do. Try multiple styles with the same keywords to see which direction resonates with your brand."
            },
            {
              q: "Should my business name match my domain name?",
              a: "Ideally, yes. Having a matching domain makes it easy for customers to find your website and builds brand consistency. If the exact .com is taken, consider alternatives like .co, .io, or adding a word like 'get' or 'try' before your name. Each generated name shows the suggested .com domain so you can check availability right away."
            },
            {
              q: "Which naming strategy is best for trademarking?",
              a: "Invented names are the strongest for trademark protection because they are entirely unique words that did not exist before. Metaphor names are also strong since they use common words in unexpected industry contexts. Descriptive names are the weakest for trademarks since they use generic industry terms. If long-term brand protection matters, lean toward invented or compound names."
            },
            {
              q: "Do I need to trademark my business name?",
              a: "While not legally required, trademarking your business name provides important legal protection against others using a similar name in your industry. Before choosing a name, search the USPTO trademark database to make sure it is not already registered. State-level business name registration provides some local protection but is not as comprehensive as a federal trademark."
            },
            {
              q: "How many names should I review before deciding?",
              a: "Most entrepreneurs review 50 to 100 name options before narrowing down to a final choice. Use the Generate More button multiple times with different keyword combinations. Save everything that catches your eye to your favorites list, then sleep on it for a few days. Shortlist your top five and test them with potential customers before committing."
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
