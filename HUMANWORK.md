# What You (Kaden) Need To Do

Everything below is what only a human can do. The AI handles code, content, and optimization automatically. Your job is setup, approvals, and promotion.

---

## HONEST EXPECTATIONS FIRST

The site has 35 tools, 252 pages, and an automated improvement system. That's a strong foundation. But here's the truth:

- **Month 1-3**: Near-zero revenue. Google takes time to index and rank a new site.
- **Month 3-6**: First real traffic. Maybe $50-200/month if things go well.
- **Month 6-12**: $200-1,000/month is realistic with consistent SEO growth.
- **Year 2+**: $1,000-5,000/month is achievable. $200K/year needs 1M+ monthly pageviews — that takes time and likely more content verticals beyond just tools.

The competition is real. invoice-generator.com gets 2.1M visits/month. We're starting at zero. The good news: we have 35 tools across many niches, not just one — so we have 35 shots at ranking.

**AdSense RPM for business/finance tools: $8-30 per 1,000 views** (US traffic). This is a high-paying niche.

---

## ALREADY DONE (by Claude)

- [x] ~~Deploy to Vercel~~ — **LIVE at https://smallbiz-tools.vercel.app**
- [x] ~~robots.txt~~ — AI crawlers (GPTBot, PerplexityBot, ClaudeBot, etc.) explicitly allowed
- [x] ~~llms.txt~~ — AI-readable site summary for LLM recommendation engines
- [x] ~~HowTo schema~~ — Added to 8 highest-value tools for Google AI Overviews
- [x] ~~Daily improvement cron~~ — Installed, runs every morning at 9am
- [x] ~~GitHub auto-deploy~~ — Connected, pushes auto-deploy to Vercel

---

## PHASE 1: FINISH SETUP (Do This Week)

