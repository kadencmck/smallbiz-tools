/**
 * Pull Metrics — Automatically fetches data from Google Analytics, Search Console, and AdSense
 * Writes results to ops/metrics.json for the performance audit to consume.
 *
 * Run: npx tsx ops/pull-metrics.ts
 *
 * ONE-TIME SETUP (do this once, then it's fully automated):
 *
 * 1. Go to https://console.cloud.google.com
 * 2. Create a project (or use existing)
 * 3. Enable these APIs:
 *    - Google Analytics Data API
 *    - Google Search Console API
 *    - AdSense Management API (optional, for revenue data)
 * 4. Create a Service Account:
 *    - IAM & Admin → Service Accounts → Create
 *    - Download the JSON key file
 *    - Save it as ops/google-credentials.json (this file is gitignored)
 * 5. Grant access:
 *    - Google Analytics: Add the service account email as a Viewer on your GA4 property
 *    - Search Console: Add the service account email as a user on your site
 *    - AdSense: Add the service account email to your AdSense account
 * 6. Set these env vars (or create ops/.env):
 *    - GOOGLE_APPLICATION_CREDENTIALS=ops/google-credentials.json
 *    - GA4_PROPERTY_ID=properties/XXXXXXXX (from GA4 Admin → Property Settings)
 *    - SEARCH_CONSOLE_SITE=https://smallbiz-tools.vercel.app
 *    - ADSENSE_ACCOUNT_ID=accounts/pub-XXXXXXXX (optional)
 */

import * as fs from "fs";
import * as path from "path";
import { google } from "googleapis";

const METRICS_PATH = path.join(__dirname, "metrics.json");
const CREDENTIALS_PATH = path.join(__dirname, "google-credentials.json");
const ENV_PATH = path.join(__dirname, ".env");

// Load env vars from ops/.env if it exists
function loadEnv() {
  if (fs.existsSync(ENV_PATH)) {
    const content = fs.readFileSync(ENV_PATH, "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex > 0) {
        const key = trimmed.slice(0, eqIndex).trim();
        const value = trimmed.slice(eqIndex + 1).trim();
        if (!process.env[key]) process.env[key] = value;
      }
    }
  }
}

// Tool slugs (read from filesystem)
function getToolSlugs(): string[] {
  const toolsDir = path.join(__dirname, "../src/app/tools");
  if (!fs.existsSync(toolsDir)) return [];
  return fs.readdirSync(toolsDir).filter((f) => {
    const fullPath = path.join(toolsDir, f);
    return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, "page.tsx"));
  });
}

async function getAuth() {
  if (fs.existsSync(CREDENTIALS_PATH)) {
    const credentials = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: [
        "https://www.googleapis.com/auth/analytics.readonly",
        "https://www.googleapis.com/auth/webmasters.readonly",
        "https://www.googleapis.com/auth/adsense.readonly",
      ],
    });
    return auth;
  }

  // Try default credentials
  const auth = new google.auth.GoogleAuth({
    scopes: [
      "https://www.googleapis.com/auth/analytics.readonly",
      "https://www.googleapis.com/auth/webmasters.readonly",
      "https://www.googleapis.com/auth/adsense.readonly",
    ],
  });
  return auth;
}

interface PageMetrics {
  slug: string;
  pageviews: number;
  uniqueVisitors: number;
  avgTimeOnPage: number;
  bounceRate: number;
  impressions: number;
  clicks: number;
  ctr: number;
  avgPosition: number;
  topQuery: string;
  adRevenue: number;
  adRpm: number;
}

