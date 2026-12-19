"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type TabMode = "generator" | "guide";
type Tone = "professional" | "casual" | "fun" | "bold";

interface BioResult {
  platform: string;
  bio: string;
  charLimit: number;
  icon: string;
}

const platformLimits: Record<string, { limit: number; icon: string }> = {
  Instagram: { limit: 150, icon: "IG" },
  LinkedIn: { limit: 300, icon: "in" },
  "Twitter/X": { limit: 160, icon: "X" },
  TikTok: { limit: 80, icon: "TT" },
  Facebook: { limit: 255, icon: "fb" },
  YouTube: { limit: 200, icon: "YT" },
};

function seededHash(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) & 0x7fffffff;
  }
  return hash;
}

function pickFromSeed(arr: string[], seed: number, offset: number): string {
  return arr[((seed + offset * 97) & 0x7fffffff) % arr.length];
}

const toneEmojis: Record<Tone, string[]> = {
  professional: ["\u{1F4BC}", "\u{2728}", "\u{1F3AF}", "\u{1F4C8}", "\u{1F31F}"],
  casual: ["\u{1F44B}", "\u{2615}", "\u{1F60A}", "\u{1F33F}", "\u{270C}\uFE0F"],
  fun: ["\u{1F389}", "\u{1F525}", "\u{1F680}", "\u{1F308}", "\u{1F381}"],
  bold: ["\u{1F4A5}", "\u{26A1}", "\u{1F525}", "\u{1F3C6}", "\u{1F947}"],
};

const toneConnectors: Record<Tone, string[]> = {
  professional: ["Specializing in", "Expert in", "Delivering", "Focused on", "Providing"],
  casual: ["All about", "Bringing you", "Here for", "Sharing", "Helping with"],
  fun: ["Making magic with", "Obsessed with", "Serving up", "Living for", "Bringing the vibes with"],
  bold: ["Dominating", "Crushing it in", "Leading the charge in", "Redefining", "Disrupting"],
};

const toneCTAs: Record<Tone, string[]> = {
  professional: ["Learn more below", "Get in touch", "Connect with us", "Explore our work", "Schedule a consultation"],
  casual: ["Check us out", "Come say hi", "Let's chat", "See what we're up to", "Drop us a line"],
  fun: ["Let's gooo", "Join the fun", "Hop in", "Come hang", "Don't be a stranger"],
  bold: ["Take action now", "Level up today", "Start now", "Make the move", "Join the movement"],
};

