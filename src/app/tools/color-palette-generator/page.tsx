"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

// --- Color math utilities ---

function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  const sN = Math.max(0, Math.min(100, s)) / 100;
  const lN = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lN - 1)) * sN;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lN - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

type PaletteType = "complementary" | "analogous" | "triadic" | "split-complementary" | "monochromatic";

interface ColorSwatch {
  hex: string;
  label: string;
}

function generatePalette(baseHex: string, type: PaletteType): ColorSwatch[] {
  const [h, s, l] = hexToHsl(baseHex);

  switch (type) {
    case "complementary":
      return [
        { hex: baseHex, label: "Base" },
        { hex: hslToHex(h, s, Math.min(l + 15, 95)), label: "Light" },
        { hex: hslToHex(h, s, Math.max(l - 15, 5)), label: "Dark" },
        { hex: hslToHex(h + 180, s, l), label: "Complement" },
        { hex: hslToHex(h + 180, s, Math.min(l + 15, 95)), label: "Complement Light" },
      ];
    case "analogous":
      return [
        { hex: hslToHex(h - 30, s, l), label: "-30 deg" },
        { hex: hslToHex(h - 15, s, l), label: "-15 deg" },
        { hex: baseHex, label: "Base" },
        { hex: hslToHex(h + 15, s, l), label: "+15 deg" },
        { hex: hslToHex(h + 30, s, l), label: "+30 deg" },
      ];
    case "triadic":
      return [
        { hex: baseHex, label: "Base" },
        { hex: hslToHex(h + 120, s, l), label: "Triad 2" },
        { hex: hslToHex(h + 240, s, l), label: "Triad 3" },
        { hex: hslToHex(h, Math.max(s - 20, 0), Math.min(l + 20, 95)), label: "Muted Base" },
        { hex: hslToHex(h + 120, Math.max(s - 20, 0), Math.min(l + 20, 95)), label: "Muted Triad" },
      ];
    case "split-complementary":
      return [
        { hex: baseHex, label: "Base" },
        { hex: hslToHex(h + 150, s, l), label: "Split 1" },
        { hex: hslToHex(h + 210, s, l), label: "Split 2" },
        { hex: hslToHex(h, s, Math.min(l + 25, 95)), label: "Light Accent" },
        { hex: hslToHex(h, s, Math.max(l - 25, 5)), label: "Dark Accent" },
      ];
    case "monochromatic":
      return [
        { hex: hslToHex(h, s, 95), label: "Lightest" },
        { hex: hslToHex(h, s, 80), label: "Light" },
        { hex: hslToHex(h, s, 60), label: "Medium" },
        { hex: hslToHex(h, s, 40), label: "Dark" },
        { hex: hslToHex(h, s, 20), label: "Darkest" },
      ];
    default:
      return [{ hex: baseHex, label: "Base" }];
  }
}

const paletteTypes: { value: PaletteType; label: string; description: string }[] = [
  { value: "complementary", label: "Complementary", description: "Opposite colors on the color wheel for high contrast" },
  { value: "analogous", label: "Analogous", description: "Adjacent colors for harmonious, natural-looking schemes" },
  { value: "triadic", label: "Triadic", description: "Three evenly spaced colors for vibrant balance" },
  { value: "split-complementary", label: "Split Complementary", description: "Base plus two adjacent to its complement" },
  { value: "monochromatic", label: "Monochromatic", description: "Variations in lightness of a single hue" },
];

function getContrastColor(hex: string): string {
  const [r, g, b] = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#000000" : "#ffffff";
}