async function fetchGA4Metrics(auth: InstanceType<typeof google.auth.GoogleAuth>, slugs: string[]): Promise<Map<string, Partial<PageMetrics>>> {
  const propertyId = process.env.GA4_PROPERTY_ID;
  if (!propertyId) {
    console.log("⚠️  GA4_PROPERTY_ID not set — skipping Google Analytics data");
    return new Map();
  }

  console.log(`📊 Fetching Google Analytics data for ${propertyId}...`);

  const analyticsData = google.analyticsdata({ version: "v1beta", auth });
  const results = new Map<string, Partial<PageMetrics>>();

  try {
    const response = await analyticsData.properties.runReport({
      property: propertyId,
      requestBody: {
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "pagePath" }],
        metrics: [
          { name: "screenPageViews" },
          { name: "totalUsers" },
          { name: "averageSessionDuration" },
          { name: "bounceRate" },
        ],
      },
    });

    const rows = response.data.rows || [];
    for (const row of rows) {
      const pagePath = row.dimensionValues?.[0]?.value || "";
      // Match /tools/slug pattern
      const match = pagePath.match(/^\/tools\/([a-z0-9-]+)\/?$/);
      if (match && slugs.includes(match[1])) {
        const slug = match[1];
        results.set(slug, {
          pageviews: parseInt(row.metricValues?.[0]?.value || "0"),
          uniqueVisitors: parseInt(row.metricValues?.[1]?.value || "0"),
          avgTimeOnPage: parseFloat(row.metricValues?.[2]?.value || "0"),
          bounceRate: parseFloat(row.metricValues?.[3]?.value || "0") * 100,
        });
      }
    }

    console.log(`   ✅ Got data for ${results.size} tool pages`);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`   ❌ GA4 error: ${message}`);
  }

  return results;
}

async function fetchSearchConsoleMetrics(auth: InstanceType<typeof google.auth.GoogleAuth>, slugs: string[]): Promise<Map<string, Partial<PageMetrics>>> {
  const siteUrl = process.env.SEARCH_CONSOLE_SITE;
  if (!siteUrl) {
    console.log("⚠️  SEARCH_CONSOLE_SITE not set — skipping Search Console data");
    return new Map();
  }

  console.log(`🔍 Fetching Search Console data for ${siteUrl}...`);

  const searchConsole = google.searchconsole({ version: "v1", auth });
  const results = new Map<string, Partial<PageMetrics>>();

  try {
    // Get page-level metrics
    const response = await searchConsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate: getDateString(-30),
        endDate: getDateString(-1),
        dimensions: ["page"],
        rowLimit: 500,
      },
    });

    const rows = response.data.rows || [];
    for (const row of rows) {
      const pageUrl = row.keys?.[0] || "";
      const match = pageUrl.match(/\/tools\/([a-z0-9-]+)\/?$/);
      if (match && slugs.includes(match[1])) {
        results.set(match[1], {
          impressions: row.impressions || 0,
          clicks: row.clicks || 0,
          ctr: (row.ctr || 0) * 100,
          avgPosition: row.position || 0,
        });
      }
    }

    // Get top query per page
    for (const slug of slugs) {
      try {
        const queryResponse = await searchConsole.searchanalytics.query({
          siteUrl,
          requestBody: {
            startDate: getDateString(-30),
            endDate: getDateString(-1),
            dimensions: ["query"],
            dimensionFilterGroups: [{
              filters: [{
                dimension: "page",
                operator: "contains",
                expression: `/tools/${slug}`,
              }],
            }],
            rowLimit: 1,
          },
        });

        const topRow = queryResponse.data.rows?.[0];
        if (topRow) {
          const existing = results.get(slug) || {};
          existing.topQuery = topRow.keys?.[0] || "";
          results.set(slug, existing);
        }
      } catch {
        // Rate limiting or no data — skip
      }
    }

    console.log(`   ✅ Got data for ${results.size} tool pages`);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`   ❌ Search Console error: ${message}`);
  }

  return results;
}

async function fetchAdSenseMetrics(auth: InstanceType<typeof google.auth.GoogleAuth>, slugs: string[]): Promise<Map<string, Partial<PageMetrics>>> {
  const accountId = process.env.ADSENSE_ACCOUNT_ID;
  if (!accountId) {
    console.log("⚠️  ADSENSE_ACCOUNT_ID not set — skipping AdSense data");
    return new Map();
  }

  console.log(`💰 Fetching AdSense data for ${accountId}...`);

  const adsense = google.adsense({ version: "v2", auth });
  const results = new Map<string, Partial<PageMetrics>>();

  try {
    const response = await adsense.accounts.reports.generate({
      account: accountId,
      dateRange: "LAST_30_DAYS",
      dimensions: ["PAGE_URL"],
      metrics: ["ESTIMATED_EARNINGS", "PAGE_VIEWS_RPM"],
    });

    const rows = response.data.rows || [];
    for (const row of rows) {
      const cells = row.cells || [];
      const pageUrl = cells[0]?.value || "";
      const match = pageUrl.match(/\/tools\/([a-z0-9-]+)\/?$/);
      if (match && slugs.includes(match[1])) {
        results.set(match[1], {
          adRevenue: parseFloat(cells[1]?.value || "0"),
          adRpm: parseFloat(cells[2]?.value || "0"),
        });
      }
    }

    console.log(`   ✅ Got revenue data for ${results.size} pages`);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`   ❌ AdSense error: ${message}`);
  }

  return results;
}

