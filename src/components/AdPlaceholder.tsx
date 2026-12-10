/**
 * AdSense Ad Component
 *
 * HOW ADS WORK ON THIS SITE:
 * - Google AdSense automatically matches ads to page content
 * - The `category` prop helps AdSense serve contextually relevant ads
 * - When NEXT_PUBLIC_ADSENSE_CLIENT is set, real ads display
 * - Without it, placeholder boxes show (for development)
 *
 * SETUP STEPS:
 * 1. Deploy site to Vercel
 * 2. Apply for AdSense at https://www.google.com/adsense
 * 3. Once approved, set env var: NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXX
 * 4. Create ad units in AdSense dashboard for each size
 * 5. Set env vars: NEXT_PUBLIC_AD_SLOT_BANNER, NEXT_PUBLIC_AD_SLOT_RECTANGLE, NEXT_PUBLIC_AD_SLOT_LEADERBOARD
 *
 * AD OPTIMIZATION:
 * - AdSense reads the surrounding page content to match relevant ads
 * - Pages about invoicing get accounting/bookkeeping ads (high CPC)
 * - Pages about business loans get financial product ads (very high CPC)
 * - Pages about legal docs get legal service ads (high CPC)
 * - The `category` prop adds a data attribute Google can use for targeting
 * - More content on the page = better ad matching = higher RPM
 */

"use client";

import { useEffect, useRef } from "react";

interface AdPlaceholderProps {
  size: "banner" | "rectangle" | "leaderboard";
  className?: string;
  category?: "finance" | "legal" | "hr" | "marketing" | "business";
}

const sizeMap = {
  banner: { width: 728, height: 90, slot: "NEXT_PUBLIC_AD_SLOT_BANNER" },
  rectangle: { width: 300, height: 250, slot: "NEXT_PUBLIC_AD_SLOT_RECTANGLE" },
  leaderboard: { width: 970, height: 90, slot: "NEXT_PUBLIC_AD_SLOT_LEADERBOARD" },
};

const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function AdPlaceholder({ size, className, category }: AdPlaceholderProps) {
  const dimensions = sizeMap[size];
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (adClient && adRef.current && !pushed.current) {
      try {
        ((window as unknown as Record<string, unknown[]>).adsbygoogle =
          (window as unknown as Record<string, unknown[]>).adsbygoogle || []).push({});
        pushed.current = true;
      } catch {
        // AdSense not loaded yet — that's fine
      }
    }
  }, []);

  // Real AdSense ad
  if (adClient) {
    const slotEnvKey = dimensions.slot;
    const adSlot = typeof window !== "undefined"
      ? process.env[slotEnvKey] || ""
      : "";

    return (
      <div
        className={`no-print ${className || ""}`}
        data-ad-category={category}
        style={{ textAlign: "center", margin: "1.5rem auto", maxWidth: "100%", width: "100%" }}
      >
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block", width: "100%", maxWidth: dimensions.width, height: "auto", minHeight: dimensions.height }}
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Development placeholder
  return (
    <div
      className={`no-print ${className || ""}`}
      data-ad-category={category}
      style={{
        width: "100%",
        maxWidth: dimensions.width,
        aspectRatio: `${dimensions.width} / ${dimensions.height}`,
        maxHeight: dimensions.height,
        border: "1px solid var(--border)",
        borderRadius: "0.375rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--surface)",
        margin: "1.5rem auto",
      }}
    >
      <span
        style={{
          fontSize: "0.75rem",
          color: "var(--muted)",
          letterSpacing: "0.05em",
        }}
      >
        Ad · {size} · {category || "general"}
      </span>
    </div>
  );
}