export default function ColorPaletteGenerator() {
  const [baseColor, setBaseColor] = useState("#2563eb");
  const [paletteType, setPaletteType] = useState<PaletteType>("complementary");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const palette = generatePalette(baseColor, paletteType);
  const [h, s, l] = hexToHsl(baseColor);

  const copyHex = useCallback((hex: string, idx: number) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Color Palette Generator</h1>
        <p className="text-[var(--muted)]">
          Generate harmonious color palettes from your brand color. Choose a base color and explore complementary, analogous, triadic, and monochromatic schemes.
        </p>
      </div>

      <div className="grid lg:grid-cols-[300px,1fr] gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Base Color</legend>
            <div className="flex items-center gap-3 mb-3">
              <input
                type="color"
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value)}
                className="w-16 h-16 border border-[var(--border)] rounded cursor-pointer"
              />
              <div>
                <input
                  type="text"
                  value={baseColor}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (/^#[0-9a-fA-F]{6}$/.test(v)) setBaseColor(v);
                    else if (v.length <= 7) setBaseColor(v);
                  }}
                  className="border border-[var(--border)] rounded px-2 py-1 text-sm font-mono w-28"
                />
                <p className="text-xs text-[var(--muted)] mt-1">
                  HSL: {h}, {s}%, {l}%
                </p>
              </div>
            </div>
            <div
              className="w-full h-12 rounded"
              style={{ backgroundColor: baseColor }}
            />
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Palette Type</legend>
            <div className="space-y-2">
              {paletteTypes.map((pt) => (
                <button
                  key={pt.value}
                  onClick={() => setPaletteType(pt.value)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    paletteType === pt.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="font-medium">{pt.label}</span>
                  <br />
                  <span className={paletteType === pt.value ? "text-white/70" : "text-[var(--muted)]"} style={{ fontSize: "0.75rem" }}>
                    {pt.description}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="border border-[var(--border)] rounded-lg p-4">
            <h3 className="text-sm font-medium mb-2">Quick Brand Colors</h3>
            <div className="flex flex-wrap gap-2">
              {["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c", "#0891b2", "#db2777", "#4f46e5"].map((c) => (
                <button
                  key={c}
                  onClick={() => setBaseColor(c)}
                  className="w-8 h-8 rounded border border-[var(--border)] cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Palette Display */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold">
            {paletteTypes.find((pt) => pt.value === paletteType)?.label} Palette
          </h2>

          {/* Full-width swatches */}
          <div className="flex rounded-lg overflow-hidden border border-[var(--border)]" style={{ height: 180 }}>
            {palette.map((swatch, i) => (
              <button
                key={i}
                onClick={() => copyHex(swatch.hex, i)}
                className="flex-1 flex flex-col items-center justify-end pb-4 transition-opacity hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: swatch.hex, color: getContrastColor(swatch.hex) }}
                title={`Click to copy ${swatch.hex}`}
              >
                <span className="text-xs font-medium mb-1">{swatch.label}</span>
                <span className="text-sm font-mono font-bold">
                  {copiedIdx === i ? "Copied!" : swatch.hex}
                </span>
              </button>
            ))}
          </div>

          {/* Detailed cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {palette.map((swatch, i) => {
              const [r, g, b] = hexToRgb(swatch.hex);
              const [sh, ss, sl] = hexToHsl(swatch.hex);
              return (
                <div key={i} className="border border-[var(--border)] rounded-lg overflow-hidden">
                  <div
                    className="h-24 flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: swatch.hex, color: getContrastColor(swatch.hex) }}
                    onClick={() => copyHex(swatch.hex, i)}
                  >
                    <span className="font-mono font-bold text-lg">
                      {copiedIdx === i ? "Copied!" : swatch.hex}
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <p className="text-sm font-medium">{swatch.label}</p>
                    <p className="text-xs text-[var(--muted)] font-mono">
                      RGB: {r}, {g}, {b}
                    </p>
                    <p className="text-xs text-[var(--muted)] font-mono">
                      HSL: {sh}, {ss}%, {sl}%
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CSS Output */}
          <div className="border border-[var(--border)] rounded-lg p-4">
            <h3 className="text-sm font-medium mb-2">CSS Variables</h3>
            <pre className="text-xs text-[var(--muted)] font-mono bg-[var(--surface)] rounded p-3 overflow-x-auto">
              {`:root {\n${palette.map((sw, i) => `  --color-${i + 1}: ${sw.hex}; /* ${sw.label} */`).join("\n")}\n}`}
            </pre>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          Choosing Brand Colors: A Guide for Small Business
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Color is one of the most powerful tools in branding. Research shows that up to 90% of snap judgments about products are based on color alone. For small businesses, choosing the right color palette establishes brand recognition, communicates values, and creates emotional connections with customers. A consistent color scheme across your website, packaging, and marketing materials builds professionalism and trust.
        </p>
        <h3 className="text-lg font-semibold mb-2">Color Psychology in Business</h3>
        <p className="text-[var(--muted)] mb-4">
          Different colors evoke different emotions and associations. Blue conveys trust, stability, and professionalism, which is why it is the most popular color for corporate brands and financial services. Red creates urgency and excitement, making it effective for sales, food, and entertainment brands. Green suggests growth, health, and sustainability. Purple signals luxury and creativity. Orange and yellow project warmth, optimism, and energy. Understanding these associations helps you choose colors that align with your brand personality and target audience.
        </p>
        <h3 className="text-lg font-semibold mb-2">Understanding Color Harmony</h3>
        <p className="text-[var(--muted)] mb-4">
          Color harmony is the arrangement of colors that is visually pleasing and balanced. Complementary colors sit opposite each other on the color wheel and create strong contrast. Analogous colors are neighbors on the wheel and produce serene, comfortable designs. Triadic schemes use three equally spaced colors for vibrant but balanced palettes. Monochromatic schemes use varying shades of a single hue for a sophisticated, cohesive look. Split-complementary palettes offer high contrast with less tension than pure complementary schemes.
        </p>
        <h3 className="text-lg font-semibold mb-2">Building a Brand Color System</h3>
        <p className="text-[var(--muted)] mb-4">
          A complete brand color system typically includes a primary color that represents your brand, one or two secondary colors for variety and hierarchy, neutral colors for text and backgrounds, and an accent color for calls to action and interactive elements. Start with your primary brand color and use a tool like this palette generator to find harmonious supporting colors. Document your exact hex codes, RGB values, and usage guidelines to ensure consistency across all touchpoints.
        </p>
        <h3 className="text-lg font-semibold mb-2">Accessibility and Color Contrast</h3>
        <p className="text-[var(--muted)] mb-4">
          When selecting brand colors, accessibility should be a priority. The Web Content Accessibility Guidelines (WCAG) recommend a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text. Ensure your text colors have sufficient contrast against their backgrounds so all users, including those with visual impairments, can read your content. Avoid relying on color alone to convey information and always test your palette across different screens and devices.
        </p>
      </section>

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.canva.com"
        label="Ready to design with your new colors?"
        description="Canva makes it easy to create professional marketing materials, social media graphics, and presentations with your brand colors."
      />
    </div>
  );
}