function getDateString(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
}

async function main() {
  console.log("🔄 PULL METRICS");
  console.log("=".repeat(60));
  console.log(`Date: ${new Date().toISOString().split("T")[0]}\n`);

  loadEnv();

  const slugs = getToolSlugs();
  console.log(`Found ${slugs.length} tool pages\n`);

  // Check for credentials
  if (!fs.existsSync(CREDENTIALS_PATH) && !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    console.log("❌ No Google credentials found.\n");
    console.log("To set up automated metrics pulling:\n");
    console.log("1. Go to https://console.cloud.google.com");
    console.log("2. Create a project → Enable these APIs:");
    console.log("   - Google Analytics Data API");
    console.log("   - Google Search Console API");
    console.log("   - AdSense Management API (optional)");
    console.log("3. Create a Service Account → Download JSON key");
    console.log("4. Save key as: ops/google-credentials.json");
    console.log("5. Create ops/.env with:");
    console.log("   GA4_PROPERTY_ID=properties/XXXXXXXX");
    console.log("   SEARCH_CONSOLE_SITE=https://smallbiz-tools.vercel.app");
    console.log("   ADSENSE_ACCOUNT_ID=accounts/pub-XXXXXXXX");
    console.log("6. Grant the service account email access to GA4, GSC, and AdSense");
    console.log("\nAfter setup, this script runs automatically as part of the daily cycle.");
    process.exit(0);
  }

  const auth = await getAuth();

  // Fetch from all three sources in parallel
  const [gaData, gscData, adsenseData] = await Promise.all([
    fetchGA4Metrics(auth, slugs),
    fetchSearchConsoleMetrics(auth, slugs),
    fetchAdSenseMetrics(auth, slugs),
  ]);

  // Merge all data
  const pages: PageMetrics[] = slugs.map((slug) => {
    const ga = gaData.get(slug) || {};
    const gsc = gscData.get(slug) || {};
    const ads = adsenseData.get(slug) || {};

    return {
      slug,
      pageviews: ga.pageviews || 0,
      uniqueVisitors: ga.uniqueVisitors || 0,
      avgTimeOnPage: ga.avgTimeOnPage || 0,
      bounceRate: ga.bounceRate || 0,
      impressions: gsc.impressions || 0,
      clicks: gsc.clicks || 0,
      ctr: gsc.ctr || 0,
      avgPosition: gsc.avgPosition || 0,
      topQuery: gsc.topQuery || "",
      adRevenue: ads.adRevenue || 0,
      adRpm: ads.adRpm || 0,
    };
  });

  // Write metrics.json
  const metricsFile = {
    lastUpdated: new Date().toISOString().split("T")[0],
    source: "automated",
    dataPeriod: "last 30 days",
    pages,
  };

  fs.writeFileSync(METRICS_PATH, JSON.stringify(metricsFile, null, 2));
  console.log(`\n✅ Wrote metrics for ${pages.length} pages to ops/metrics.json`);

  // Quick summary
  const totalViews = pages.reduce((s, p) => s + p.pageviews, 0);
  const totalClicks = pages.reduce((s, p) => s + p.clicks, 0);
  const totalRevenue = pages.reduce((s, p) => s + p.adRevenue, 0);

  console.log(`\n📊 Quick summary:`);
  console.log(`   Total pageviews: ${totalViews.toLocaleString()}`);
  console.log(`   Total search clicks: ${totalClicks.toLocaleString()}`);
  console.log(`   Total ad revenue: $${totalRevenue.toFixed(2)}`);
  console.log(`\nRun npm run audit:performance to see improvement opportunities.`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
