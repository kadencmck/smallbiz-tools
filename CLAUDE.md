# SmallBiz Tools — Project Playbook

This is an ad-supported portfolio of free business tools at smallbiz-tools.vercel.app.
Revenue comes from Google AdSense, affiliate links, and email list monetization.

## The Money Machine: How This Makes Money

1. **SEO → Traffic**: Each tool page targets a specific search query (e.g., "free invoice generator"). More pages + better SEO = more organic traffic.
2. **Traffic → Ad Revenue**: Google AdSense displays ads on every page. More pageviews = more ad revenue. Target RPM: $5-15/1000 views.
3. **Traffic → Affiliate Revenue**: Tools like domain checker, business structure comparison, and paycheck calculator link to paid products (Namecheap, LegalZoom, Gusto). Clicks that convert = commissions.
4. **Traffic → Email List**: Email capture converts visitors into subscribers. The list is monetized via newsletter sponsorships and affiliate promotions.

## The Improvement Cycle

Every Claude session on this project should follow this cycle:

### 1. MEASURE (What's happening?)
- Run `npm run audit:all` to get current quality scores
- Check Google Analytics (once connected) for traffic data
- Check Google Search Console (once connected) for indexing and ranking data
- Look at which pages are performing and which aren't

### 2. DIAGNOSE (What's wrong?)
- Audit reports show SEO issues, thin content, missing structured data
- Low-traffic pages need better content, more internal links, or better keywords
- High-bounce pages need better UX or more useful functionality
- Pages not indexed need technical SEO fixes

### 3. PRIORITIZE (What has the highest ROI?)
Priority order for improvements:
1. **Fix broken things** — build errors, broken tools, missing pages
2. **Deepen existing tools** — add FAQ sections, how-to guides, more features to thin tools
3. **SEO improvements** — better titles, meta descriptions, internal linking, content depth
4. **New tools** — target high-volume keywords not yet covered
5. **Conversion optimization** — better ad placement, affiliate link positioning, email capture

### 4. IMPROVE (Make changes)
- Follow the technical guidelines below
- Run `npm run build` after every change to verify
- Keep changes focused — one improvement area per session

### 5. LOG (Track what changed)
- Update `ops/cycle-log.md` with what was measured, what was changed, and why
- This creates the learning loop — future sessions can see what worked

## Audit Scripts

Run these to assess current state:

```bash
npm run audit:seo         # Check all pages for SEO issues
npm run audit:tools       # Check all tool pages for quality/depth
npm run audit:performance # Check real traffic/revenue data and find highest-ROI fixes
npm run audit:all         # Run all three
```

### Performance-Driven Improvement

The performance audit (`ops/audit-performance.ts`) reads `ops/metrics.json` and answers:
- Which pages get traffic but high bounce? → Fix the tool UX
- Which pages rank on Google page 2? → Add content to push to page 1
- Which pages get impressions but low clicks? → Rewrite title & description
- Which pages earn the most ad revenue? → Protect and expand them
- Which pages get zero traffic? → Wrong keyword or not indexed

**How metrics.json gets updated:**
1. Manual: Export from Google Analytics + Search Console, paste into ops/metrics.json
2. The daily automation reads this file and prioritizes fixes based on real revenue impact

**Priority order changes once we have real data:**
- Pre-data: Fix code quality → SEO basics → more content
- With data: Fix highest-revenue pages first → push page-2 rankings to page 1 → fix high-bounce pages → improve low-CTR titles

## Technical Guidelines

### Stack
- Next.js 16.5.1 with App Router, TypeScript, Tailwind CSS 4
- Build: `npm run build` (Turbopack)
- 248 static pages: 35 tools, 108 industry profit margin pages, 81 startup cost pages, 10 blog posts, index pages

### Critical Rules
- **No `Math.random()` or `new Date()` in initial state** — causes prerender errors. Use `useEffect` for dates.
- **No `export const runtime = "edge"`** — incompatible with `nextConfig.cacheComponents`
- **No event handlers in server components** — use CSS/Tailwind for hover states
- **"use client"** for interactive tool components; server components for layouts and content
- **Counter-based IDs** for dynamic items (not random)

### Page Structure (every tool)
Each tool lives in `src/app/tools/[slug]/` with:
- `layout.tsx` — Server component with Metadata export, JsonLd (WebApplication schema), RelatedTools
- `page.tsx` — Client component ("use client") with the tool UI

