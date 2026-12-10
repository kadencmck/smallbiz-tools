"use client";

import { useState, useCallback, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type QRType = "url" | "text" | "email" | "phone" | "wifi" | "vcard" | "sms";

type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

const qrTypes: { value: QRType; label: string; description: string }[] = [
  { value: "url", label: "URL", description: "Link to any website or page" },
  { value: "text", label: "Text", description: "Plain text message" },
  { value: "email", label: "Email", description: "Pre-filled email compose" },
  { value: "phone", label: "Phone", description: "Tap-to-call phone number" },
  { value: "sms", label: "SMS", description: "Pre-filled text message" },
  { value: "wifi", label: "WiFi", description: "Auto-connect to network" },
  { value: "vcard", label: "vCard", description: "Share contact card" },
];

const sizeOptions = [
  { label: "Small (200px)", value: 200 },
  { label: "Medium (300px)", value: 300 },
  { label: "Large (500px)", value: 500 },
  { label: "XL (800px)", value: 800 },
];

const errorCorrectionLevels: { value: ErrorCorrectionLevel; label: string; description: string }[] = [
  { value: "L", label: "Low (7%)", description: "Smallest code, least damage tolerance" },
  { value: "M", label: "Medium (15%)", description: "Good balance of size and durability" },
  { value: "Q", label: "Quartile (25%)", description: "Better damage tolerance" },
  { value: "H", label: "High (30%)", description: "Best for printed materials" },
];

function buildQRData(type: QRType, fields: Record<string, string>): string {
  switch (type) {
    case "url":
      return fields.url || "https://example.com";
    case "text":
      return fields.text || "Hello World";
    case "email": {
      const email = fields.email || "hello@example.com";
      const subject = fields.subject || "";
      const body = fields.body || "";
      return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    case "phone":
      return `tel:${fields.phone || "+1234567890"}`;
    case "sms": {
      const smsPhone = fields.smsPhone || "+1234567890";
      const smsBody = fields.smsBody || "";
      return smsBody ? `smsto:${smsPhone}:${smsBody}` : `smsto:${smsPhone}`;
    }
    case "wifi": {
      const ssid = fields.ssid || "MyNetwork";
      const password = fields.password || "";
      const encryption = fields.encryption || "WPA";
      return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
    }
    case "vcard": {
      const fn = fields.fullName || "John Doe";
      const org = fields.organization || "";
      const tel = fields.vcardPhone || "";
      const emailAddr = fields.vcardEmail || "";
      const url = fields.vcardUrl || "";
      const title = fields.vcardTitle || "";
      const address = fields.vcardAddress || "";
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${fn}\nORG:${org}\nTITLE:${title}\nTEL:${tel}\nEMAIL:${emailAddr}\nURL:${url}\nADR:${address}\nEND:VCARD`;
    }
    default:
      return fields.text || "";
  }
}

function getQRImageUrl(data: string, size: number, fgColor: string, bgColor: string, ecc: ErrorCorrectionLevel, format: "png" | "svg" = "png"): string {
  const fg = fgColor.replace("#", "");
  const bg = bgColor.replace("#", "");
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}&color=${fg}&bgcolor=${bg}&format=${format}&ecc=${ecc}`;
}

const qrFaqs = [
  {
    q: "Are QR codes free to create and use commercially?",
    a: "Yes, standard QR codes are an open technology and completely free to generate and use for any purpose, including commercial use. There are no licensing fees or royalties involved. This generator creates standard QR codes that work with every smartphone camera and QR scanning app worldwide.",
  },
  {
    q: "What is the best size for a printed QR code?",
    a: "The minimum recommended print size for a QR code is about 1 inch by 1 inch (2.5 cm x 2.5 cm) for close-range scanning like business cards. For posters or signage meant to be scanned from a distance, increase the size proportionally. A good rule of thumb is that the QR code should be at least one-tenth the scanning distance, so a sign meant to be scanned from 10 feet away should have a QR code at least 1 foot wide.",
  },
  {
    q: "Can I customize the colors of my QR code?",
    a: "Yes, you can change both the foreground and background colors of your QR code using this generator. However, always maintain high contrast between the two colors for reliable scanning. Dark foreground on a light background works best. Avoid using similar shades or low-contrast combinations, as they can make the code unreadable by some scanners.",
  },
  {
    q: "Do QR codes expire or stop working?",
    a: "Static QR codes like the ones created by this generator never expire. They encode data directly into the code pattern, so they will work indefinitely as long as the linked content (such as a URL) remains active. Dynamic QR codes from paid services can be deactivated, but static QR codes are permanent by nature.",
  },
  {
    q: "What type of QR code should I use for my business?",
    a: "The best QR code type depends on your use case. URL codes are ideal for linking to websites, menus, or landing pages. WiFi codes are perfect for retail stores, restaurants, and offices that offer guest internet access. vCard codes work great on business cards for instant contact sharing. Email and phone codes are useful for customer support or quick-response marketing materials.",
  },
  {
    q: "How do I track how many times my QR code is scanned?",
    a: "Static QR codes do not have built-in tracking. To track scans, link your QR code to a URL that includes UTM parameters (such as utm_source=qr_code) and monitor the traffic in Google Analytics. Alternatively, use a URL shortener like Bitly that provides click analytics before encoding the shortened URL into your QR code.",
  },
  {
    q: "What is error correction and which level should I choose?",
    a: "Error correction allows a QR code to remain scannable even if part of it is damaged, dirty, or obscured. Level L (Low) recovers 7% of data and produces the smallest code. Level M (Medium) recovers 15% and is the default for most uses. Level Q (Quartile) recovers 25% and is good for stickers or labels. Level H (High) recovers 30% and is best for outdoor signage, printed materials on rough surfaces, or codes where you plan to place a logo over part of the pattern.",
  },
  {
    q: "Should I download PNG or SVG format?",
    a: "Use PNG for digital purposes like websites, emails, social media, and presentations. PNG is a raster format that works everywhere but becomes pixelated when scaled up. Use SVG for print materials like business cards, posters, banners, and packaging. SVG is a vector format that scales to any size without losing quality, making it ideal for large-format printing.",
  },
];

export default function QRCodeGenerator() {
  const [qrType, setQrType] = useState<QRType>("url");
  const [fields, setFields] = useState<Record<string, string>>({ url: "https://example.com" });
  const [size, setSize] = useState(300);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [errorCorrection, setErrorCorrection] = useState<ErrorCorrectionLevel>("M");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const updateField = useCallback((key: string, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  }, []);

  const qrData = buildQRData(qrType, fields);
  const qrUrl = getQRImageUrl(qrData, size, fgColor, bgColor, errorCorrection);

  const handleDownloadPng = useCallback(() => {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx || !imgRef.current) return;
    ctx.drawImage(imgRef.current, 0, 0, size, size);
    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [size]);

  const handleDownloadSvg = useCallback(() => {
    const svgUrl = getQRImageUrl(qrData, size, fgColor, bgColor, errorCorrection, "svg");
    const link = document.createElement("a");
    link.download = "qr-code.svg";
    link.href = svgUrl;
    link.target = "_blank";
    link.click();
  }, [qrData, size, fgColor, bgColor, errorCorrection]);

  const handleCopyUrl = useCallback(() => {
    navigator.clipboard.writeText(qrUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [qrUrl]);

  const renderFields = () => {
    switch (qrType) {
      case "url":
        return (
          <input
            type="url"
            value={fields.url || ""}
            onChange={(e) => updateField("url", e.target.value)}
            placeholder="https://your-website.com"
            className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
          />
        );
      case "text":
        return (
          <textarea
            value={fields.text || ""}
            onChange={(e) => updateField("text", e.target.value)}
            placeholder="Enter any text..."
            rows={3}
            className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
          />
        );
      case "email":
        return (
          <div className="space-y-3">
            <input
              type="email"
              value={fields.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="recipient@example.com"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={fields.subject || ""}
              onChange={(e) => updateField("subject", e.target.value)}
              placeholder="Subject line"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <textarea
              value={fields.body || ""}
              onChange={(e) => updateField("body", e.target.value)}
              placeholder="Email body"
              rows={2}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
          </div>
        );
      case "phone":
        return (
          <input
            type="tel"
            value={fields.phone || ""}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
            className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
          />
        );
      case "sms":
        return (
          <div className="space-y-3">
            <input
              type="tel"
              value={fields.smsPhone || ""}
              onChange={(e) => updateField("smsPhone", e.target.value)}
              placeholder="+1 (555) 123-4567"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <textarea
              value={fields.smsBody || ""}
              onChange={(e) => updateField("smsBody", e.target.value)}
              placeholder="Pre-filled message text (optional)"
              rows={2}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
          </div>
        );
      case "wifi":
        return (
          <div className="space-y-3">
            <input
              type="text"
              value={fields.ssid || ""}
              onChange={(e) => updateField("ssid", e.target.value)}
              placeholder="Network name (SSID)"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={fields.password || ""}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="Password"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <select
              value={fields.encryption || "WPA"}
              onChange={(e) => updateField("encryption", e.target.value)}
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
          </div>
        );
      case "vcard":
        return (
          <div className="space-y-3">
            <input
              type="text"
              value={fields.fullName || ""}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Full Name"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={fields.organization || ""}
              onChange={(e) => updateField("organization", e.target.value)}
              placeholder="Organization"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="tel"
              value={fields.vcardPhone || ""}
              onChange={(e) => updateField("vcardPhone", e.target.value)}
              placeholder="Phone number"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={fields.vcardTitle || ""}
              onChange={(e) => updateField("vcardTitle", e.target.value)}
              placeholder="Job Title"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="email"
              value={fields.vcardEmail || ""}
              onChange={(e) => updateField("vcardEmail", e.target.value)}
              placeholder="Email address"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="url"
              value={fields.vcardUrl || ""}
              onChange={(e) => updateField("vcardUrl", e.target.value)}
              placeholder="Website URL"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={fields.vcardAddress || ""}
              onChange={(e) => updateField("vcardAddress", e.target.value)}
              placeholder="Address"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">QR Code Generator</h1>
        <p className="text-[var(--muted)]">
          Create free QR codes for URLs, text, email, phone, WiFi, and contact cards. Customize colors and download instantly.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr,1fr] gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">QR Code Type</legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {qrTypes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => {
                    setQrType(t.value);
                    setFields({});
                  }}
                  className={`px-3 py-2 rounded text-sm transition-colors text-left ${
                    qrType === t.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="font-medium">{t.label}</span>
                  <span className={`block text-xs ${qrType === t.value ? "text-white/70" : "text-[var(--muted)]"}`}>{t.description}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Content</legend>
            {renderFields()}
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Size</legend>
            <div className="flex gap-2">
              {sizeOptions.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSize(s.value)}
                  className={`flex-1 px-3 py-2 rounded text-sm transition-colors ${
                    size === s.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Error Correction</legend>
            <div className="grid grid-cols-2 gap-2">
              {errorCorrectionLevels.map((ec) => (
                <button
                  key={ec.value}
                  onClick={() => setErrorCorrection(ec.value)}
                  className={`px-3 py-2 rounded text-sm transition-colors text-left ${
                    errorCorrection === ec.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="font-medium">{ec.label}</span>
                  <span className={`block text-xs ${errorCorrection === ec.value ? "text-white/70" : "text-[var(--muted)]"}`}>{ec.description}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-[var(--border)] rounded-lg p-4">
            <legend className="text-sm font-medium px-2">Colors</legend>
            <div className="grid grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="text-sm text-[var(--muted)]">Foreground</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="w-10 h-10 border border-[var(--border)] rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-2 py-1 text-sm font-mono"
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
                    className="w-10 h-10 border border-[var(--border)] rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 border border-[var(--border)] rounded px-2 py-1 text-sm font-mono"
                  />
                </div>
              </label>
            </div>
          </fieldset>
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Preview</h2>
          <div
            className="border border-[var(--border)] rounded-lg p-8 flex flex-col items-center justify-center"
            style={{ backgroundColor: bgColor, minHeight: 350 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={qrUrl}
              alt="Generated QR Code"
              width={size}
              height={size}
              crossOrigin="anonymous"
              style={{ imageRendering: "pixelated", maxWidth: "100%", height: "auto" }}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownloadPng}
              className="flex-1 px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
            >
              Download PNG
            </button>
            <button
              onClick={handleDownloadSvg}
              className="flex-1 px-4 py-3 border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
            >
              Download SVG
            </button>
            <button
              onClick={handleCopyUrl}
              className="px-4 py-3 border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
            >
              {copied ? "Copied!" : "Copy URL"}
            </button>
          </div>

          <div className="border border-[var(--border)] rounded-lg p-4">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-medium">Encoded Data</h3>
              <span className="text-xs text-[var(--muted)]">{qrData.length} characters</span>
            </div>
            <p className="text-xs text-[var(--muted)] font-mono break-all">{qrData}</p>
          </div>

          <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--surface)]">
            <h3 className="text-sm font-medium mb-2">Current Settings</h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-[var(--muted)]">
              <span>Type: {qrTypes.find(t => t.value === qrType)?.label}</span>
              <span>Size: {size}x{size}px</span>
              <span>Error Correction: {errorCorrectionLevels.find(e => e.value === errorCorrection)?.label}</span>
              <span>Format: PNG / SVG</span>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          QR Codes for Small Business: A Complete Guide
        </h2>
        <p className="text-[var(--muted)] mb-4">
          QR codes have become an essential marketing and operations tool for small businesses. These two-dimensional barcodes store information that can be instantly read by any smartphone camera, bridging the gap between physical and digital experiences. From restaurant menus to product packaging, QR codes offer a contactless, efficient way to share information with customers.
        </p>
        <h3 className="text-lg font-semibold mb-2">Popular Business Uses for QR Codes</h3>
        <p className="text-[var(--muted)] mb-4">
          Restaurants use QR codes for digital menus, reducing printing costs and enabling instant updates. Retail stores place them on product displays to link to detailed specifications, reviews, or how-to videos. Service businesses print QR codes on business cards that link to contact information, booking pages, or portfolios. Real estate agents use them on property signs to share virtual tours and listing details. Event organizers create QR codes for ticketing, check-in, and attendee engagement.
        </p>
        <h3 className="text-lg font-semibold mb-2">QR Codes for Payments and Transactions</h3>
        <p className="text-[var(--muted)] mb-4">
          QR code payments are growing rapidly worldwide. Small businesses can accept payments by displaying a QR code linked to their payment processor, eliminating the need for expensive point-of-sale hardware. Services like PayPal, Venmo, Square, and many banking apps support QR code payments. This is particularly valuable for pop-up shops, farmers markets, food trucks, and service providers who operate without a fixed storefront.
        </p>
        <h3 className="text-lg font-semibold mb-2">Marketing with QR Codes</h3>
        <p className="text-[var(--muted)] mb-4">
          QR codes transform any printed material into an interactive experience. Add them to flyers, posters, direct mail, packaging, and receipts to drive customers to your website, social media, special offers, or review pages. Track scan analytics to measure the effectiveness of different marketing channels. Use unique QR codes for different campaigns to understand which physical touchpoints drive the most digital engagement.
        </p>
        <h3 className="text-lg font-semibold mb-2">WiFi QR Codes for Customer Experience</h3>
        <p className="text-[var(--muted)] mb-4">
          Offering free WiFi is a customer expectation at many businesses. WiFi QR codes let customers connect to your network instantly by scanning a code, without having to ask for or type in a password. Display the QR code at your entrance, on table tents, or at the checkout counter. This small convenience improves the customer experience and encourages longer visits, which often translates to increased spending.
        </p>
        <h3 className="text-lg font-semibold mb-2">Best Practices for QR Code Design</h3>
        <p className="text-[var(--muted)] mb-4">
          Ensure adequate contrast between the foreground and background colors for reliable scanning. Black on white provides the best scan reliability, but custom colors work well as long as there is sufficient contrast. Always test your QR code with multiple devices before printing. Include a brief call-to-action near the code telling people what they will get when they scan it. Make sure the linked content is mobile-friendly since all scans will come from smartphones.
        </p>
      </section>

      <AdPlaceholder size="rectangle" className="no-print" />

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Always Test Before Printing", text: "Scan your QR code with at least two different phones before committing to a print run. What looks fine on screen can fail on certain camera apps if contrast is too low or the code is too dense." },
            { title: "Add a Call-to-Action", text: "A QR code alone does not tell people what to expect. Place text like \"Scan for menu,\" \"Scan to connect to WiFi,\" or \"Scan to save contact\" directly next to the code to increase scan rates." },
            { title: "Use High Error Correction for Print", text: "If your QR code will be printed on textured surfaces, stickers, or outdoor signage, choose High (30%) error correction. This lets the code remain scannable even if partially damaged or dirty." },
            { title: "Keep URLs Short", text: "Shorter data means fewer modules in the QR pattern, which produces a simpler code that scans faster and from farther away. Use a URL shortener for long links before encoding them." },
            { title: "Mind the Quiet Zone", text: "Leave a white border (quiet zone) of at least 4 modules around the QR code. Cropping too close or placing the code against a busy background can prevent scanners from detecting it." },
            { title: "Use SVG for Large Format Printing", text: "Download the SVG version when printing on banners, posters, or vehicle wraps. SVG scales to any size without pixelation, unlike PNG which can appear blurry when enlarged beyond its pixel dimensions." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table: Static vs Dynamic QR Codes */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Static vs. Dynamic QR Codes</h2>
        <p className="text-sm text-[var(--muted)] mb-4">
          This tool creates static QR codes. Here is how they compare to dynamic QR codes offered by paid services.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Feature</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Static QR (This Tool)</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Dynamic QR (Paid Services)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Cost", "Free, unlimited", "$5-50/month"],
                ["Expiration", "Never expires", "Can be deactivated"],
                ["Edit after printing", "No, data is fixed", "Yes, redirect URL anytime"],
                ["Scan tracking", "No built-in tracking", "Full analytics dashboard"],
                ["Scan speed", "Instant, no redirect", "Slight delay (redirect)"],
                ["Works offline", "Yes (for text, WiFi, vCard)", "No, requires internet"],
                ["Data privacy", "Data encoded locally", "Data stored on third-party server"],
                ["Best for", "Menus, WiFi, contacts, one-time campaigns", "Ongoing campaigns needing analytics or URL changes"],
              ].map(([feature, staticVal, dynamicVal], i) => (
                <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]"}>
                  <td className="px-4 py-2 font-medium border-b border-[var(--border)]">{feature}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{staticVal}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{dynamicVal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* QR Code Type Comparison Table */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Which QR Code Type Should You Use?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--border)] rounded-lg">
            <thead>
              <tr className="bg-[var(--surface)]">
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Type</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Best For</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Example Use</th>
                <th className="text-left px-4 py-3 font-medium border-b border-[var(--border)]">Requires Internet</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["URL", "Websites, landing pages, menus", "Restaurant table tent linking to online menu", "Yes"],
                ["Text", "Simple messages, serial numbers", "Product packaging with care instructions", "No"],
                ["Email", "Customer support, feedback", "Receipt with link to email support team", "No"],
                ["Phone", "Quick-call buttons", "Service van with tap-to-call number", "No"],
                ["SMS", "Opt-in marketing, support", "Event poster to text for RSVP", "No"],
                ["WiFi", "Guest network access", "Coffee shop counter card for free WiFi", "No"],
                ["vCard", "Contact sharing", "Business card with scannable contact info", "No"],
              ].map(([type, bestFor, example, internet], i) => (
                <tr key={i} className={i % 2 === 0 ? "" : "bg-[var(--surface)]"}>
                  <td className="px-4 py-2 font-medium border-b border-[var(--border)]">{type}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{bestFor}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)] text-[var(--muted)]">{example}</td>
                  <td className="px-4 py-2 border-b border-[var(--border)]">{internet}</td>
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
            { step: "Choose the QR code type", desc: "Select from URL, text, email, phone, SMS, WiFi, or vCard depending on what you want the QR code to do when scanned." },
            { step: "Enter your content", desc: "Fill in the relevant fields for your chosen type. For URLs, paste your web address. For WiFi, enter your network name and password." },
            { step: "Set error correction level", desc: "Choose Low for simple digital use, Medium for general purpose, or High for printed materials that may get damaged or dirty." },
            { step: "Customize size and colors", desc: "Pick your output size from 200px to 800px. Adjust foreground and background colors while maintaining high contrast for reliable scanning." },
            { step: "Test the QR code", desc: "Open your phone camera and scan the QR code preview to verify it works correctly before downloading or printing." },
            { step: "Download and use", desc: "Click 'Download PNG' for web use or 'Download SVG' for print. SVG files scale to any size without quality loss. You can also copy the direct URL to embed it online." },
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
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {qrFaqs.map((faq, i) => (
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
        href="https://www.squarespace.com"
        label="Need a website for your QR code to link to?"
        description="Build a professional business website with Squarespace. Beautiful templates, built-in SEO, and no coding required."
      />
    </div>
  );
}
