/**
 * Performance Audit Script
 * Reads real traffic/revenue data and identifies what to fix for more money.
 *
 * Data sources:
 * 1. ops/metrics.json — manually or automatically updated with GA/GSC/AdSense data
 * 2. Code quality scores from the other audit scripts
 *
 * Run: npx tsx ops/audit-performance.ts
 */

import * as fs from "fs";
import * as path from "path";

interface PageMetrics {
  slug: string;
  // Traffic (from Google Analytics)
  pageviews?: number;
  uniqueVisitors?: number;
  avgTimeOnPage?: number; // seconds
  bounceRate?: number; // 0-100
  // Search (from Google Search Console)
  impressions?: number;
  clicks?: number;
  ctr?: number; // 0-100
  avgPosition?: number;
  topQuery?: string;
  // Revenue (from AdSense)
  adRevenue?: number;
  adRpm?: number; // revenue per 1000 views
  // Computed
  potentialScore?: number;
}

interface MetricsFile {
  lastUpdated: string;
  source: string;
  pages: PageMetrics[];
}

const METRICS_PATH = path.join(__dirname, "metrics.json");
const TOOLS_DIR = path.join(__dirname, "../src/app/tools");

function getToolSlugs(): string[] {
  if (!fs.existsSync(TOOLS_DIR)) return [];
  return fs.readdirSync(TOOLS_DIR).filter((f) => {
    const fullPath = path.join(TOOLS_DIR, f);
    return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, "page.tsx"));
  });
}

function loadMetrics(): MetricsFile | null {
  if (!fs.existsSync(METRICS_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(METRICS_PATH, "utf-8"));
  } catch {
    return null;
  }
}

function calculatePotential(page: PageMetrics): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 50; // baseline

  // HIGH IMPRESSIONS + LOW CTR = easy win (fix title/description)
  if (page.impressions && page.ctr !== undefined) {
    if (page.impressions > 100 && page.ctr < 3) {
      score += 30;
      reasons.push(`High impressions (${page.impressions}) but low CTR (${page.ctr}%) — rewrite title & meta description`);
    } else if (page.impressions > 500 && page.ctr < 5) {
      score += 20;
      reasons.push(`Good impressions (${page.impressions}) but CTR could be better (${page.ctr}%) — optimize title`);
    }
  }

  // HIGH TRAFFIC + HIGH BOUNCE = page isn't delivering value
  if (page.pageviews && page.bounceRate !== undefined) {
    if (page.pageviews > 50 && page.bounceRate > 70) {
      score += 25;
      reasons.push(`Getting traffic (${page.pageviews} views) but ${page.bounceRate}% bounce — improve tool UX or add more content`);
    }
  }

  // LOW TIME ON PAGE = people aren't engaging
  if (page.avgTimeOnPage !== undefined && page.pageviews && page.pageviews > 20) {
    if (page.avgTimeOnPage < 30) {
      score += 15;
      reasons.push(`Users leave fast (${page.avgTimeOnPage}s avg) — tool may be too simple or confusing`);
    }
  }

  // RANKING ON PAGE 2 = almost there, push to page 1
  if (page.avgPosition !== undefined) {
    if (page.avgPosition > 10 && page.avgPosition <= 20) {
      score += 25;
      reasons.push(`Ranking position ${page.avgPosition.toFixed(1)} (page 2) — add content to push to page 1`);
    } else if (page.avgPosition > 20 && page.avgPosition <= 50) {
      score += 10;
      reasons.push(`Ranking position ${page.avgPosition.toFixed(1)} — needs more content and backlinks`);
    } else if (page.avgPosition <= 10) {
      score -= 10; // already doing well, lower priority
    }
  }

  // HIGH RPM PAGE = protect and improve it
  if (page.adRpm && page.adRpm > 10) {
    score += 15;
    reasons.push(`High-value page ($${page.adRpm.toFixed(2)} RPM) — add more ad placements and content`);
  }

  // NO TRAFFIC AT ALL = might need a different keyword strategy
  if (page.pageviews !== undefined && page.pageviews === 0 && page.impressions !== undefined && page.impressions === 0) {
    score += 5;
    reasons.push("Zero traffic and zero impressions — page may not be indexed or targeting wrong keywords");
  }

  return { score: Math.max(0, Math.min(100, score)), reasons };
}

