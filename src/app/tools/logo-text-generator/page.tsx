"use client";

import { useState, useCallback, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const fontOptions = [
  { label: "Inter (Modern Sans)", value: "Inter, system-ui, sans-serif", className: "" },
  { label: "Georgia (Classic Serif)", value: "Georgia, 'Times New Roman', serif", className: "" },
  { label: "Courier New (Mono)", value: "'Courier New', monospace", className: "" },
  { label: "Arial Black (Bold Sans)", value: "'Arial Black', 'Helvetica Neue', sans-serif", className: "" },
  { label: "Trebuchet MS (Friendly)", value: "'Trebuchet MS', 'Lucida Sans', sans-serif", className: "" },
  { label: "Palatino (Elegant Serif)", value: "'Palatino Linotype', 'Book Antiqua', Palatino, serif", className: "" },
  { label: "Impact (Display)", value: "Impact, 'Arial Narrow Bold', sans-serif", className: "" },
  { label: "Verdana (Clean)", value: "Verdana, Geneva, sans-serif", className: "" },
];

type Layout = "horizontal" | "stacked" | "centered";
type Shape = "none" | "circle" | "square" | "diamond" | "hexagon";

const shapeOptions: { value: Shape; label: string }[] = [
  { value: "none", label: "No Icon" },
  { value: "circle", label: "Circle" },
  { value: "square", label: "Square" },
  { value: "diamond", label: "Diamond" },
  { value: "hexagon", label: "Hexagon" },
];

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function ShapeIcon({ shape, color, bgColor, initials, size }: {
  shape: Shape;
  color: string;
  bgColor: string;
  initials: string;
  size: number;
}) {
  if (shape === "none") return null;

  const iconSize = size;
  const fontSize = iconSize * 0.4;

  const shapeStyles: Record<string, React.CSSProperties> = {
    circle: {
      width: iconSize, height: iconSize, borderRadius: "50%",
      backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center",
    },
    square: {
      width: iconSize, height: iconSize, borderRadius: iconSize * 0.12,
      backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center",
    },
    diamond: {
      width: iconSize * 0.75, height: iconSize * 0.75, borderRadius: iconSize * 0.08,
      backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center",
      transform: "rotate(45deg)",
    },
    hexagon: {
      width: iconSize, height: iconSize, backgroundColor: color,
      clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
      display: "flex", alignItems: "center", justifyContent: "center",
    },
  };

  return (
    <div style={shapeStyles[shape]}>
      <span
        style={{
          color: bgColor,
          fontSize,
          fontWeight: 700,
          lineHeight: 1,
          transform: shape === "diamond" ? "rotate(-45deg)" : undefined,
        }}
      >
        {initials}
      </span>
    </div>
  );
}

function LogoPreview({
  name, tagline, font, textColor, bgColor, layout, shape, scale,
}: {
  name: string; tagline: string; font: string; textColor: string;
  bgColor: string; layout: Layout; shape: Shape; scale: number;
}) {
  const displayName = name || "Your Brand";
  const initials = getInitials(displayName);
  const baseFontSize = 32 * scale;
  const taglineFontSize = 14 * scale;
  const iconSize = 48 * scale;
  const gap = 12 * scale;
  const padding = 24 * scale;

  const isStacked = layout === "stacked" || layout === "centered";
  const isCentered = layout === "centered";

  return (
    <div
      style={{
        backgroundColor: bgColor,
        padding,
        display: "flex",
        flexDirection: isStacked ? "column" : "row",
        alignItems: isCentered ? "center" : isStacked ? "flex-start" : "center",
        gap,
        width: "100%",
        minHeight: iconSize + padding * 2,
      }}
    >
      <ShapeIcon shape={shape} color={textColor} bgColor={bgColor} initials={initials} size={iconSize} />
      <div style={{ textAlign: isCentered ? "center" : "left" }}>
        <div
          style={{
            fontFamily: font,
            fontSize: baseFontSize,
            fontWeight: 700,
            color: textColor,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {displayName}
        </div>
        {tagline && (
          <div
            style={{
              fontFamily: font,
              fontSize: taglineFontSize,
              color: textColor,
              opacity: 0.7,
              marginTop: 4 * scale,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {tagline}
          </div>
        )}
      </div>
    </div>
  );
}

const logoFaqs = [
  {
    q: "Can I use a text-based logo as my official business logo?",
    a: "Absolutely. Many of the world's most iconic brands use text-based logos, also called wordmarks or logotypes. Google, Coca-Cola, FedEx, and Netflix all rely on typography as the core of their visual identity. A well-designed text logo is professional, versatile, and ensures your brand name is always front and center. It is an especially smart choice for new businesses establishing name recognition.",
  },
  {
    q: "What font style works best for a business logo?",
    a: "The best font depends on your industry and brand personality. Serif fonts like Georgia convey tradition, trust, and authority, making them ideal for law firms, financial services, and luxury brands. Sans-serif fonts like Inter feel modern and clean, suiting tech companies and startups. Display fonts add creative flair for design agencies and entertainment brands. Always prioritize legibility at small sizes.",
  },
  {
    q: "What file format should I save my logo in?",
    a: "For digital use, PNG is the most versatile format because it supports transparency and works across websites, social media, and email. For print, you ideally want a vector format like SVG or PDF. This generator exports PNG files, which work well for most small business needs including websites, social profiles, business cards, and digital marketing materials.",
  },
  {
    q: "How do I make my logo look good on both light and dark backgrounds?",
    a: "Create multiple versions of your logo for different contexts. This generator includes color variation previews showing your logo on both dark and light backgrounds. Most brands maintain a primary full-color version, a monochrome version for formal documents, and a reversed (white-on-dark) version for dark backgrounds. The swap colors button makes it easy to preview reversed versions.",
  },
  {
    q: "Should my logo include an icon or just text?",
    a: "Starting with a text-only logo is perfectly fine and even recommended for new businesses. Text logos are simpler, more versatile, and immediately communicate your brand name. You can add an icon shape using this generator for a more polished look. As your business grows and your budget allows, consider hiring a professional designer to create a custom icon or logomark.",
  },
];

export default function LogoTextGenerator() {
  const [name, setName] = useState("Bright Studio");
  const [tagline, setTagline] = useState("Design that delivers");
  const [fontIdx, setFontIdx] = useState(0);
  const [textColor, setTextColor] = useState("#1e293b");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [layout, setLayout] = useState<Layout>("horizontal");
  const [shape, setShape] = useState<Shape>("circle");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const font = fontOptions[fontIdx].value;

  const handlePrint = useCallback(() => {
    const el = previewRef.current;
    if (!el) return;
    const printWin = window.open("", "_blank");
    if (!printWin) return;
    printWin.document.write(`
      <!DOCTYPE html>
      <html><head><title>Logo - ${name || "Your Brand"}</title>
      <style>
        body { margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
        @media print { body { margin: 0; } }
      </style>
      </head><body>${el.innerHTML}</body></html>
    `);
    printWin.document.close();
    printWin.focus();
    printWin.print();
  }, [name]);

  const handleDownload = useCallback(() => {
    const el = previewRef.current;
    if (!el) return;

    const canvas = document.createElement("canvas");
    const scale = 3;
    const width = el.offsetWidth * scale;
    const height = el.offsetHeight * scale;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml" style="transform:scale(${scale});transform-origin:top left;">
            ${el.innerHTML}
          </div>
        </foreignObject>
      </svg>
    `;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      const link = document.createElement("a");
      link.download = `logo-${(name || "brand").toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }, [name]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Logo Text Generator</h1>
        <p className="text-[var(--muted)]">
          Design a professional text-based logo for your business. Choose fonts, colors, layouts, and icon shapes. Preview at multiple sizes.
        </p>
      </div>

      <div className="grid lg:grid-cols-[320px,1fr] gap-8">
        {/* Controls */}
        <div className="space-y-5">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Text</legend>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Business Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Business Name"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--muted)] mb-1 block">Tagline (optional)</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Your tagline or slogan"
                  className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Font</legend>
            <div className="space-y-1">
              {fontOptions.map((f, i) => (
                <button
                  key={i}
                  onClick={() => setFontIdx(i)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    fontIdx === i
                      ? "bg-[var(--accent)] text-white"
                      : "hover:bg-[var(--surface)]"
                  }`}
                  style={{ fontFamily: fontIdx === i ? undefined : f.value }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Colors</legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-sm text-[var(--muted)]">Text</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-8 h-8 border border-[var(--border)] rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-2 py-1 text-xs font-mono"
                  />
                </div>
              </label>
              <label className="space-y-1">
                <span className="text-sm text-[var(--muted)]">Background</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-8 h-8 border border-[var(--border)] rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-2 py-1 text-xs font-mono"
                  />
                </div>
              </label>
            </div>
            <button
              onClick={() => { setTextColor(bgColor); setBgColor(textColor); }}
              className="w-full mt-2 px-3 py-1.5 text-xs border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
            >
              Swap Colors
            </button>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Layout</legend>
            <div className="flex gap-2">
              {(["horizontal", "stacked", "centered"] as Layout[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLayout(l)}
                  className={`flex-1 px-2 py-2 rounded text-xs capitalize transition-colors ${
                    layout === l
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Icon Shape</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {shapeOptions.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setShape(s.value)}
                  className={`px-2 py-2 rounded text-xs transition-colors ${
                    shape === s.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Preview */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-3">Live Preview</h2>

            {/* Main preview */}
            <div className="border border-[var(--border)] rounded-lg overflow-hidden mb-6" ref={previewRef}>
              <LogoPreview
                name={name} tagline={tagline} font={font} textColor={textColor}
                bgColor={bgColor} layout={layout} shape={shape} scale={1}
              />
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleDownload}
                className="flex-1 px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
              >
                Download PNG
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-3 border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
              >
                Print
              </button>
            </div>
          </div>

          {/* Size previews */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-[var(--muted)]">Preview at Different Sizes</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-[var(--surface)] border-b border-[var(--border)]">
                  <span className="text-xs text-[var(--muted)]">Favicon / Small (32px)</span>
                </div>
                <div className="p-4 flex items-center justify-center">
                  <div style={{ width: 32, height: 32, overflow: "hidden" }}>
                    <LogoPreview
                      name={name} tagline="" font={font} textColor={textColor}
                      bgColor={bgColor} layout="centered" shape={shape !== "none" ? shape : "square"} scale={0.35}
                    />
                  </div>
                </div>
              </div>

              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-[var(--surface)] border-b border-[var(--border)]">
                  <span className="text-xs text-[var(--muted)]">Social Media (120px)</span>
                </div>
                <div className="p-4 flex items-center justify-center">
                  <div style={{ width: 120, height: 120, overflow: "hidden", borderRadius: 8 }}>
                    <LogoPreview
                      name={name} tagline="" font={font} textColor={textColor}
                      bgColor={bgColor} layout="centered" shape={shape} scale={0.5}
                    />
                  </div>
                </div>
              </div>

              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-[var(--surface)] border-b border-[var(--border)]">
                  <span className="text-xs text-[var(--muted)]">Website Header</span>
                </div>
                <div className="p-4">
                  <div style={{ overflow: "hidden" }}>
                    <LogoPreview
                      name={name} tagline={tagline} font={font} textColor={textColor}
                      bgColor={bgColor} layout="horizontal" shape={shape} scale={0.6}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Color variations */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-[var(--muted)]">Color Variations</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-[var(--surface)] border-b border-[var(--border)]">
                  <span className="text-xs text-[var(--muted)]">Dark Background</span>
                </div>
                <LogoPreview
                  name={name} tagline={tagline} font={font}
                  textColor="#ffffff" bgColor="#1e293b"
                  layout={layout} shape={shape} scale={0.7}
                />
              </div>
              <div className="border border-[var(--border)] rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 bg-[var(--surface)] border-b border-[var(--border)]">
                  <span className="text-xs text-[var(--muted)]">Light Background</span>
                </div>
                <LogoPreview
                  name={name} tagline={tagline} font={font}
                  textColor="#1e293b" bgColor="#f8fafc"
                  layout={layout} shape={shape} scale={0.7}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          DIY Logo Design: A Practical Guide for Startups
        </h2>
        <p className="text-[var(--muted)] mb-4">
          A logo is the visual cornerstone of your brand identity. While hiring a professional designer is ideal for established businesses, startups and solopreneurs often need to get started quickly and affordably. A well-designed text-based logo, also known as a wordmark or logotype, can be just as effective as a complex graphic logo. Some of the world&apos;s most recognizable brands, including Google, Coca-Cola, and FedEx, use text-based logos.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why Text Logos Work</h3>
        <p className="text-[var(--muted)] mb-4">
          Text logos are inherently clear about your brand name, requiring no explanation or association building. They work at any size, from favicons to billboards. They are simpler to reproduce across different media and materials. For new businesses without established brand recognition, a text logo ensures your name is front and center in every interaction. The typeface you choose communicates personality: serif fonts suggest tradition and reliability, sans-serif fonts feel modern and clean, and display fonts add creative flair.
        </p>
        <h3 className="text-lg font-semibold mb-2">Choosing the Right Font</h3>
        <p className="text-[var(--muted)] mb-4">
          Font selection is the most important decision in text logo design. Consider your industry, target audience, and brand personality. A tech startup might choose a clean geometric sans-serif. A law firm benefits from a traditional serif. A creative agency can experiment with display or handwritten fonts. Avoid using more than two fonts in your logo, and ensure the font is legible at small sizes. Test your logo in both digital and print contexts to verify readability.
        </p>
        <h3 className="text-lg font-semibold mb-2">Color Selection for Logos</h3>
        <p className="text-[var(--muted)] mb-4">
          Your logo should work in full color, single color, and black and white. Start with a maximum of two to three colors. Consider how your colors will look on different backgrounds, including white, dark, and colored surfaces. High contrast between text and background ensures readability. Many brands create variations of their logo for different contexts: a full-color version for primary use, a monochrome version for formal documents, and a reversed version for dark backgrounds.
        </p>
        <h3 className="text-lg font-semibold mb-2">When to Upgrade to a Professional Logo</h3>
        <p className="text-[var(--muted)] mb-4">
          A text logo is a great starting point, but as your business grows, consider investing in professional brand design. Signs that it is time to upgrade include expanding into new markets, preparing for significant funding rounds, or finding that your DIY logo does not adequately represent your evolved brand. Many successful businesses started with simple text logos and refined their visual identity as they scaled. Use this tool to create a functional logo now, and plan for a professional redesign when the time and budget are right.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Keep It Simple", text: "The best logos are clean and uncluttered. Stick to one font, one or two colors, and avoid overloading with effects. Simplicity ensures your logo looks good at any size." },
            { title: "Test at Small Sizes", text: "Your logo will appear as a favicon, social media avatar, and email signature. Use the size previews below the main design to verify readability at every scale." },
            { title: "Create Light and Dark Versions", text: "Use the color variation previews and the swap colors button to ensure your logo works on both white and dark backgrounds. Most brands need at least two versions." },
            { title: "Match Font to Brand Personality", text: "Serif fonts convey tradition and trust. Sans-serif fonts feel modern and approachable. Monospace fonts suggest tech and precision. Choose the font that fits your audience." },
            { title: "Use an Icon Shape for Versatility", text: "Adding a circle, square, or hexagon icon gives you a standalone mark for social profiles and favicons, even when the full text logo does not fit." },
            { title: "Download at High Resolution", text: "The PNG download uses 3x resolution for crisp output. For print materials, consider having a designer recreate your text logo as an SVG vector file." },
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
            { step: "Enter your business name and tagline", desc: "Type your brand name in the text field. Add an optional tagline or slogan that appears below the name in a smaller size." },
            { step: "Choose a font", desc: "Browse through eight font options ranging from modern sans-serif to classic serif and display fonts. Click each to see it applied instantly." },
            { step: "Customize colors and layout", desc: "Pick text and background colors using the color pickers, choose a layout (horizontal, stacked, or centered), and optionally add an icon shape." },
            { step: "Preview at multiple sizes", desc: "Check how your logo looks as a favicon, social media icon, and website header using the built-in size previews below the main design." },
            { step: "Download or print", desc: "Click 'Download PNG' to save a high-resolution image file, or use the Print button to generate a printable version of your logo." },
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
          {logoFaqs.map((faq, i) => (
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
        href="https://www.fiverr.com/categories/graphics-design/creative-logo-design"
        label="Need a professional custom logo?"
        description="Hire talented logo designers on Fiverr starting at $5. Get multiple concepts, unlimited revisions, and commercial rights."
      />
    </div>
  );
}
