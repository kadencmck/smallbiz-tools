// TODO: Replace placeholder with Google AdSense
// 1. Get AdSense approval at https://www.google.com/adsense
// 2. Replace the placeholder div with:
//    <ins className="adsbygoogle" data-ad-client="ca-pub-XXXXX" data-ad-slot="XXXXX" .../>
// 3. Add the AdSense script tag to layout.tsx <head>

"use client";

interface AdPlaceholderProps {
  size: "banner" | "rectangle" | "leaderboard";
  className?: string;
}

const sizeMap = {
  banner: { width: 728, height: 90 },
  rectangle: { width: 300, height: 250 },
  leaderboard: { width: 970, height: 90 },
};

export default function AdPlaceholder({ size, className }: AdPlaceholderProps) {
  const dimensions = sizeMap[size];

  return (
    <div
      className={className}
      style={{
        width: "100%",
        maxWidth: dimensions.width,
        height: dimensions.height,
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
        Advertisement
      </span>
    </div>
  );
}