### 1. Buy a custom domain (~$10/year, 5 min)
Go to [namecheap.com](https://www.namecheap.com/domains/domain-name-search/) and search for domains. Good options to try:
- mybiztools.com
- biztoolkit.com  
- smallbizhelper.com
- freetoolsforbiz.com
- toolsforbiz.com

Pick one that's available. Buy it. ~$10/year.

Then in Vercel: Settings → Domains → Add your custom domain. Vercel shows you exactly what DNS records to set at Namecheap.

**After you have the domain, tell Claude:** "Update all URLs from smallbiz-tools.vercel.app to mydomain.com" — Claude will update sitemap, metadata, JSON-LD, etc.

### 2. Set up Google Analytics (free, 5 min)
1. Go to [analytics.google.com](https://analytics.google.com)
2. Create account → Create GA4 property for your domain
3. Copy the Measurement ID (starts with `G-`)
4. **Give Claude the ID** — Claude will add it to Vercel env vars via CLI

### 3. Submit to Google Search Console (free, 5 min)
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add your domain as a property
3. Verify ownership (Vercel DNS method is easiest)
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`

---

## PHASE 2: START EARNING (Weeks 2-6)

### 4. Apply for Google AdSense (free, 15 min)
**Wait until your site has been live for at least 1-2 weeks.**

1. Go to [adsense.google.com](https://www.google.com/adsense)
2. Sign up with your Google account
3. Add your site URL
4. Google reviews your site (takes 1 day to 2 weeks)
5. **If rejected**: Common reasons — site too new (wait longer), not enough content (the cron keeps adding). Reapply after 2 weeks.
6. **CRITICAL: Never ask friends/family to click ads.** Google detects coordinated clicks from the same social circle/geography and will permanently ban your account. You get one AdSense account ever — no appeals.
7. **If approved, give Claude the publisher ID** (starts with `ca-pub-`) — Claude will add it to Vercel env vars
8. In AdSense dashboard → Turn on **Auto Ads** (lets Google AI optimize placement)

### 5. Sign up for Beehiiv (free, 10 min)
1. Go to [beehiiv.com](https://beehiiv.com) → Create a free account
2. Create a publication (e.g. "SmallBiz Weekly")
3. Get your publication's API key or embed form URL
4. **Give it to Claude** — Claude will connect the EmailCapture component on the site

**Why Beehiiv:** It has a built-in ad network that pays you per email open (like AdSense but for email). Once you hit ~1,000 subscribers, they auto-match you with sponsors. Also supports multiple publications if you launch more projects.

### 6. Set up automated metrics pulling (free, 15 min)
This makes the daily cron data-driven (it fixes highest-revenue pages first):
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project
3. Enable APIs: "Google Analytics Data API" and "Google Search Console API"
4. Create a Service Account → Download the JSON key
5. Save as `ops/google-credentials.json` on your Mac
6. Create `ops/.env`:
   ```
   GA4_PROPERTY_ID=properties/XXXXXXXX
   SEARCH_CONSOLE_SITE=https://yourdomain.com
   ```
7. In Google Analytics: Admin → Property Access → Add the service account email as Viewer
8. In Search Console: Settings → Users → Add the service account email

---

## PHASE 3: GROW TRAFFIC (Ongoing)

This is the most important phase. Without traffic, nothing else matters.

### 7. Get your first backlinks (critical, 2-4 hours over first month)
A new domain has zero authority. Google won't rank you without backlinks. These are FREE ways to get them:

**Week 1 — Directory listings (30 min):**
- Submit to [Product Hunt](https://www.producthunt.com) as a free tool collection
- Submit to [AlternativeTo](https://alternativeto.net) 
- Submit to [ToolFinder](https://toolfinder.co) or similar tool directories
- List on [Free Stuff](https://www.freestuff.com) or free tool aggregators
- Create a [Google Business Profile](https://business.google.com) if applicable

**Week 2 — Community sharing (1 hour):**
- Post on [r/smallbusiness](https://reddit.com/r/smallbusiness) — "I made a free invoice generator for small businesses"
- Post on [r/Entrepreneur](https://reddit.com/r/Entrepreneur)
- Post on [r/freelance](https://reddit.com/r/freelance) — share the freelance rate calculator
- Post on [Indie Hackers](https://www.indiehackers.com) — share your build story
- Post on relevant Facebook groups

**Week 3-4 — Content marketing (1 hour):**
- Answer questions on Quora about invoicing, profit margins, business names — link to your tools
- Find Reddit threads asking "best free invoice generator" — answer with your link
- Comment helpfully on small business blog posts

**Ongoing — Linkable assets:**
- The 108 industry profit margin pages are PERFECT for backlinks
- When someone writes "average profit margin for restaurants," your page should come up
- Reach out to small business bloggers: "Hey, I have detailed profit margin data for 108 industries — feel free to reference it"

### 8. Apply for affiliate programs (once you have ~1,000 monthly visitors)
Apply to these and **give Claude the affiliate links** — Claude will replace the placeholders in the tools:

| Program | Relevant tools | Typical commission |
|---------|---------------|-------------------|
| [Namecheap Affiliates](https://www.namecheap.com/affiliates/) | Domain checker, business name generator | Up to 50% first order |
| [GoDaddy Affiliates](https://www.godaddy.com/affiliate-programs) | Domain checker | $5-10 per sale |
| [QuickBooks](https://quickbooks.intuit.com/partners/affiliates/) | ROI calculator, expense report, invoice | 10% recurring |
| [Gusto](https://gusto.com/partners) | Paycheck calculator, offer letter | $100+ per referral |
| [LegalZoom](https://www.legalzoom.com/affiliates) | NDA, contract, privacy policy, terms | $20-50 per sale |
| [Mailchimp](https://mailchimp.com/affiliates/) | Email subject line tester | $30 per paid signup |
| [FreshBooks](https://www.freshbooks.com/affiliate-program) | Invoice generator, expense report | $10 per trial, $200 per sale |

### 9. Email list monetization (once you have 1,000+ subscribers)
- Send a weekly "small business tip" email via Beehiiv
- Include affiliate links in emails
- Enable Beehiiv's ad network for automatic sponsor matching
- Eventually $50-200 per email to 5K+ subscribers

---

## PHASE 4: SCALE (Month 6+)

### 10. Add more tools based on data
The automated audit will show which keywords have the most search volume. Tell Claude to build tools targeting those keywords. High-value targets:
- Payroll calculator (100K+ searches/month)
- Mortgage calculator (massive volume, but very competitive)
- Business card maker
- Resume builder
- Timesheet calculator
- Inventory tracker

### 11. Consider additional revenue streams
- **Display ads beyond AdSense**: Once you hit 50K+ sessions/month, apply to [Mediavine](https://www.mediavine.com) ($15-30 RPM, much higher than AdSense)
- **Sponsored tool listings**: Companies pay to be the "recommended" option in your tools
- **Premium tools**: Gate advanced features behind a $5-10/month subscription
- **White-label licensing**: Let other sites embed your tools for a fee

### 12. Consider a YouTube channel
- Record 2-min tutorials: "How to create a free invoice in 60 seconds"
- Each video links to your tool
- YouTube SEO + website SEO = double the traffic sources

---

## REVENUE STACK (once fully set up)

| Channel | Source | Passive? | Expected |
|---------|--------|----------|----------|
| Google AdSense | Website visitors see/click ads | Yes | $5-15 RPM |
| Beehiiv Ad Network | Email subscribers see sponsor ads | Yes | $10-50 CPM |
| Affiliate links (web) | Visitors click product recommendations | Yes | $3-200 per conversion |
| Affiliate links (email) | Subscribers click product recommendations | Yes | $3-200 per conversion |

Four revenue streams from the same audience, all passive after setup.

---

## WHAT THE AUTOMATION DOES (you don't touch this)

Every morning at 9am, your Mac automatically:
1. Pulls traffic and revenue data from Google
2. Audits every page for SEO, quality, and performance issues
3. Finds the fix that will make the most money
4. Makes the fix
5. Verifies the build passes
6. Commits and pushes (auto-deploys to Vercel)

You can check what it's doing anytime:
- `git log --oneline -10` — see what it changed
- `cat ops/cycle-log.md` — see the full history
- `npm run audit:all` — run audits yourself

---

## WHAT CLAUDE CAN DO FOR YOU (just ask)

When you get IDs, keys, or links from the steps above, just paste them here and say what they're for. Claude will:
- **Add env vars to Vercel** via CLI (GA ID, AdSense ID, ad slot IDs)
- **Connect Beehiiv** to the email capture component
- **Swap affiliate links** throughout the site
- **Update domain URLs** across all files
- **Add new tools** targeting keywords you want
- **Redeploy** to Vercel after any change
- **Build anything else** you need

---

## WEEKLY TIME COMMITMENT

| Phase | Your time/week | What you're doing |
|-------|---------------|-------------------|
| Phase 1 (setup) | 1-2 hours total, one time | Domain, Analytics, Search Console |
| Phase 2 (earning) | 1 hour total, one time | AdSense, Beehiiv, metrics setup |
| Phase 3 (growth) | 2-3 hours/week for first month | Posting on Reddit, directories, Quora |
| Phase 4 (scale) | 1 hour/week | Check revenue, tell Claude what to build next |
| Steady state | 30 min/week | Check the numbers, cash the checks |

---

## IF THINGS AREN'T WORKING

- **No traffic after 2 months**: Focus harder on backlinks and Reddit/community posts. SEO takes time but needs backlinks to kickstart.
- **AdSense rejected**: Make sure About, Contact, Privacy Policy, and Terms pages exist and look professional. Reapply after 2 weeks.
- **Low RPM (under $5)**: The tools may not have enough content for Google to match high-paying ads. Tell Claude to add more text content to thin pages.
- **High bounce rate**: Tools might not be useful enough. Tell Claude to improve the specific tools that are bouncing.
- **Revenue plateaus**: Time to add more tools or expand into new content verticals (startup cost guides, industry comparisons, etc.)

---

## THE BOTTOM LINE

This is a real business with real potential, but it's not instant money. The automation gives you a massive edge — most people building these sites do everything manually. You have a system that improves itself every single day.

Your job is the stuff AI can't do: buy the domain, approve the accounts, post on Reddit, and check the revenue. Everything else runs on autopilot.

The first dollar is the hardest. After that, it compounds.
