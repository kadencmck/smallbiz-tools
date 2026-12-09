/**
 * SEO Audit Script
 * Checks every tool page for SEO best practices.
 * Run: npx tsx ops/audit-seo.ts
 */

import * as fs from "fs";
import * as path from "path";

const TOOLS_DIR = path.join(__dirname, "../src/app/tools");
const BLOG_DIR = path.join(__dirname, "../src/app/blog");

interface Issue {
  severity: "error" | "warning" | "info";
  message: string;
}

interface PageAudit {
  slug: string;
  type: "tool" | "blog";
  issues: Issue[];
  score: number;
  details: {
    hasMetaTitle: boolean;
    titleLength: number;
    hasMetaDescription: boolean;
    descriptionLength: number;
    hasJsonLd: boolean;
    hasRelatedTools: boolean;
    hasAdPlaceholder: boolean;
    hasAffiliateLink: boolean;
    hasH1: boolean;
    estimatedWordCount: number;
    hasFaqSection: boolean;
  };
}

function auditToolPage(slug: string): PageAudit {
  const layoutPath = path.join(TOOLS_DIR, slug, "layout.tsx");
  const pagePath = path.join(TOOLS_DIR, slug, "page.tsx");
  const issues: Issue[] = [];

  let layoutContent = "";
  let pageContent = "";

  try {
    layoutContent = fs.readFileSync(layoutPath, "utf-8");
  } catch {
    issues.push({ severity: "error", message: "Missing layout.tsx" });
  }

  try {
    pageContent = fs.readFileSync(pagePath, "utf-8");
  } catch {
    issues.push({ severity: "error", message: "Missing page.tsx" });
  }

  // Check meta title
  const titleMatch = layoutContent.match(/title:\s*["'`]([^"'`]+)["'`]/);
  const hasMetaTitle = !!titleMatch;
  const titleLength = titleMatch ? titleMatch[1].length : 0;

  if (!hasMetaTitle) {
    issues.push({ severity: "error", message: "Missing meta title" });
  } else {
    if (titleLength < 30) issues.push({ severity: "warning", message: `Title too short (${titleLength} chars, aim for 50-60)` });
    if (titleLength > 70) issues.push({ severity: "warning", message: `Title too long (${titleLength} chars, aim for 50-60)` });
    if (!titleMatch![1].toLowerCase().includes("free")) {
      issues.push({ severity: "info", message: 'Title doesn\'t include "free" — consider adding it' });
    }
  }

  // Check meta description
  const descMatch = layoutContent.match(/description:\s*\n?\s*["'`]([^"'`]+)["'`]/);
  const hasMetaDescription = !!descMatch;
  const descriptionLength = descMatch ? descMatch[1].length : 0;

  if (!hasMetaDescription) {
    issues.push({ severity: "error", message: "Missing meta description" });
  } else {
    if (descriptionLength < 120) issues.push({ severity: "warning", message: `Description too short (${descriptionLength} chars, aim for 140-160)` });
    if (descriptionLength > 170) issues.push({ severity: "warning", message: `Description too long (${descriptionLength} chars, aim for 140-160)` });
  }

  // Check JSON-LD
  const hasJsonLd = layoutContent.includes("JsonLd");
  if (!hasJsonLd) issues.push({ severity: "error", message: "Missing JSON-LD structured data" });

  // Check RelatedTools
  const hasRelatedTools = layoutContent.includes("RelatedTools");
  if (!hasRelatedTools) issues.push({ severity: "warning", message: "Missing RelatedTools component" });

  // Check H1
  const hasH1 = pageContent.includes("<h1") || pageContent.includes("<h1>");
  if (!hasH1) issues.push({ severity: "error", message: "Missing H1 heading" });

  // Check ad placeholder
  const hasAdPlaceholder = pageContent.includes("AdPlaceholder");
  if (!hasAdPlaceholder) issues.push({ severity: "info", message: "No AdPlaceholder component — missing monetization opportunity" });

  // Check affiliate links
  const hasAffiliateLink = pageContent.includes("AffiliateLink");

  // Estimate word count (strip JSX/code, count remaining words)
  const textContent = pageContent
    .replace(/\{[^}]*\}/g, " ") // remove JSX expressions
    .replace(/<[^>]*>/g, " ") // remove HTML tags
    .replace(/import.*from.*/g, "") // remove imports
    .replace(/export.*function.*/g, "") // remove exports
    .replace(/const.*=.*/g, "") // remove const declarations
    .replace(/[{}();]/g, " "); // remove syntax
  const estimatedWordCount = textContent.split(/\s+/).filter((w) => w.length > 2).length;

  if (estimatedWordCount < 100) {
    issues.push({ severity: "error", message: `Very thin content (~${estimatedWordCount} words, need 500+)` });
  } else if (estimatedWordCount < 300) {
    issues.push({ severity: "warning", message: `Thin content (~${estimatedWordCount} words, aim for 500+)` });
  }

  // Check FAQ section
  const hasFaqSection = pageContent.toLowerCase().includes("faq") ||
    pageContent.toLowerCase().includes("frequently asked") ||
    pageContent.toLowerCase().includes("common questions");

  if (!hasFaqSection) {
    issues.push({ severity: "warning", message: "No FAQ section — add one for SEO (FAQ rich snippets)" });
  }

  // Calculate score
  let score = 100;
  for (const issue of issues) {
    if (issue.severity === "error") score -= 15;
    if (issue.severity === "warning") score -= 5;
    if (issue.severity === "info") score -= 2;
  }
  score = Math.max(0, score);

  return {
    slug,
    type: "tool",
    issues,
    score,
    details: {
      hasMetaTitle,
      titleLength,
      hasMetaDescription,
      descriptionLength,
      hasJsonLd,
      hasRelatedTools,
      hasAdPlaceholder,
      hasAffiliateLink,
      hasH1,
      estimatedWordCount,
      hasFaqSection,
    },
  };
}

function getToolSlugs(): string[] {
  if (!fs.existsSync(TOOLS_DIR)) return [];
  return fs.readdirSync(TOOLS_DIR).filter((f) => {
    const fullPath = path.join(TOOLS_DIR, f);
    return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, "page.tsx"));
  });
}

function getBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter((f) => {
    const fullPath = path.join(BLOG_DIR, f);
    return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, "page.tsx"));
  });
}

// Cross-reference checks
function checkCrossReferences(slugs: string[]) {
  const issues: string[] = [];

  // Check sitemap
  const sitemapPath = path.join(__dirname, "../src/app/sitemap.ts");
  const sitemapContent = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, "utf-8") : "";

  // Check tools index
  const toolsIndexPath = path.join(TOOLS_DIR, "page.tsx");
  const toolsIndexContent = fs.existsSync(toolsIndexPath) ? fs.readFileSync(toolsIndexPath, "utf-8") : "";

  // Check homepage
  const homePath = path.join(__dirname, "../src/app/page.tsx");
  const homeContent = fs.existsSync(homePath) ? fs.readFileSync(homePath, "utf-8") : "";

  // Check RelatedTools
  const relatedPath = path.join(__dirname, "../src/components/RelatedTools.tsx");
  const relatedContent = fs.existsSync(relatedPath) ? fs.readFileSync(relatedPath, "utf-8") : "";

  for (const slug of slugs) {
    if (!sitemapContent.includes(`"${slug}"`)) {
      issues.push(`⚠️  ${slug} is NOT in sitemap.ts`);
    }
    if (!toolsIndexContent.includes(slug)) {
      issues.push(`⚠️  ${slug} is NOT in tools index page`);
    }
    if (!homeContent.includes(slug)) {
      issues.push(`⚠️  ${slug} is NOT on homepage`);
    }
    if (!relatedContent.includes(`"${slug}"`)) {
      issues.push(`⚠️  ${slug} is NOT in RelatedTools component`);
    }
  }

  return issues;
}

