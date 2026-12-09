/**
 * Tool Quality Audit Script
 * Checks every tool page for depth, features, and monetization readiness.
 * Run: npx tsx ops/audit-tools.ts
 */

import * as fs from "fs";
import * as path from "path";

const TOOLS_DIR = path.join(__dirname, "../src/app/tools");

interface QualityCheck {
  slug: string;
  score: number;
  tier: "great" | "good" | "minimum" | "needs-work";
  checks: {
    hasUseClient: boolean;
    hasFormInputs: boolean;
    hasCalculationLogic: boolean;
    hasOutputDisplay: boolean;
    hasDownloadOrPrint: boolean;
    hasFaqSection: boolean;
    hasHowToGuide: boolean;
    hasTipsSection: boolean;
    hasComparisonTable: boolean;
    hasMultipleModes: boolean;
    hasAdPlaceholder: boolean;
    hasAffiliateLink: boolean;
    hasJsonLd: boolean;
    hasRelatedTools: boolean;
    estimatedFeatureCount: number;
    stateVariableCount: number;
    lineCount: number;
  };
  suggestions: string[];
}

function auditTool(slug: string): QualityCheck {
  const pagePath = path.join(TOOLS_DIR, slug, "page.tsx");
  const layoutPath = path.join(TOOLS_DIR, slug, "layout.tsx");
  const suggestions: string[] = [];

  let pageContent = "";
  let layoutContent = "";

  try { pageContent = fs.readFileSync(pagePath, "utf-8"); } catch { /* empty */ }
  try { layoutContent = fs.readFileSync(layoutPath, "utf-8"); } catch { /* empty */ }

  const lineCount = pageContent.split("\n").length;

  // Core functionality checks
  const hasUseClient = pageContent.includes('"use client"');
  const hasFormInputs = /useState/.test(pageContent);
  const hasCalculationLogic = pageContent.includes("Math.") ||
    pageContent.includes("reduce(") ||
    pageContent.includes("toFixed(") ||
    /\*|\+|-|\//.test(pageContent);
  const hasOutputDisplay = pageContent.includes("formatCurrency") ||
    pageContent.includes("toFixed") ||
    pageContent.includes("toLocaleString") ||
    pageContent.includes("result");
  const hasDownloadOrPrint = pageContent.includes("window.print") ||
    pageContent.includes("download") ||
    pageContent.includes("clipboard") ||
    pageContent.includes("navigator.clipboard");

  // Content depth checks
  const lowerContent = pageContent.toLowerCase();
  const hasFaqSection = lowerContent.includes("faq") ||
    lowerContent.includes("frequently asked") ||
    lowerContent.includes("common questions");
  const hasHowToGuide = lowerContent.includes("how to") ||
    lowerContent.includes("step 1") ||
    lowerContent.includes("instructions");
  const hasTipsSection = lowerContent.includes("tips") ||
    lowerContent.includes("pro tip") ||
    lowerContent.includes("best practice");
  const hasComparisonTable = pageContent.includes("<table") ||
    pageContent.includes("<th");
  const hasMultipleModes = (pageContent.match(/setActive|setMode|setType|setTab|activeTab|selected/g) || []).length > 0;

  // Monetization checks
  const hasAdPlaceholder = pageContent.includes("AdPlaceholder");
  const hasAffiliateLink = pageContent.includes("AffiliateLink");
  const hasJsonLd = layoutContent.includes("JsonLd");
  const hasRelatedTools = layoutContent.includes("RelatedTools");

  // Complexity metrics
  const stateVariableCount = (pageContent.match(/useState/g) || []).length;
  const estimatedFeatureCount = [
    hasFormInputs,
    hasCalculationLogic,
    hasOutputDisplay,
    hasDownloadOrPrint,
    hasFaqSection,
    hasHowToGuide,
    hasTipsSection,
    hasComparisonTable,
    hasMultipleModes,
  ].filter(Boolean).length;

  // Generate suggestions
  if (!hasFaqSection) suggestions.push("Add FAQ section (5+ questions) for SEO rich snippets");
  if (!hasDownloadOrPrint) suggestions.push("Add download/print/copy functionality for user value");
  if (!hasHowToGuide) suggestions.push("Add a how-to or step-by-step guide section");
  if (!hasTipsSection) suggestions.push("Add tips/best practices section");
  if (!hasAdPlaceholder) suggestions.push("Add AdPlaceholder component for monetization");
  if (!hasAffiliateLink) suggestions.push("Consider adding relevant AffiliateLink");
  if (stateVariableCount < 3) suggestions.push("Tool may be too simple — consider adding more interactive features");
  if (lineCount < 150) suggestions.push(`Tool is short (${lineCount} lines) — consider adding more depth`);
  if (!hasMultipleModes) suggestions.push("Consider adding multiple modes/tabs for more utility");

  // Calculate score
  let score = 0;
  // Core (40 points)
  if (hasUseClient) score += 5;
  if (hasFormInputs) score += 10;
  if (hasCalculationLogic) score += 10;
  if (hasOutputDisplay) score += 10;
  if (hasDownloadOrPrint) score += 5;
  // Content depth (30 points)
  if (hasFaqSection) score += 10;
  if (hasHowToGuide) score += 5;
  if (hasTipsSection) score += 5;
  if (hasComparisonTable) score += 5;
  if (hasMultipleModes) score += 5;
  // Monetization & SEO (20 points)
  if (hasAdPlaceholder) score += 5;
  if (hasAffiliateLink) score += 5;
  if (hasJsonLd) score += 5;
  if (hasRelatedTools) score += 5;
  // Complexity bonus (10 points)
  if (stateVariableCount >= 5) score += 5;
  if (lineCount >= 300) score += 5;

  let tier: QualityCheck["tier"];
  if (score >= 80) tier = "great";
  else if (score >= 60) tier = "good";
  else if (score >= 40) tier = "minimum";
  else tier = "needs-work";

  return {
    slug,
    score,
    tier,
    checks: {
      hasUseClient,
      hasFormInputs,
      hasCalculationLogic,
      hasOutputDisplay,
      hasDownloadOrPrint,
      hasFaqSection,
      hasHowToGuide,
      hasTipsSection,
      hasComparisonTable,
      hasMultipleModes,
      hasAdPlaceholder,
      hasAffiliateLink,
      hasJsonLd,
      hasRelatedTools,
      estimatedFeatureCount,
      stateVariableCount,
      lineCount,
    },
    suggestions,
  };
}

