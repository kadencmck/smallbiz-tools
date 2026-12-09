"use client";

import { useState, useCallback, useRef } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

type QRType = "url" | "text" | "email" | "phone" | "wifi" | "vcard";

const qrTypes: { value: QRType; label: string }[] = [
  { value: "url", label: "URL" },
  { value: "text", label: "Text" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "wifi", label: "WiFi" },
  { value: "vcard", label: "vCard" },
];

const sizeOptions = [
  { label: "Small (200px)", value: 200 },
  { label: "Medium (300px)", value: 300 },
  { label: "Large (500px)", value: 500 },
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
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${fn}\nORG:${org}\nTEL:${tel}\nEMAIL:${emailAddr}\nURL:${url}\nEND:VCARD`;
    }
    default:
      return fields.text || "";
  }
}

function getQRImageUrl(data: string, size: number, fgColor: string, bgColor: string): string {
  const fg = fgColor.replace("#", "");
  const bg = bgColor.replace("#", "");
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}&color=${fg}&bgcolor=${bg}&format=png`;
}

export default function QRCodeGenerator() {
  const [qrType, setQrType] = useState<QRType>("url");
  const [fields, setFields] = useState<Record<string, string>>({ url: "https://example.com" });
  const [size, setSize] = useState(300);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [copied, setCopied] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const updateField = useCallback((key: string, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  }, []);

  const qrData = buildQRData(qrType, fields);
  const qrUrl = getQRImageUrl(qrData, size, fgColor, bgColor);

  const handleDownload = useCallback(() => {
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
            <div className="grid grid-cols-3 gap-2">
              {qrTypes.map((t) => (
                <button
                  key={t.value}
                  onClick={() => {
                    setQrType(t.value);
                    setFields({});
                  }}
                  className={`px-3 py-2 rounded text-sm transition-colors ${
                    qrType === t.value
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {t.label}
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
              onClick={handleDownload}
              className="flex-1 px-4 py-3 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
            >
              Download PNG
            </button>
            <button
              onClick={handleCopyUrl}
              className="px-4 py-3 border border-[var(--border)] rounded-lg hover:bg-[var(--surface)] transition-colors font-medium"
            >
              {copied ? "Copied!" : "Copy URL"}
            </button>
          </div>

          <div className="border border-[var(--border)] rounded-lg p-4">
            <h3 className="text-sm font-medium mb-1">Encoded Data</h3>
            <p className="text-xs text-[var(--muted)] font-mono break-all">{qrData}</p>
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

      <AdPlaceholder size="rectangle" />
      <AffiliateLink
        href="https://www.squarespace.com"
        label="Need a website for your QR code to link to?"
        description="Build a professional business website with Squarespace. Beautiful templates, built-in SEO, and no coding required."
      />
    </div>
  );
}