// Main
function main() {
  console.log("🔍 SEO AUDIT REPORT");
  console.log("=".repeat(60));
  console.log(`Date: ${new Date().toISOString().split("T")[0]}\n`);

  const toolSlugs = getToolSlugs();
  console.log(`Found ${toolSlugs.length} tool pages\n`);

  const audits = toolSlugs.map(auditToolPage);

  // Sort by score (worst first)
  audits.sort((a, b) => a.score - b.score);

  // Summary
  const avgScore = Math.round(audits.reduce((sum, a) => sum + a.score, 0) / audits.length);
  const errorCount = audits.reduce((sum, a) => sum + a.issues.filter((i) => i.severity === "error").length, 0);
  const warningCount = audits.reduce((sum, a) => sum + a.issues.filter((i) => i.severity === "warning").length, 0);

  console.log("📊 SUMMARY");
  console.log("-".repeat(40));
  console.log(`Average SEO score: ${avgScore}/100`);
  console.log(`Total errors: ${errorCount}`);
  console.log(`Total warnings: ${warningCount}`);
  console.log(`Pages with FAQ: ${audits.filter((a) => a.details.hasFaqSection).length}/${audits.length}`);
  console.log(`Pages with ads: ${audits.filter((a) => a.details.hasAdPlaceholder).length}/${audits.length}`);
  console.log(`Pages with affiliates: ${audits.filter((a) => a.details.hasAffiliateLink).length}/${audits.length}`);
  console.log();

  // Cross-reference check
  console.log("🔗 CROSS-REFERENCE CHECK");
  console.log("-".repeat(40));
  const crossIssues = checkCrossReferences(toolSlugs);
  if (crossIssues.length === 0) {
    console.log("✅ All tools are listed in sitemap, homepage, tools index, and RelatedTools");
  } else {
    crossIssues.forEach((i) => console.log(i));
  }
  console.log();

  // Per-page details (worst scores first)
  console.log("📄 PER-PAGE DETAILS (worst first)");
  console.log("-".repeat(40));

  for (const audit of audits) {
    const emoji = audit.score >= 80 ? "✅" : audit.score >= 60 ? "⚠️" : "❌";
    console.log(`\n${emoji} ${audit.slug} — Score: ${audit.score}/100`);

    if (audit.issues.length === 0) {
      console.log("   No issues found");
    } else {
      for (const issue of audit.issues) {
        const icon = issue.severity === "error" ? "🔴" : issue.severity === "warning" ? "🟡" : "🔵";
        console.log(`   ${icon} ${issue.message}`);
      }
    }
  }

  // Action items
  console.log("\n\n🎯 TOP PRIORITY FIXES");
  console.log("=".repeat(60));

  const worstPages = audits.filter((a) => a.score < 70).slice(0, 5);
  if (worstPages.length > 0) {
    console.log("\nLowest-scoring pages (fix these first):");
    worstPages.forEach((a) => {
      console.log(`  - ${a.slug} (${a.score}/100): ${a.issues.filter((i) => i.severity === "error").map((i) => i.message).join(", ")}`);
    });
  }

  const noFaq = audits.filter((a) => !a.details.hasFaqSection);
  if (noFaq.length > 0) {
    console.log(`\nPages missing FAQ section (${noFaq.length}):`);
    console.log(`  ${noFaq.map((a) => a.slug).join(", ")}`);
  }

  const thinContent = audits.filter((a) => a.details.estimatedWordCount < 300);
  if (thinContent.length > 0) {
    console.log(`\nThin content pages (${thinContent.length}):`);
    thinContent.forEach((a) => {
      console.log(`  - ${a.slug} (~${a.details.estimatedWordCount} words)`);
    });
  }

  console.log("\n" + "=".repeat(60));
  console.log("Run this audit again after making improvements to track progress.");
}

main();
