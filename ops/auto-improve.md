# Automated Improvement — How It Actually Works

## The Full Automation Stack

There are 3 layers of automation. Together, they mean you do nothing but pay the bills.

---

### Layer 1: GitHub Actions (runs automatically, no human needed)

**What:** Every push to `main` and every Monday, GitHub Actions runs:
- SEO audit on all pages
- Tool quality audit on all tools
- Build verification
- Fails loudly if anything breaks

**Where:** `.github/workflows/audit.yml`
**Cost:** Free (GitHub gives 2,000 mins/month on free tier)
**What you do:** Nothing. It emails you if something breaks.

---

### Layer 2: Claude Code Cron (runs while Claude is open)

**What:** While you have Claude Code running, it automatically:
- Runs the full audit cycle every weekday at 9:23am
- Picks the highest-ROI fix
- Makes the change
- Verifies the build
- Commits the fix
- Logs what it did

**How to start:** Just open Claude Code in this project directory. The durable cron fires automatically.
**Cost:** Claude Code subscription + API credits
**What you do:** Leave Claude Code open. Check in occasionally.

---

### Layer 3: Manual Claude Sessions (for big improvements)

**What:** When you want to make larger changes (new tools, new content sections, design improvements), open Claude Code and tell it what to do. It reads CLAUDE.md and knows the whole playbook.

**How to start:** `claude` in the project directory, then say what you want.
**Cost:** Same Claude subscription
**What you do:** Tell Claude what to build, review the result.

---

## How to Set Up Permanent Automation

For truly hands-off operation, set up Claude Code with a system-level cron:

### Option A: macOS launchd (recommended)

Create `~/Library/LaunchAgents/com.smallbiz-tools.improve.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.smallbiz-tools.improve</string>
    <key>ProgramArguments</key>
    <array>
        <string>/usr/local/bin/claude</string>
        <string>-p</string>
        <string>Run the automated improvement cycle. Read CLAUDE.md, run npm run audit:all, fix the top issue, verify build, commit, and log to ops/cycle-log.md.</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/Users/kadenmckenzie/Claude Projects/aibusiness/smallbiz-tools</string>
    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>9</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>
    <key>StandardOutPath</key>
    <string>/tmp/smallbiz-improve.log</string>
    <key>StandardErrorPath</key>
    <string>/tmp/smallbiz-improve.err</string>
</dict>
</plist>
```

Load it:
```bash
launchctl load ~/Library/LaunchAgents/com.smallbiz-tools.improve.plist
```

This runs Claude Code every morning at 9am, fully autonomous. It reads the playbook, runs audits, makes fixes, and commits. You review the git log whenever you feel like it.

### Option B: crontab

```bash
crontab -e
# Add:
0 9 * * 1-5 cd "/Users/kadenmckenzie/Claude Projects/aibusiness/smallbiz-tools" && /usr/local/bin/claude -p "Run the automated improvement cycle. Read CLAUDE.md, run npm run audit:all, fix the top issue, verify build, commit, and log to ops/cycle-log.md." >> /tmp/smallbiz-improve.log 2>&1
```

---

## How Ads Get Optimized Automatically

Google AdSense handles ad matching automatically. Here's what matters:

1. **Content quality** → Google reads your page text to match relevant ads
   - Invoice pages → bookkeeping/accounting ads ($5-15 CPC)
   - Business loan pages → financial product ads ($10-50 CPC)  
   - Legal document pages → legal service ads ($5-25 CPC)
   - More content = better matching = higher paying ads

2. **Ad placement** → Our audit checks every page has AdPlaceholder components
   - Above the fold (banner) — highest visibility
   - After tool output (rectangle) — user just got value, receptive to ads
   - Bottom of page (leaderboard) — catches scrollers

3. **Auto Ads** → Once AdSense is approved, enable "Auto Ads" in the dashboard
   - Google's AI automatically tests different ad placements
   - It learns which positions earn the most on YOUR site
   - It adds/removes ads to maximize revenue without ruining UX
   - This is Google's own AI optimizing your revenue — zero effort from you

4. **The improvement cycle makes ads better over time:**
   - More content per page → better ad matching → higher CPC
   - FAQ sections → more keywords → more relevant ads
   - More tools → more pages → more ad impressions
   - Better SEO → more traffic → more ad revenue

---

## Revenue Growth Flywheel

```
More content → Better SEO → More traffic → More ad revenue
     ↑                                           |
     |                                           ↓
Improvement cycle ← Audit data ← Analytics ← More data
```

The automated cycle IS the flywheel. Every improvement makes the next one smarter.