function generateBios(
  businessName: string,
  industry: string,
  offerings: string[],
  tone: Tone,
  cta: string,
  website: string
): BioResult[] {
  const name = businessName.trim() || "Your Business";
  const ind = industry.trim() || "business";
  const cleanOfferings = offerings.filter((o) => o.trim());
  const seed = seededHash(name + ind + cleanOfferings.join("") + tone);

  const connector = pickFromSeed(toneConnectors[tone], seed, 0);
  const ctaPhrase = cta.trim() || pickFromSeed(toneCTAs[tone], seed, 1);
  const emoji1 = pickFromSeed(toneEmojis[tone], seed, 2);
  const emoji2 = pickFromSeed(toneEmojis[tone], seed, 3);
  const urlStr = website.trim() ? `\n${website.trim()}` : "";
  const offeringStr = cleanOfferings.length > 0 ? cleanOfferings.join(" | ") : ind;
  const offeringList = cleanOfferings.length > 0 ? cleanOfferings.join(", ") : ind;
  const firstOffering = cleanOfferings.length > 0 ? cleanOfferings[0] : ind;

  const results: BioResult[] = [];

  // Instagram (150 chars)
  const igBios = [
    `${emoji1} ${name} | ${offeringStr}\n${connector} ${ind.toLowerCase()}\n${ctaPhrase}${urlStr}`,
    `${name}\n${connector} ${firstOffering.toLowerCase()}\n${emoji2} ${ctaPhrase}${urlStr}`,
    `${emoji1} ${offeringStr}\nby ${name}\n${ctaPhrase}${urlStr}`,
  ];
  const igBio = igBios[seed % igBios.length];
  results.push({
    platform: "Instagram",
    bio: igBio.slice(0, 150),
    charLimit: 150,
    icon: platformLimits.Instagram.icon,
  });

  // LinkedIn (300 chars)
  const liBios = [
    `${name} | ${connector} ${offeringList.toLowerCase()} for the ${ind.toLowerCase()} industry. We help businesses achieve measurable results through dedicated expertise. ${ctaPhrase}.${urlStr}`,
    `${connector} ${offeringList.toLowerCase()} | ${name} is a trusted partner in ${ind.toLowerCase()}. Our team delivers solutions that drive real business outcomes. ${ctaPhrase}.${urlStr}`,
    `${name} empowers ${ind.toLowerCase()} professionals with ${offeringList.toLowerCase()}. ${connector} solutions that matter. ${ctaPhrase}.${urlStr}`,
  ];
  const liBio = liBios[(seed + 1) % liBios.length];
  results.push({
    platform: "LinkedIn",
    bio: liBio.slice(0, 300),
    charLimit: 300,
    icon: platformLimits.LinkedIn.icon,
  });

  // Twitter/X (160 chars)
  const twBios = [
    `${name} ${emoji1} ${connector} ${firstOffering.toLowerCase()} | ${ind} | ${ctaPhrase}${urlStr}`,
    `${emoji1} ${offeringStr} | ${name} | ${ctaPhrase}${urlStr}`,
    `${connector} ${offeringList.toLowerCase()} ${emoji2} ${name}${urlStr}`,
  ];
  const twBio = twBios[(seed + 2) % twBios.length];
  results.push({
    platform: "Twitter/X",
    bio: twBio.slice(0, 160),
    charLimit: 160,
    icon: platformLimits["Twitter/X"].icon,
  });

  // TikTok (80 chars)
  const ttBios = [
    `${emoji1} ${name} | ${firstOffering}`,
    `${connector} ${firstOffering.toLowerCase()} ${emoji2}`,
    `${name} ${emoji1} ${ind}`,
  ];
  const ttBio = ttBios[(seed + 3) % ttBios.length];
  results.push({
    platform: "TikTok",
    bio: ttBio.slice(0, 80),
    charLimit: 80,
    icon: platformLimits.TikTok.icon,
  });

  // Facebook (255 chars)
  const fbBios = [
    `Welcome to ${name}! ${connector} ${offeringList.toLowerCase()} in the ${ind.toLowerCase()} space. We are passionate about delivering quality and building lasting relationships with our clients. ${ctaPhrase}. ${emoji1}${urlStr}`,
    `${name} provides ${offeringList.toLowerCase()} for the ${ind.toLowerCase()} industry. ${connector} excellence in everything we do. ${ctaPhrase}!${urlStr}`,
    `${emoji1} ${name} - Your trusted partner for ${offeringList.toLowerCase()}. ${connector} ${ind.toLowerCase()} solutions that make a difference. ${ctaPhrase}.${urlStr}`,
  ];
  const fbBio = fbBios[(seed + 4) % fbBios.length];
  results.push({
    platform: "Facebook",
    bio: fbBio.slice(0, 255),
    charLimit: 255,
    icon: platformLimits.Facebook.icon,
  });

  // YouTube (200 chars)
  const ytBios = [
    `${name} | ${connector} ${offeringList.toLowerCase()}. Subscribe for ${ind.toLowerCase()} tips, insights, and behind-the-scenes content. ${ctaPhrase}!${urlStr}`,
    `${emoji1} ${ind} content by ${name}. ${connector} ${firstOffering.toLowerCase()} knowledge. Hit subscribe! ${ctaPhrase}.${urlStr}`,
    `${name} shares expert ${ind.toLowerCase()} content. ${connector} ${offeringList.toLowerCase()}. Subscribe and ${ctaPhrase.toLowerCase()}.${urlStr}`,
  ];
  const ytBio = ytBios[(seed + 5) % ytBios.length];
  results.push({
    platform: "YouTube",
    bio: ytBio.slice(0, 200),
    charLimit: 200,
    icon: platformLimits.YouTube.icon,
  });

  return results;
}

