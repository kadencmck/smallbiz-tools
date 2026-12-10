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

const colorFaqs = [
  {
    q: "How do I choose the right brand colors for my business?",
    a: "Start by considering your industry, target audience, and the emotions you want to evoke. Research competitors to differentiate yourself. Pick one primary color that represents your brand personality, then use a palette generator like this one to find harmonious supporting colors. Test your choices across different backgrounds and media before committing.",
  },
  {
    q: "What is the difference between complementary and analogous color schemes?",
    a: "Complementary colors sit opposite each other on the color wheel (like blue and orange) and create bold, high-contrast designs that grab attention. Analogous colors sit next to each other on the wheel (like blue, blue-green, and green) and produce calmer, more harmonious designs. Complementary schemes work well for calls to action, while analogous schemes are better for creating cohesive, comfortable layouts.",
  },
  {
    q: "How many colors should a brand palette have?",
    a: "A well-balanced brand palette typically includes 3 to 5 colors: one primary brand color, one or two secondary colors, a neutral color for text and backgrounds, and an accent color for buttons and interactive elements. Too many colors create visual chaos, while too few can make designs feel flat. This generator produces 5-color palettes that cover most branding needs.",
  },
  {
    q: "What is color accessibility and why does it matter?",
    a: "Color accessibility ensures that your content is readable by people with visual impairments, including color blindness. The WCAG guidelines recommend a contrast ratio of at least 4.5:1 for normal text. About 8% of men and 0.5% of women have some form of color vision deficiency, so designing with accessibility in mind expands your audience and is often required for compliance.",
  },
  {
    q: "Can I use these color palettes for my website and print materials?",
    a: "Yes, the hex codes generated by this tool work directly in CSS, design software like Figma and Canva, and most print design applications. For print materials, you may need to convert hex values to CMYK for accurate color reproduction. The CSS variables output at the bottom of the palette makes it especially easy to implement colors on your website.",
  },
  {
    q: "What is a monochromatic color scheme and when should I use it?",
    a: "A monochromatic color scheme uses different lightness and saturation values of a single hue. It creates an elegant, sophisticated look that is inherently harmonious since all colors share the same base hue. Monochromatic schemes work well for minimalist designs, luxury brands, and situations where you want a cohesive, polished appearance without visual complexity.",
  },
];