### SEO Checklist (every page)
- [ ] Title: 50-60 chars, includes primary keyword, starts with "Free"
- [ ] Meta description: 140-160 chars, includes keyword, has CTA
- [ ] H1 tag present and unique
- [ ] JSON-LD WebApplication schema
- [ ] RelatedTools component (3 related tools)
- [ ] 500+ words of content (tool UI + explanatory text + FAQ)
- [ ] Internal links to related tools within content
- [ ] AdPlaceholder components for monetization
- [ ] AffiliateLink components where relevant

### Content Depth Targets
- **Minimum viable**: Working tool + title + description + 3 related tools
- **Good**: Above + FAQ section (5+ questions) + how-to guide + tips section
- **Great**: Above + comparison tables + downloadable output + multiple modes/options

### Adding a New Tool
1. Create `src/app/tools/[slug]/page.tsx` (client component with tool)
2. Create `src/app/tools/[slug]/layout.tsx` (metadata + JSON-LD + RelatedTools)
3. Add to `src/app/tools/page.tsx` tools array
4. Add to `src/app/page.tsx` tools array
5. Add to `src/app/sitemap.ts` tools array
6. Add to `src/components/RelatedTools.tsx` (toolInfo + relatedMap)
7. Run `npm run build` to verify

### CSS Variables
- `var(--border)`, `var(--muted)`, `var(--accent)`, `var(--accent-hover)`, `var(--surface)`, `var(--foreground)`

## Monetization Status

| Channel | Status | Next Step |
|---------|--------|-----------|
| Google AdSense | Not applied | Deploy to Vercel, then apply |
| Affiliate (Namecheap) | Placeholder links | Apply after traffic |
| Affiliate (GoDaddy) | Placeholder links | Apply after traffic |
| Affiliate (QuickBooks) | Not started | Apply after traffic |
| Affiliate (Gusto) | Not started | Apply after traffic |
| Affiliate (LegalZoom) | Not started | Apply after traffic |
| Email list | Capture component exists | Connect to ConvertKit/Beehiiv |
| Google Analytics | Component exists | Add NEXT_PUBLIC_GA_MEASUREMENT_ID |
| Search Console | Not started | Submit sitemap after deploy |

## Automation

Three layers run without human intervention:

1. **GitHub Actions** (`.github/workflows/audit.yml`) — Runs SEO + tool audits on every push and weekly. Fails if any page drops below 60 SEO score.
2. **Claude Code Cron** — When Claude is open, runs improvement cycle weekdays at 9:23am. Picks highest-ROI fix, makes it, commits.
3. **macOS launchd** — For permanent automation: `ops/com.smallbiz-tools.improve.plist` runs Claude daily at 9am to audit and improve.

To install permanent automation:
```bash
cp ops/com.smallbiz-tools.improve.plist ~/Library/LaunchAgents/
launchctl load ~/Library/LaunchAgents/com.smallbiz-tools.improve.plist
```

## How Ads Work

Google AdSense automatically matches ads to page content. We help it:

- **AdPlaceholder** component accepts a `category` prop (finance, legal, hr, marketing, business) for targeting hints
- Each tool page should have 2-3 ad placements: banner (top), rectangle (after results), leaderboard (bottom)
- More content on the page = better ad matching = higher CPC
- Finance pages earn highest CPC ($10-50 for loan/insurance ads)
- Legal pages earn second highest ($5-25 for legal service ads)
- Once approved, enable AdSense "Auto Ads" for Google's AI to optimize placement automatically

**Env vars for ads:**
- `NEXT_PUBLIC_ADSENSE_CLIENT` — Your AdSense publisher ID (ca-pub-XXXXX)
- `NEXT_PUBLIC_AD_SLOT_BANNER` — Banner ad unit slot ID
- `NEXT_PUBLIC_AD_SLOT_RECTANGLE` — Rectangle ad unit slot ID  
- `NEXT_PUBLIC_AD_SLOT_LEADERBOARD` — Leaderboard ad unit slot ID

## Deployment Checklist

1. Push to GitHub (done: kadencmck/smallbiz-tools)
2. Connect to Vercel
3. Set env vars: NEXT_PUBLIC_GA_MEASUREMENT_ID
4. Verify build succeeds on Vercel
5. Submit sitemap to Google Search Console
6. Apply for AdSense (need ~30 days of content first)
7. Install launchd automation (ops/com.smallbiz-tools.improve.plist)
