"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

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
  professional: [""],
  casual: [""],
  fun: [""],
  bold: [""],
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

export default function SocialMediaBioGenerator() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [offerings, setOfferings] = useState(["", "", ""]);
  const [tone, setTone] = useState<Tone>("professional");
  const [cta, setCta] = useState("");
  const [website, setWebsite] = useState("");
  const [bios, setBios] = useState<BioResult[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [generated, setGenerated] = useState(false);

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

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Social Media Bio Generator</h1>
        <p className="text-[var(--muted)]">
          Generate optimized bios for every social media platform. Enter your business details and get copy-ready bios with character counts.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1.5fr] gap-8">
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
            </div>
          )}
        </div>
      </div>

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

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://buffer.com"
        label="Manage all your social profiles in one place"
        description="Buffer helps small businesses schedule posts, analyze performance, and grow their audience across every social platform."
      />
    </div>
  );
}
