import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Color Palette Generator - Create Brand Color Schemes",
  description:
    "Generate harmonious color palettes from any base color. Complementary, analogous, triadic, and monochromatic schemes. Free tool for brand design.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Color Palette Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/color-palette-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="color-palette-generator" />
      </div>
    </>
  );
}