const bioFaqs = [
  {
    q: "What should I include in my social media bio?",
    a: "An effective social media bio should include your business name, a clear description of what you do, your unique value proposition, and a call to action. If space allows, add social proof like years in business, customer count, or awards. Always include a link to your website or landing page where visitors can take the next step.",
  },
  {
    q: "How long should my Instagram bio be?",
    a: "Instagram allows up to 150 characters for your bio. Since this is quite limited, every word needs to count. Use line breaks to improve readability, include relevant keywords for search discoverability, and place your most important information first. Many successful businesses use a combination of short phrases separated by line breaks rather than full sentences.",
  },
  {
    q: "Should I use the same bio on every social media platform?",
    a: "No, you should tailor your bio for each platform. Each platform has different character limits, audience expectations, and cultures. LinkedIn bios should be professional and credential-focused, Instagram bios should be concise and visual, and Twitter/X bios benefit from personality and wit. Adapt your core message to fit the tone and constraints of each platform.",
  },
  {
    q: "How often should I update my social media bio?",
    a: "Review and update your bios at least quarterly, or whenever your business offerings, focus areas, or seasonal promotions change. Your bio is often the first thing new visitors see, so keeping it current ensures it accurately represents your business. Update it immediately after any major business changes like new products, rebranding, or location changes.",
  },
  {
    q: "What tone works best for a business social media bio?",
    a: "The best tone depends on your brand personality and target audience. Professional tones work well for B2B companies, financial services, and healthcare. Casual tones suit lifestyle brands, local businesses, and service providers. Fun or bold tones are great for creative agencies, entertainment, and youth-focused brands. The key is consistency with your overall brand voice.",
  },
];

const PLATFORM_GUIDE = [
  {
    platform: "Instagram",
    icon: "IG",
    charLimit: 150,
    tips: [
      "Use line breaks for scannability",
      "Include searchable keywords in your name field",
      "Add a branded hashtag",
      "Use emojis as visual bullet points",
    ],
    example: "Bright Studio | Digital Marketing\nHelping brands grow online\nFree audit below",
    audience: "Visual-first consumers, millennials, Gen Z, lifestyle and retail brands",
  },
  {
    platform: "LinkedIn",
    icon: "in",
    charLimit: 300,
    tips: [
      "Lead with credentials and expertise",
      "Use industry keywords for search",
      "Mention measurable results",
      "Keep the tone professional but personable",
    ],
    example: "Bright Studio | Digital marketing agency specializing in SEO and paid media for B2B SaaS companies. We've helped 200+ startups increase organic traffic by an average of 3x. Let's connect.",
    audience: "Professionals, B2B decision-makers, recruiters, thought leaders",
  },
  {
    platform: "Twitter/X",
    icon: "X",
    charLimit: 160,
    tips: [
      "Be punchy and personality-driven",
      "Use 1-2 relevant hashtags max",
      "Show your brand voice immediately",
      "Keep it under 120 chars for best impact",
    ],
    example: "We make brands impossible to ignore. SEO, ads, strategy. DM us.",
    audience: "News followers, thought leaders, tech-savvy professionals, real-time engagement",
  },
  {
    platform: "TikTok",
    icon: "TT",
    charLimit: 80,
    tips: [
      "Be ultra-concise, every character counts",
      "Use emojis to save space",
      "Focus on what makes you entertaining or useful",
      "Link to your Linktree or main offer",
    ],
    example: "Marketing tips that actually work",
    audience: "Gen Z, younger millennials, entertainment-seekers, trend-followers",
  },
  {
    platform: "Facebook",
    icon: "fb",
    charLimit: 255,
    tips: [
      "Describe your business clearly for local discovery",
      "Include location if you serve a local area",
      "Add business hours or contact info",
      "Use a welcoming, community-oriented tone",
    ],
    example: "Welcome to Bright Studio! We help small businesses grow with SEO, social media marketing, and paid advertising. Serving the Austin, TX area since 2019. Book a free consultation today!",
    audience: "Local communities, older demographics, families, small business networks",
  },
  {
    platform: "YouTube",
    icon: "YT",
    charLimit: 200,
    tips: [
      "Tell viewers what content to expect",
      "Include an upload schedule if consistent",
      "Add a subscribe CTA",
      "Mention your niche clearly for search",
    ],
    example: "Digital marketing tips for small businesses. New videos every Tuesday. Subscribe for SEO, social media, and advertising strategies that actually work.",
    audience: "Content consumers, learners, how-to seekers, all age groups",
  },
];