function main() {
  console.log("📈 PERFORMANCE AUDIT");
  console.log("=".repeat(60));
  console.log(`Date: ${new Date().toISOString().split("T")[0]}\n`);

  const metrics = loadMetrics();
  const allSlugs = getToolSlugs();

  if (!metrics) {
    console.log("⚠️  No metrics data found at ops/metrics.json");
    console.log("");
    console.log("This audit needs real traffic data to work. Here's how to get it:\n");
    console.log("STEP 1: Deploy the site to Vercel");
    console.log("STEP 2: Add Google Analytics (set NEXT_PUBLIC_GA_MEASUREMENT_ID env var)");
    console.log("STEP 3: Submit sitemap to Google Search Console");
    console.log("STEP 4: Wait 2-4 weeks for data to accumulate");
    console.log("STEP 5: Export data to ops/metrics.json (format below)\n");
    console.log("You can manually create ops/metrics.json or use the GA4/GSC APIs.\n");

    // Generate template
    const template: MetricsFile = {
      lastUpdated: new Date().toISOString().split("T")[0],
      source: "manual",
      pages: allSlugs.slice(0, 3).map((slug) => ({
        slug,
        pageviews: 0,
        uniqueVisitors: 0,
        avgTimeOnPage: 0,
        bounceRate: 0,
        impressions: 0,
        clicks: 0,
        ctr: 0,
        avgPosition: 0,
        topQuery: "",
        adRevenue: 0,
        adRpm: 0,
      })),
    };

    console.log("Template for ops/metrics.json:");
    console.log("```json");
    console.log(JSON.stringify(template, null, 2));
    console.log("```");
    console.log(`\n(Include all ${allSlugs.length} tool slugs in the pages array)`);

    // Still provide useful output: estimate search volume potential
    console.log("\n\n📊 ESTIMATED KEYWORD VALUE (pre-traffic)");
    console.log("-".repeat(40));
    console.log("Based on keyword competitiveness and typical CPC:\n");

    const keywordValue: { slug: string; estimatedCpc: string; searchVolume: string; priority: string }[] = [
      { slug: "invoice-generator", estimatedCpc: "$3-8", searchVolume: "High (40K+/mo)", priority: "🔥 Top" },
      { slug: "business-loan-calculator", estimatedCpc: "$10-50", searchVolume: "High (20K+/mo)", priority: "🔥 Top" },
      { slug: "paycheck-calculator", estimatedCpc: "$2-5", searchVolume: "Very High (100K+/mo)", priority: "🔥 Top" },
      { slug: "profit-margin-calculator", estimatedCpc: "$2-6", searchVolume: "High (30K+/mo)", priority: "🔥 Top" },
      { slug: "business-name-generator", estimatedCpc: "$1-4", searchVolume: "High (50K+/mo)", priority: "🔥 Top" },
      { slug: "qr-code-generator", estimatedCpc: "$0.50-2", searchVolume: "Very High (200K+/mo)", priority: "🔥 Top" },
      { slug: "nda-generator", estimatedCpc: "$5-15", searchVolume: "Medium (10K+/mo)", priority: "⭐ High" },
      { slug: "privacy-policy-generator", estimatedCpc: "$3-10", searchVolume: "Medium (15K+/mo)", priority: "⭐ High" },
      { slug: "receipt-maker", estimatedCpc: "$2-5", searchVolume: "Medium (15K+/mo)", priority: "⭐ High" },
      { slug: "roi-calculator", estimatedCpc: "$3-8", searchVolume: "Medium (10K+/mo)", priority: "⭐ High" },
      { slug: "break-even-calculator", estimatedCpc: "$2-5", searchVolume: "Medium (8K+/mo)", priority: "⭐ High" },
      { slug: "sales-tax-calculator", estimatedCpc: "$1-3", searchVolume: "High (30K+/mo)", priority: "⭐ High" },
      { slug: "tip-calculator", estimatedCpc: "$0.25-1", searchVolume: "Very High (150K+/mo)", priority: "⭐ High" },
      { slug: "percentage-calculator", estimatedCpc: "$0.25-1", searchVolume: "Very High (200K+/mo)", priority: "⭐ High" },
      { slug: "markup-calculator", estimatedCpc: "$1-4", searchVolume: "Medium (8K+/mo)", priority: "Medium" },
      { slug: "hourly-to-salary-calculator", estimatedCpc: "$1-3", searchVolume: "High (20K+/mo)", priority: "Medium" },
      { slug: "contract-generator", estimatedCpc: "$5-12", searchVolume: "Medium (5K+/mo)", priority: "Medium" },
      { slug: "terms-of-service-generator", estimatedCpc: "$3-8", searchVolume: "Medium (5K+/mo)", priority: "Medium" },
      { slug: "offer-letter-generator", estimatedCpc: "$2-5", searchVolume: "Low (3K+/mo)", priority: "Medium" },
      { slug: "job-description-generator", estimatedCpc: "$2-6", searchVolume: "Medium (8K+/mo)", priority: "Medium" },
    ];

    console.log("Priority tools to rank for (highest revenue potential):\n");
    for (const kw of keywordValue) {
      console.log(`${kw.priority} ${kw.slug}`);
      console.log(`   Search volume: ${kw.searchVolume} | Estimated CPC: ${kw.estimatedCpc}`);
    }

    console.log("\n\n🎯 PRE-TRAFFIC ACTION PLAN");
    console.log("=".repeat(60));
    console.log("\nSince we don't have real data yet, focus on:");
    console.log("1. DEPLOY to Vercel (required for everything else)");
    console.log("2. Submit sitemap to Google Search Console");
    console.log("3. Add Google Analytics");
    console.log("4. Focus content improvements on 🔥 Top priority tools above");
    console.log("5. These pages have highest search volume × CPC = most revenue potential");
    console.log("6. Once we have 2-4 weeks of data, re-run this audit with real numbers");

    return;
  }

  // We have metrics data!
  console.log(`📅 Metrics last updated: ${metrics.lastUpdated}`);
  console.log(`📊 Source: ${metrics.source}`);
  console.log(`📄 Pages with data: ${metrics.pages.length}/${allSlugs.length}\n`);

  // Calculate potential for each page
  const analyzed = metrics.pages.map((page) => {
    const { score, reasons } = calculatePotential(page);
    return { ...page, potentialScore: score, reasons };
  });

  // Sort by improvement potential (highest first)
  analyzed.sort((a, b) => (b.potentialScore || 0) - (a.potentialScore || 0));

  // Revenue summary
  const totalRevenue = analyzed.reduce((sum, p) => sum + (p.adRevenue || 0), 0);
  const totalPageviews = analyzed.reduce((sum, p) => sum + (p.pageviews || 0), 0);
  const totalClicks = analyzed.reduce((sum, p) => sum + (p.clicks || 0), 0);
  const totalImpressions = analyzed.reduce((sum, p) => sum + (p.impressions || 0), 0);

  console.log("💰 REVENUE SUMMARY");
  console.log("-".repeat(40));
  console.log(`Total ad revenue: $${totalRevenue.toFixed(2)}`);
  console.log(`Total pageviews: ${totalPageviews.toLocaleString()}`);
  console.log(`Overall RPM: $${totalPageviews > 0 ? ((totalRevenue / totalPageviews) * 1000).toFixed(2) : "0.00"}`);
  console.log(`Search impressions: ${totalImpressions.toLocaleString()}`);
  console.log(`Search clicks: ${totalClicks.toLocaleString()}`);
  console.log(`Average CTR: ${totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(1) : "0"}%`);
  console.log();

  // Top revenue pages
  const byRevenue = [...analyzed].sort((a, b) => (b.adRevenue || 0) - (a.adRevenue || 0));
  const topEarners = byRevenue.filter((p) => (p.adRevenue || 0) > 0).slice(0, 5);
  if (topEarners.length > 0) {
    console.log("🏆 TOP EARNING PAGES");
    console.log("-".repeat(40));
    topEarners.forEach((p, i) => {
      console.log(`${i + 1}. ${p.slug} — $${(p.adRevenue || 0).toFixed(2)} (${p.pageviews || 0} views, $${(p.adRpm || 0).toFixed(2)} RPM)`);
    });
    console.log();
  }

  // Top traffic pages
  const byTraffic = [...analyzed].sort((a, b) => (b.pageviews || 0) - (a.pageviews || 0));
  const topTraffic = byTraffic.filter((p) => (p.pageviews || 0) > 0).slice(0, 5);
  if (topTraffic.length > 0) {
    console.log("👀 TOP TRAFFIC PAGES");
    console.log("-".repeat(40));
    topTraffic.forEach((p, i) => {
      console.log(`${i + 1}. ${p.slug} — ${p.pageviews || 0} views (${p.bounceRate || 0}% bounce, ${p.avgTimeOnPage || 0}s avg time)`);
    });
    console.log();
  }

  // Pages with zero traffic
  const zeroTraffic = allSlugs.filter((slug) => {
    const found = analyzed.find((p) => p.slug === slug);
    return !found || (found.pageviews || 0) === 0;
  });
  if (zeroTraffic.length > 0) {
    console.log(`⚠️  ZERO TRAFFIC PAGES (${zeroTraffic.length})`);
    console.log("-".repeat(40));
    console.log(zeroTraffic.join(", "));
    console.log();
  }

  // Improvement opportunities (sorted by potential)
  console.log("🎯 IMPROVEMENT OPPORTUNITIES (highest ROI first)");
  console.log("=".repeat(60));

  const withOpportunities = analyzed.filter((p) => p.reasons.length > 0);
  for (const page of withOpportunities.slice(0, 10)) {
    console.log(`\n📄 ${page.slug} — Potential: ${page.potentialScore}/100`);
    page.reasons.forEach((r) => console.log(`   → ${r}`));
  }

  // Specific action items
  console.log("\n\n📋 THIS CYCLE'S ACTION ITEMS");
  console.log("=".repeat(60));

  // Find the single highest-ROI fix
  if (withOpportunities.length > 0) {
    const top = withOpportunities[0];
    console.log(`\n🥇 #1 Priority: ${top.slug}`);
    console.log(`   ${top.reasons[0]}`);
  }

  // Find pages ranking 11-20 (page 2 of Google)
  const page2 = analyzed.filter((p) => p.avgPosition && p.avgPosition > 10 && p.avgPosition <= 20);
  if (page2.length > 0) {
    console.log(`\n📈 Quick wins — pages on Google page 2 (push to page 1):`);
    page2.forEach((p) => console.log(`   - ${p.slug} (position ${(p.avgPosition || 0).toFixed(1)}, query: "${p.topQuery || "unknown"}")`));
  }

  // Find high-impression low-CTR pages
  const lowCtr = analyzed.filter((p) => (p.impressions || 0) > 100 && (p.ctr || 0) < 3);
  if (lowCtr.length > 0) {
    console.log(`\n✏️  Title/description rewrites needed (high impressions, low CTR):`);
    lowCtr.forEach((p) => console.log(`   - ${p.slug} (${p.impressions} impressions, ${(p.ctr || 0).toFixed(1)}% CTR)`));
  }

  console.log("\n" + "=".repeat(60));
  console.log("Update ops/metrics.json with fresh data, then re-run this audit.");
}

main();