export default function ColorPaletteGenerator() {
  const [baseColor, setBaseColor] = useState("#2563eb");
  const [paletteType, setPaletteType] = useState<PaletteType>("complementary");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [exportFormat, setExportFormat] = useState<"css" | "scss" | "tailwind" | "json">("css");
  const [copiedAll, setCopiedAll] = useState(false);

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

          {/* Export Output */}
          <div className="border border-[var(--border)] rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium">Export Palette</h3>
              <div className="flex items-center gap-2">
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as typeof exportFormat)}
                  className="text-xs border border-[var(--border)] rounded px-2 py-1"
                >
                  <option value="css">CSS Variables</option>
                  <option value="scss">SCSS Variables</option>
                  <option value="tailwind">Tailwind Config</option>
                  <option value="json">JSON</option>
                </select>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      exportFormat === "css"
                        ? `:root {\n${palette.map((sw, i) => `  --color-${i + 1}: ${sw.hex}; /* ${sw.label} */`).join("\n")}\n}`
                        : exportFormat === "scss"
                        ? palette.map((sw, i) => `$color-${i + 1}: ${sw.hex}; // ${sw.label}`).join("\n")
                        : exportFormat === "tailwind"
                        ? `// tailwind.config.js\ncolors: {\n  brand: {\n${palette.map((sw, i) => `    ${i === 0 ? "DEFAULT" : i * 100}: '${sw.hex}', // ${sw.label}`).join("\n")}\n  }\n}`
                        : JSON.stringify(palette.map((sw) => ({ label: sw.label, hex: sw.hex, rgb: hexToRgb(sw.hex), hsl: hexToHsl(sw.hex) })), null, 2)
                    ).then(() => {
                      setCopiedAll(true);
                      setTimeout(() => setCopiedAll(false), 1500);
                    });
                  }}
                  className="text-xs bg-[var(--accent)] text-white px-3 py-1 rounded hover:bg-[var(--accent-hover)] transition-colors"
                >
                  {copiedAll ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <pre className="text-xs text-[var(--muted)] font-mono bg-[var(--surface)] rounded p-3 overflow-x-auto">
              {exportFormat === "css"
                ? `:root {\n${palette.map((sw, i) => `  --color-${i + 1}: ${sw.hex}; /* ${sw.label} */`).join("\n")}\n}`
                : exportFormat === "scss"
                ? palette.map((sw, i) => `$color-${i + 1}: ${sw.hex}; // ${sw.label}`).join("\n")
                : exportFormat === "tailwind"
                ? `// tailwind.config.js\ncolors: {\n  brand: {\n${palette.map((sw, i) => `    ${i === 0 ? "DEFAULT" : i * 100}: '${sw.hex}', // ${sw.label}`).join("\n")}\n  }\n}`
                : JSON.stringify(palette.map((sw) => ({ label: sw.label, hex: sw.hex, rgb: hexToRgb(sw.hex), hsl: hexToHsl(sw.hex) })), null, 2)}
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

      {/* Color Psychology Table */}
      <section className="mt-12 max-w-4xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-4">Color Psychology for Business</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Color</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Emotions</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Best For</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Examples</th>
              </tr>
            </thead>
            <tbody>
              {[
                { color: "Blue", swatch: "#2563eb", emotions: "Trust, stability, calm", bestFor: "Finance, tech, healthcare", examples: "PayPal, IBM, LinkedIn" },
                { color: "Red", swatch: "#dc2626", emotions: "Urgency, passion, energy", bestFor: "Food, entertainment, sales", examples: "Coca-Cola, YouTube, Netflix" },
                { color: "Green", swatch: "#16a34a", emotions: "Growth, health, nature", bestFor: "Health, eco, finance", examples: "Whole Foods, Spotify, Starbucks" },
                { color: "Purple", swatch: "#9333ea", emotions: "Luxury, creativity, wisdom", bestFor: "Beauty, luxury, education", examples: "Cadbury, Hallmark, Twitch" },
                { color: "Orange", swatch: "#ea580c", emotions: "Warmth, enthusiasm, fun", bestFor: "Retail, food, fitness", examples: "Home Depot, Fanta, Etsy" },
                { color: "Yellow", swatch: "#eab308", emotions: "Optimism, clarity, warmth", bestFor: "Children, food, leisure", examples: "McDonald's, IKEA, Snapchat" },
                { color: "Black", swatch: "#171717", emotions: "Sophistication, power, elegance", bestFor: "Luxury, fashion, tech", examples: "Chanel, Nike, Apple" },
              ].map((row) => (
                <tr key={row.color} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full inline-block border border-[var(--border)]" style={{ backgroundColor: row.swatch }} />
                      {row.color}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.emotions}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.bestFor}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Palette Type Comparison */}
      <section className="mt-8 max-w-4xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-4">Palette Type Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Type</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Contrast</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Harmony</th>
                <th className="text-left px-4 py-2 border-b border-[var(--border)]">Best Use Case</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: "Complementary", contrast: "High", harmony: "Medium", use: "CTAs, bold branding, high-energy designs" },
                { type: "Analogous", contrast: "Low", harmony: "High", use: "Calm layouts, nature brands, cohesive sites" },
                { type: "Triadic", contrast: "Medium", harmony: "Medium", use: "Playful designs, children's brands, diverse palettes" },
                { type: "Split Comp.", contrast: "Medium-High", harmony: "Medium", use: "Balanced contrast without tension" },
                { type: "Monochromatic", contrast: "Low", harmony: "Very High", use: "Minimalist, luxury, professional brands" },
              ].map((row) => (
                <tr key={row.type} className="border-b border-[var(--border)] last:border-b-0">
                  <td className="px-4 py-2 font-medium">{row.type}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.contrast}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.harmony}</td>
                  <td className="px-4 py-2 text-[var(--muted)]">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Start with Your Primary Brand Color", text: "Pick the single color that best represents your brand personality, then use this tool to generate harmonious supporting colors around it." },
            { title: "Limit Your Palette to 3-5 Colors", text: "Too many colors create visual chaos. Use one primary, one or two secondary colors, a neutral, and an accent for the most versatile palette." },
            { title: "Test on Real Backgrounds", text: "Copy the hex codes and test them against white, dark, and colored backgrounds to make sure your palette works across all contexts." },
            { title: "Check Contrast for Accessibility", text: "Ensure a minimum 4.5:1 contrast ratio between text and background colors. About 8% of men have color vision deficiency, so high contrast is essential." },
            { title: "Use Monochromatic for Minimalism", text: "If you want an elegant, cohesive look, the monochromatic palette generates variations of a single hue that always look polished together." },
            { title: "Save Your CSS Variables", text: "Copy the generated CSS variables at the bottom of the palette and paste them directly into your website stylesheet for instant implementation." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How-To Guide */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">How to Use This Tool</h2>
        <ol className="space-y-3">
          {[
            { step: "Pick your base color", desc: "Use the color picker or enter a hex code to set your starting color. You can also click one of the quick brand color presets." },
            { step: "Choose a palette type", desc: "Select from complementary, analogous, triadic, split-complementary, or monochromatic schemes depending on the look you want." },
            { step: "Explore your palette", desc: "View the full-width swatch bar and detailed cards showing hex, RGB, and HSL values for each color in the palette." },
            { step: "Copy individual colors", desc: "Click any swatch to copy its hex code to your clipboard. Use the detailed cards to grab RGB or HSL values." },
            { step: "Grab the CSS output", desc: "Scroll to the CSS Variables section at the bottom to copy ready-to-use CSS custom properties for your website." },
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
          {colorFaqs.map((faq, i) => (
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
        href="https://www.canva.com"
        label="Ready to design with your new colors?"
        description="Canva makes it easy to create professional marketing materials, social media graphics, and presentations with your brand colors."
      />
    </div>
  );
}