export default function SocialMediaBioGenerator() {
  const [activeTab, setActiveTab] = useState<TabMode>("generator");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [offerings, setOfferings] = useState(["", "", ""]);
  const [tone, setTone] = useState<Tone>("professional");
  const [cta, setCta] = useState("");
  const [website, setWebsite] = useState("");
  const [bios, setBios] = useState<BioResult[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [generated, setGenerated] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleGenerate = useCallback(() => {
    const results = generateBios(businessName, industry, offerings, tone, cta, website);
    setBios(results);
    setGenerated(true);
  }, [businessName, industry, offerings, tone, cta, website]);

  const updateOffering = useCallback((idx: number, value: string) => {
    setOfferings((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  }, []);

  const copyBio = useCallback((text: string, idx: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }, []);

  function handlePrint() {
    window.print();
  }

  const handleDownload = useCallback(() => {
    const text = bios.map((b) => `--- ${b.platform} (${b.charLimit} chars) ---\n${b.bio}\n`).join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "social-media-bios.txt";
    a.click();
    URL.revokeObjectURL(url);
  }, [bios]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Social Media Bio Generator</h1>
        <p className="text-[var(--muted)]">
          Generate optimized bios for every social media platform. Enter your business details and get copy-ready bios with character counts.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-6 no-print">
        <button
          onClick={() => setActiveTab("generator")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "generator" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Bio Generator
        </button>
        <button
          onClick={() => setActiveTab("guide")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "guide" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Platform Guide
        </button>
      </div>

      {/* Platform Guide Tab */}
      {activeTab === "guide" && (
        <div className="space-y-4 mb-8">
          <p className="text-[var(--muted)] mb-4">Character limits, audience breakdown, and best practices for every major social platform.</p>
          {PLATFORM_GUIDE.map((p) => (
            <div key={p.platform} className="border border-[var(--border)] rounded-lg overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 bg-[var(--surface)] border-b border-[var(--border)]">
                <span className="text-xs font-bold bg-[var(--accent)] text-white px-2 py-0.5 rounded">{p.icon}</span>
                <span className="font-semibold">{p.platform}</span>
                <span className="text-xs text-[var(--muted)] ml-auto">{p.charLimit} character limit</span>
              </div>
              <div className="p-4 grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Best Practices</h4>
                  <ul className="space-y-1">
                    {p.tips.map((tip, j) => (
                      <li key={j} className="text-sm text-[var(--muted)] flex gap-2">
                        <span className="text-[var(--accent)]">&bull;</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[var(--muted)] mt-3"><strong>Audience:</strong> {p.audience}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Example Bio</h4>
                  <div className="bg-[var(--surface)] rounded p-3 text-sm whitespace-pre-line">{p.example}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "generator" && <div className="grid lg:grid-cols-[1fr,1.5fr] gap-8">
        {/* Form */}
        <div className="space-y-5">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Business Details</legend>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Business Name *</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Bright Studio"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Industry *</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Digital Marketing"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Key Offerings (up to 3)</legend>
            <div className="space-y-2">
              {offerings.map((o, i) => (
                <input
                  key={i}
                  type="text"
                  value={o}
                  onChange={(e) => updateOffering(i, e.target.value)}
                  placeholder={`Offering ${i + 1} (e.g. ${["SEO", "Web Design", "Social Ads"][i]})`}
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Tone</legend>
            <div className="grid grid-cols-2 gap-2">
              {(["professional", "casual", "fun", "bold"] as Tone[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-3 py-2 rounded text-sm capitalize transition-colors ${
                    tone === t
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Optional</legend>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Call to Action</label>
                <input
                  type="text"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                  placeholder="e.g. Book a free consultation"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Website URL</label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://your-site.com"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <button
            onClick={handleGenerate}
            disabled={!businessName.trim() || !industry.trim()}
            className="w-full px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Bios
          </button>
        </div>

        {/* Results */}
        <div>
          {!generated ? (
            <div className="border border-[var(--border)] rounded-lg p-12 text-center">
              <p className="text-[var(--muted)] text-lg mb-2">Enter your business details and click Generate</p>
              <p className="text-[var(--muted)] text-sm">
                We will create optimized bios for Instagram, LinkedIn, Twitter/X, TikTok, Facebook, and YouTube.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Generated Bios ({bios.length} platforms)</h2>
              {bios.map((bio, i) => {
                const isOver = bio.bio.length > bio.charLimit;
                const pct = Math.round((bio.bio.length / bio.charLimit) * 100);
                return (
                  <div key={i} className="border border-[var(--border)] rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-[var(--surface)] border-b border-[var(--border)]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold bg-[var(--accent)] text-white px-2 py-0.5 rounded">
                          {bio.icon}
                        </span>
                        <span className="text-sm font-medium">{bio.platform}</span>
                      </div>
                      <span className={`text-xs font-mono ${isOver ? "text-red-500" : "text-[var(--muted)]"}`}>
                        {bio.bio.length}/{bio.charLimit} chars ({pct}%)
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-sm whitespace-pre-line mb-3">{bio.bio}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 mr-4">
                          <div className="w-full bg-[var(--surface)] rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full transition-all"
                              style={{
                                width: `${Math.min(pct, 100)}%`,
                                backgroundColor: isOver ? "#ef4444" : "var(--accent)",
                              }}
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => copyBio(bio.bio, i)}
                          className="px-3 py-1.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors font-medium"
                        >
                          {copiedIdx === i ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="flex gap-2 no-print">
                <button
                  onClick={handlePrint}
                  className="flex-1 border border-[var(--border)] rounded-lg py-2.5 font-medium text-sm hover:bg-[var(--surface)] transition-colors"
                >
                  Print All
                </button>
                <button
                  onClick={handleDownload}
                  className="flex-1 border border-[var(--border)] rounded-lg py-2.5 font-medium text-sm hover:bg-[var(--surface)] transition-colors"
                >
                  Download All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Write the Perfect Social Media Bio for Your Business
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Your social media bio is often the first impression potential customers have of your business. In just a few words, you need to communicate who you are, what you do, and why someone should follow or engage with you. A well-crafted bio can convert profile visitors into followers, leads, and customers. Each platform has different character limits and audience expectations, so a one-size-fits-all approach will not deliver the best results.
        </p>
        <h3 className="text-lg font-semibold mb-2">Platform-Specific Best Practices</h3>
        <p className="text-[var(--muted)] mb-4">
          Instagram bios are limited to 150 characters and should be scannable with line breaks and strategic use of keywords. LinkedIn bios can be longer and more detailed, emphasizing professional credibility, industry expertise, and measurable achievements. Twitter and X bios at 160 characters should be punchy and personality-driven, using relevant hashtags sparingly. TikTok bios are the shortest at 80 characters, requiring you to be extremely concise. Facebook allows up to 255 characters, giving you room to describe your business and include a call to action.
        </p>
        <h3 className="text-lg font-semibold mb-2">Key Elements of an Effective Business Bio</h3>
        <p className="text-[var(--muted)] mb-4">
          Every strong business bio includes several essential elements. Start with a clear statement of what your business does so visitors immediately understand your value proposition. Include your unique selling point that differentiates you from competitors. Add relevant keywords for search discoverability on the platform. Include a call to action that tells visitors what to do next, whether that is visiting your website, booking a consultation, or shopping your products. If space allows, add social proof like customer count, awards, or years in business.
        </p>
        <h3 className="text-lg font-semibold mb-2">Choosing the Right Tone</h3>
        <p className="text-[var(--muted)] mb-4">
          Your bio tone should match both your brand personality and the platform culture. LinkedIn favors professional, authoritative language. Instagram and TikTok audiences respond well to casual, authentic voices. Twitter rewards wit and brevity. The key is consistency. If your brand voice is playful on your website, it should feel playful in your bios too. However, adapt the energy level to fit each platform. A law firm can be approachable on Instagram while remaining authoritative on LinkedIn.
        </p>
        <h3 className="text-lg font-semibold mb-2">Optimizing for Search and Discovery</h3>
        <p className="text-[var(--muted)] mb-4">
          Social media platforms have their own search algorithms, and your bio plays a role in how discoverable your profile is. Use industry-relevant keywords naturally in your bio text. On Instagram, your name field is searchable, so include keywords there as well. On LinkedIn, your headline and summary are indexed for search. Keep your bio updated as your offerings evolve, and test different versions to see which drives more profile visits and follows.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Lead with What You Do, Not Who You Are", text: "\"Helping restaurants cut food waste by 30%\" is more compelling than \"CEO at FoodSave Inc.\" Lead with your value proposition, then add your title." },
            { title: "Include a Clear Call to Action", text: "Tell visitors what to do next: \"Book a free call,\" \"Shop the collection,\" or \"Download the guide.\" A bio without a CTA is a missed conversion opportunity." },
            { title: "Tailor Each Platform", text: "Your LinkedIn bio should be professional and keyword-rich. Instagram is casual and emoji-friendly. Twitter/X needs to be punchy in 160 characters. Don't copy-paste the same bio everywhere." },
            { title: "Use Line Breaks Strategically", text: "On Instagram and TikTok, format your bio with line breaks to make it scannable. Each line should communicate one clear idea or credential." },
            { title: "Add Social Proof", text: "\"Featured in Forbes\" or \"10K+ customers served\" instantly builds credibility. If you have impressive numbers or press mentions, include the strongest one." },
            { title: "Update Seasonally", text: "Refresh your bio every quarter or when you launch something new. A bio promoting a 2023 product in 2025 signals an inactive business." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Comparison Table */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Social Media Platform Comparison</h2>
        <p className="text-sm text-[var(--muted)] mb-4">Quick reference for bio character limits, formatting, and audience demographics:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Platform</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Bio Limit</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Link in Bio?</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Hashtags?</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Best Content Type</th>
              </tr>
            </thead>
            <tbody>
              {[
                { platform: "Instagram", limit: "150 chars", link: "1 link (use Linktree for more)", hashtags: "No (use in name field)", content: "Visual, lifestyle, behind-the-scenes" },
                { platform: "LinkedIn", limit: "300 chars", link: "Yes (profile section)", hashtags: "Optional (3 max)", content: "Professional, thought leadership" },
                { platform: "Twitter/X", limit: "160 chars", link: "1 link", hashtags: "1-2 relevant", content: "News, opinions, quick updates" },
                { platform: "TikTok", limit: "80 chars", link: "1 link (1K+ followers)", hashtags: "No", content: "Short-form video, trends" },
                { platform: "Facebook", limit: "255 chars", link: "Yes (about section)", hashtags: "No", content: "Community, events, local business" },
                { platform: "YouTube", limit: "200 chars", link: "Yes (about section)", hashtags: "No", content: "Long-form video, tutorials" },
              ].map((row) => (
                <tr key={row.platform} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">{row.platform}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.limit}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.link}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.hashtags}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Select your platform", desc: "Choose Instagram, LinkedIn, Twitter/X, TikTok, or Facebook. Each platform has different character limits and formatting conventions." },
            { step: "Enter your business details", desc: "Provide your business name, industry, what you sell or do, and your target audience. The more specific, the better the generated bio." },
            { step: "Add your unique selling point", desc: "What makes you different? Enter your key differentiator, a notable achievement, or social proof that sets you apart from competitors." },
            { step: "Choose your tone", desc: "Select professional, casual, witty, or bold. Match the tone to your brand voice and the platform's culture." },
            { step: "Generate and refine", desc: "Review the generated options, pick your favorite, and customize it further. Test it on your profile and track whether profile visits increase." },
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
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {bioFaqs.map((faq, i) => (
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
        href="https://buffer.com"
        label="Manage all your social profiles in one place"
        description="Buffer helps small businesses schedule posts, analyze performance, and grow their audience across every social platform."
      />
    </div>
  );
}