function getToolSlugs(): string[] {
  if (!fs.existsSync(TOOLS_DIR)) return [];
  return fs.readdirSync(TOOLS_DIR).filter((f) => {
    const fullPath = path.join(TOOLS_DIR, f);
    return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, "page.tsx"));
  });
}

function main() {
  console.log("🛠️  TOOL QUALITY AUDIT");
  console.log("=".repeat(60));
  console.log(`Date: ${new Date().toISOString().split("T")[0]}\n`);

  const slugs = getToolSlugs();
  const audits = slugs.map(auditTool);

  // Sort by score
  audits.sort((a, b) => a.score - b.score);

  // Summary
  const avgScore = Math.round(audits.reduce((sum, a) => sum + a.score, 0) / audits.length);
  const tiers = { great: 0, good: 0, minimum: 0, "needs-work": 0 };
  audits.forEach((a) => tiers[a.tier]++);

  console.log("📊 SUMMARY");
  console.log("-".repeat(40));
  console.log(`Total tools: ${audits.length}`);
  console.log(`Average quality score: ${avgScore}/100`);
  console.log(`  🟢 Great (80+):    ${tiers.great}`);
  console.log(`  🟡 Good (60-79):   ${tiers.good}`);
  console.log(`  🟠 Minimum (40-59): ${tiers.minimum}`);
  console.log(`  🔴 Needs work (<40): ${tiers["needs-work"]}`);
  console.log();

  // Feature coverage
  const withFaq = audits.filter((a) => a.checks.hasFaqSection).length;
  const withDownload = audits.filter((a) => a.checks.hasDownloadOrPrint).length;
  const withAds = audits.filter((a) => a.checks.hasAdPlaceholder).length;
  const withAffiliate = audits.filter((a) => a.checks.hasAffiliateLink).length;
  const withTips = audits.filter((a) => a.checks.hasTipsSection).length;

  console.log("📈 FEATURE COVERAGE");
  console.log("-".repeat(40));
  console.log(`FAQ sections:     ${withFaq}/${audits.length} (${Math.round(withFaq / audits.length * 100)}%)`);
  console.log(`Download/Print:   ${withDownload}/${audits.length} (${Math.round(withDownload / audits.length * 100)}%)`);
  console.log(`Tips/Best practices: ${withTips}/${audits.length} (${Math.round(withTips / audits.length * 100)}%)`);
  console.log(`Ad placements:    ${withAds}/${audits.length} (${Math.round(withAds / audits.length * 100)}%)`);
  console.log(`Affiliate links:  ${withAffiliate}/${audits.length} (${Math.round(withAffiliate / audits.length * 100)}%)`);
  console.log();

  // Per-tool details
  console.log("📄 PER-TOOL DETAILS (worst first)");
  console.log("-".repeat(40));

  for (const audit of audits) {
    const emoji = audit.tier === "great" ? "🟢" :
      audit.tier === "good" ? "🟡" :
      audit.tier === "minimum" ? "🟠" : "🔴";

    console.log(`\n${emoji} ${audit.slug} — ${audit.score}/100 (${audit.tier})`);
    console.log(`   ${audit.checks.lineCount} lines | ${audit.checks.stateVariableCount} state vars | ${audit.checks.estimatedFeatureCount} features`);

    if (audit.suggestions.length > 0) {
      console.log("   Suggestions:");
      audit.suggestions.forEach((s) => console.log(`   → ${s}`));
    }
  }

  // Priority improvements
  console.log("\n\n🎯 HIGHEST-ROI IMPROVEMENTS");
  console.log("=".repeat(60));

  if (tiers["needs-work"] > 0) {
    console.log("\n1. FIX BROKEN/THIN TOOLS:");
    audits.filter((a) => a.tier === "needs-work").forEach((a) => {
      console.log(`   - ${a.slug}: ${a.suggestions.slice(0, 2).join("; ")}`);
    });
  }

  if (withFaq < audits.length) {
    console.log(`\n2. ADD FAQ SECTIONS (${audits.length - withFaq} tools missing):`);
    console.log("   Each FAQ section adds ~200 words of keyword-rich content and enables FAQ rich snippets in Google.");
    console.log("   Tools: " + audits.filter((a) => !a.checks.hasFaqSection).map((a) => a.slug).join(", "));
  }

  if (withAds < audits.length) {
    console.log(`\n3. ADD AD PLACEMENTS (${audits.length - withAds} tools missing):`);
    console.log("   Every page without an ad placement is leaving money on the table.");
    console.log("   Tools: " + audits.filter((a) => !a.checks.hasAdPlaceholder).map((a) => a.slug).join(", "));
  }

  console.log("\n" + "=".repeat(60));
  console.log("Run this audit again after making improvements to track progress.");
}

main();
