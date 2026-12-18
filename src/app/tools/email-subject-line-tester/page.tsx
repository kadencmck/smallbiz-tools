"use client";

import { useState, useCallback } from "react";
import AdPlaceholder from "@/components/AdPlaceholder";
import AffiliateLink from "@/components/AffiliateLink";

const POWER_WORDS = [
  "free","new","proven","secret","you","instantly","guaranteed","discover",
  "amazing","exclusive","limited","urgent","revolutionary","breakthrough",
  "announcing","introducing","powerful","remarkable","sensational","incredible",
  "important","alert","bonus","save","easy","quick","fast","simple","ultimate",
  "essential","unlock","boost","transform","master","insider","hack","revealed",
];

const SPAM_WORDS = [
  "buy now","act now","click here","limited time","order now","don't delete",
  "congratulations","winner","cash","100% free","no cost","earn money",
  "make money","$$","money back","credit card","no obligation","risk free",
  "double your","as seen on","apply now","offer","deal","discount","clearance",
  "lowest price","bargain","cheap","compare","billion","million","prize",
  "luxury","viagra","weight loss","miracle","no questions asked",
];

const URGENCY_WORDS = [
  "now","today","hurry","rush","limited","last chance","expires","deadline",
  "don't miss","ending soon","final","only","before","running out","closing",
  "tonight","tomorrow","hours left","minutes left","act fast","time sensitive",
];

interface SubjectAnalysis {
  subject: string;
  totalScore: number;
  charCount: number;
  charScore: number;
  charTip: string;
  wordCount: number;
  wordScore: number;
  wordTip: string;
  powerWords: string[];
  powerScore: number;
  powerTip: string;
  hasPersonalization: boolean;
  personalizationScore: number;
  personalizationTip: string;
  urgencyWords: string[];
  urgencyScore: number;
  urgencyTip: string;
  spamWords: string[];
  spamScore: number;
  spamTip: string;
  hasEmoji: boolean;
  emojiScore: number;
  emojiTip: string;
  isQuestion: boolean;
  questionScore: number;
  questionTip: string;
}

function analyzeSubject(subject: string): SubjectAnalysis {
  const trimmed = subject.trim();
  const lower = trimmed.toLowerCase();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const charCount = trimmed.length;
  const wordCount = words.length;

  // Character count score (optimal 30-50)
  let charScore: number;
  let charTip: string;
  if (charCount >= 30 && charCount <= 50) {
    charScore = 100;
    charTip = "Perfect length! 30-50 characters is the sweet spot for most email clients.";
  } else if (charCount >= 20 && charCount < 30) {
    charScore = 70;
    charTip = "A bit short. Consider adding 10-20 more characters for better engagement.";
  } else if (charCount > 50 && charCount <= 70) {
    charScore = 65;
    charTip = "Slightly long. Some mobile clients may truncate after 50 characters.";
  } else if (charCount < 20) {
    charScore = 40;
    charTip = "Too short. Subjects under 20 characters may lack enough context.";
  } else {
    charScore = 35;
    charTip = "Too long. Most mobile email clients will cut off subjects over 70 characters.";
  }

  // Word count score (optimal 5-9)
  let wordScore: number;
  let wordTip: string;
  if (wordCount >= 5 && wordCount <= 9) {
    wordScore = 100;
    wordTip = "Great word count. 5-9 words tends to perform best.";
  } else if (wordCount >= 3 && wordCount < 5) {
    wordScore = 65;
    wordTip = "Consider adding a few more words to provide more context.";
  } else if (wordCount > 9 && wordCount <= 12) {
    wordScore = 60;
    wordTip = "A bit wordy. Try trimming to 9 words or fewer for punchier impact.";
  } else if (wordCount < 3) {
    wordScore = 30;
    wordTip = "Too few words. The subject needs more context to drive opens.";
  } else {
    wordScore = 30;
    wordTip = "Far too many words. Drastically shorten your subject line.";
  }

  // Power words
  const foundPower = POWER_WORDS.filter((w) => lower.includes(w));
  let powerScore: number;
  let powerTip: string;
  if (foundPower.length >= 2) {
    powerScore = 100;
    powerTip = `Great use of power words: ${foundPower.join(", ")}.`;
  } else if (foundPower.length === 1) {
    powerScore = 70;
    powerTip = `Found "${foundPower[0]}." Consider adding another power word.`;
  } else {
    powerScore = 30;
    powerTip = "No power words found. Try adding words like \"free,\" \"new,\" \"proven,\" or \"discover.\"";
  }

  // Personalization
  const personalizationRegex = /\{[^}]+\}|\[first.?name\]|\[name\]|{{[^}]+}}/i;
  const hasPersonalization = personalizationRegex.test(trimmed);
  const personalizationScore = hasPersonalization ? 100 : 40;
  const personalizationTip = hasPersonalization
    ? "Personalization tokens detected. Personalized subjects can boost open rates by 26%."
    : "No personalization tokens found. Consider adding {FirstName} or similar merge tags.";

  // Urgency words
  const foundUrgency = URGENCY_WORDS.filter((w) => lower.includes(w));
  let urgencyScore: number;
  let urgencyTip: string;
  if (foundUrgency.length >= 1 && foundUrgency.length <= 2) {
    urgencyScore = 90;
    urgencyTip = `Good use of urgency: ${foundUrgency.join(", ")}. Creates a reason to open now.`;
  } else if (foundUrgency.length > 2) {
    urgencyScore = 50;
    urgencyTip = "Too many urgency words can feel spammy. Use 1-2 at most.";
  } else {
    urgencyScore = 50;
    urgencyTip = "No urgency words. Adding gentle urgency like \"today\" or \"limited\" can improve open rates.";
  }

  // Spam words
  const foundSpam = SPAM_WORDS.filter((w) => lower.includes(w));
  let spamScore: number;
  let spamTip: string;
  if (foundSpam.length === 0) {
    spamScore = 100;
    spamTip = "No spam trigger words detected. Your email should pass spam filters.";
  } else if (foundSpam.length <= 2) {
    spamScore = 40;
    spamTip = `Warning: found spam triggers: ${foundSpam.join(", ")}. These may hurt deliverability.`;
  } else {
    spamScore = 10;
    spamTip = `Multiple spam triggers found: ${foundSpam.join(", ")}. High risk of being flagged as spam.`;
  }

  // Emoji
  const emojiRegex = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
  const hasEmoji = emojiRegex.test(trimmed);
  const emojiScore = hasEmoji ? 80 : 60;
  const emojiTip = hasEmoji
    ? "Emoji detected. Emojis can boost open rates but use sparingly (1-2 max)."
    : "No emoji used. A single relevant emoji can increase open rates by 56% in some industries.";

  // Question
  const isQuestion = trimmed.endsWith("?");
  const questionScore = isQuestion ? 85 : 60;
  const questionTip = isQuestion
    ? "Questions engage curiosity and can boost open rates by 10-20%."
    : "Consider phrasing as a question to spark curiosity and drive opens.";

  // Total score (weighted)
  const totalScore = Math.round(
    charScore * 0.2 +
    wordScore * 0.1 +
    powerScore * 0.15 +
    personalizationScore * 0.1 +
    urgencyScore * 0.1 +
    spamScore * 0.2 +
    emojiScore * 0.05 +
    questionScore * 0.1
  );

  return {
    subject: trimmed,
    totalScore,
    charCount,
    charScore,
    charTip,
    wordCount,
    wordScore,
    wordTip,
    powerWords: foundPower,
    powerScore,
    powerTip,
    hasPersonalization,
    personalizationScore,
    personalizationTip,
    urgencyWords: foundUrgency,
    urgencyScore,
    urgencyTip,
    spamWords: foundSpam,
    spamScore,
    spamTip,
    hasEmoji,
    emojiScore,
    emojiTip,
    isQuestion,
    questionScore,
    questionTip,
  };
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
}

function getScoreBarColor(score: number) {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-red-500";
}

function getOverallLabel(score: number) {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Average";
  return "Needs Work";
}

function ScoreRow({ label, score, tip }: { label: string; score: number; tip: string }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className={`text-sm font-bold ${getScoreColor(score)}`}>{score}/100</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
        <div
          className={`h-2 rounded-full transition-all ${getScoreBarColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-[var(--muted)]">{tip}</p>
    </div>
  );
}

type TabMode = "analyzer" | "preview";

export default function EmailSubjectLineTester() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<SubjectAnalysis[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copiedResults, setCopiedResults] = useState(false);
  const [activeTab, setActiveTab] = useState<TabMode>("analyzer");
  const [previewSubject, setPreviewSubject] = useState("");

  function handleAnalyze() {
    const trimmed = input.trim();
    if (!trimmed) return;
    const analysis = analyzeSubject(trimmed);
    setResults((prev) => [analysis, ...prev]);
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAnalyze();
    }
  }

  function handleClear() {
    setResults([]);
  }

  const handleCopyResults = useCallback(() => {
    if (results.length === 0) return;
    const text = results.map((r) =>
      `"${r.subject}" — Score: ${r.totalScore}/100 (${getOverallLabel(r.totalScore)})\n  Length: ${r.charCount} chars, ${r.wordCount} words | Power Words: ${r.powerScore}/100 | Spam Risk: ${r.spamScore}/100`
    ).join("\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopiedResults(true);
      setTimeout(() => setCopiedResults(false), 2000);
    });
  }, [results]);

  function handlePrint() {
    window.print();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Email Subject Line Tester</h1>
        <p className="text-[var(--muted)]">
          Analyze and score your email subject lines for maximum open rates.
          Test multiple subject lines to compare and find the best performer.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveTab("analyzer")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "analyzer" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Score Analyzer
        </button>
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "preview" ? "bg-[var(--accent)] text-white" : "border border-[var(--border)] hover:bg-[var(--surface)]"}`}
        >
          Inbox Preview
        </button>
      </div>

      {activeTab === "preview" && (
        <div className="mb-8">
          <div className="border border-[var(--border)] rounded-lg p-4 mb-4">
            <label className="text-sm font-medium mb-2 block">Enter a subject line to preview</label>
            <input
              type="text"
              value={previewSubject}
              onChange={(e) => setPreviewSubject(e.target.value)}
              placeholder="e.g. Your exclusive offer expires tonight!"
              className="w-full border border-[var(--border)] rounded px-3 py-2 text-sm"
              maxLength={200}
            />
          </div>
          {previewSubject.trim() && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Desktop Email Client (up to 60 characters visible)</h3>
                <div className="border border-[var(--border)] rounded-lg p-4 bg-white">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0">YB</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <span className="font-semibold text-sm">Your Business</span>
                        <span className="text-xs text-[var(--muted)]">10:30 AM</span>
                      </div>
                      <p className="text-sm font-medium truncate">{previewSubject.trim().length > 60 ? previewSubject.trim().slice(0, 60) + "..." : previewSubject.trim()}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-2">{previewSubject.trim().length}/60 characters visible on desktop</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium mb-2">Mobile Email Client (up to 35 characters visible)</h3>
                <div className="border border-[var(--border)] rounded-lg p-4 bg-white max-w-sm">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0">YB</div>
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold text-sm block">Your Business</span>
                      <p className="text-sm font-medium truncate">{previewSubject.trim().length > 35 ? previewSubject.trim().slice(0, 35) + "..." : previewSubject.trim()}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-2">{Math.min(previewSubject.trim().length, 35)}/35 characters visible on mobile</p>
                </div>
              </div>
              <table className="w-full border-collapse border border-[var(--border)] text-sm">
                <thead>
                  <tr className="bg-[var(--surface)]">
                    <th className="border border-[var(--border)] px-4 py-2 text-left">Platform</th>
                    <th className="border border-[var(--border)] px-4 py-2 text-left">Characters Shown</th>
                    <th className="border border-[var(--border)] px-4 py-2 text-left">Truncated?</th>
                    <th className="border border-[var(--border)] px-4 py-2 text-left">Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { platform: "Desktop (Gmail/Outlook)", limit: 60 },
                    { platform: "Mobile (iPhone Mail)", limit: 35 },
                    { platform: "Mobile (Gmail App)", limit: 40 },
                    { platform: "Apple Watch", limit: 18 },
                  ].map(({ platform, limit }) => {
                    const truncated = previewSubject.trim().length > limit;
                    return (
                      <tr key={platform}>
                        <td className="border border-[var(--border)] px-4 py-2">{platform}</td>
                        <td className="border border-[var(--border)] px-4 py-2">{Math.min(previewSubject.trim().length, limit)}/{limit}</td>
                        <td className={`border border-[var(--border)] px-4 py-2 ${truncated ? "text-orange-600" : "text-green-600"}`}>
                          {truncated ? "Yes" : "No"}
                        </td>
                        <td className={`border border-[var(--border)] px-4 py-2 ${truncated ? "text-orange-600" : "text-green-600"}`}>
                          {truncated ? "Key info may be cut off" : "Fully visible"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "analyzer" && <>
      {/* Input */}
      <div className="border border-[var(--border)] rounded-lg p-4 mb-8">
        <label className="text-sm font-medium mb-2 block">
          Enter your subject line
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Don't miss our exclusive summer sale - 50% off today only"
            className="flex-1 border border-[var(--border)] rounded px-3 py-2 text-sm"
            maxLength={200}
          />
          <button
            onClick={handleAnalyze}
            disabled={!input.trim()}
            className="bg-[var(--accent)] text-white px-6 py-2 rounded font-medium hover:bg-[var(--accent-hover)] transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Analyze
          </button>
        </div>
        <p className="text-xs text-[var(--muted)] mt-2">
          Press Enter to analyze. Test multiple subjects to compare scores side by side.
        </p>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Results ({results.length} tested)
            </h2>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                Print
              </button>
              <button
                onClick={handleCopyResults}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {copiedResults ? "Copied!" : "Copy Results"}
              </button>
              <button
                onClick={handleClear}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {results.map((r, i) => (
              <div
                key={`${r.subject}-${i}`}
                className="border border-[var(--border)] rounded-lg p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm break-words">
                      &ldquo;{r.subject}&rdquo;
                    </p>
                    <p className="text-xs text-[var(--muted)] mt-1">
                      {r.charCount} characters, {r.wordCount} words
                    </p>
                  </div>
                  <div className="text-center flex-shrink-0">
                    <div className={`text-3xl font-bold ${getScoreColor(r.totalScore)}`}>
                      {r.totalScore}
                    </div>
                    <div className={`text-xs font-medium ${getScoreColor(r.totalScore)}`}>
                      {getOverallLabel(r.totalScore)}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6">
                  <ScoreRow label="Character Count" score={r.charScore} tip={r.charTip} />
                  <ScoreRow label="Word Count" score={r.wordScore} tip={r.wordTip} />
                  <ScoreRow label="Power Words" score={r.powerScore} tip={r.powerTip} />
                  <ScoreRow label="Personalization" score={r.personalizationScore} tip={r.personalizationTip} />
                  <ScoreRow label="Urgency" score={r.urgencyScore} tip={r.urgencyTip} />
                  <ScoreRow label="Spam Risk" score={r.spamScore} tip={r.spamTip} />
                  <ScoreRow label="Emoji Usage" score={r.emojiScore} tip={r.emojiTip} />
                  <ScoreRow label="Question Format" score={r.questionScore} tip={r.questionTip} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      </>}

      {/* SEO Content */}
      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4">
          How to Write Email Subject Lines That Get Opened
        </h2>
        <p className="text-[var(--muted)] mb-4">
          Your email subject line is the single most important factor in
          determining whether your email gets opened or ignored. Research shows
          that 47% of email recipients decide whether to open an email based
          solely on the subject line. A great subject line can dramatically
          increase your open rates, while a poor one can send your carefully
          crafted message straight to the trash or, worse, the spam folder.
          Understanding what makes a subject line effective is essential for
          any email marketing strategy.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Optimal Subject Line Length
        </h3>
        <p className="text-[var(--muted)] mb-4">
          The ideal email subject line is between 30 and 50 characters long.
          This range ensures your full subject is visible on both desktop and
          mobile email clients. With over 60% of emails now opened on mobile
          devices, keeping your subject line concise is more important than
          ever. Subject lines longer than 50 characters risk being truncated,
          which can reduce their impact and cause confusion. Aim for 5 to 9
          words to deliver your message clearly without wasting space.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Power Words and Personalization
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Power words like &ldquo;free,&rdquo; &ldquo;exclusive,&rdquo;
          &ldquo;proven,&rdquo; and &ldquo;discover&rdquo; trigger emotional
          responses that compel readers to click. Meanwhile, personalized
          subject lines that include the recipient&rsquo;s name or other
          relevant details can boost open rates by up to 26%. Using merge tags
          like {"{FirstName}"} in your email marketing platform automatically
          inserts each recipient&rsquo;s name, making your emails feel more
          relevant and less like mass communications.
        </p>
        <h3 className="text-lg font-semibold mb-2">
          Avoiding Spam Filters
        </h3>
        <p className="text-[var(--muted)] mb-4">
          Certain words and phrases can trigger spam filters, causing your
          emails to land in junk folders rather than inboxes. Common spam
          triggers include &ldquo;buy now,&rdquo; &ldquo;act now,&rdquo;
          &ldquo;100% free,&rdquo; and excessive use of capital letters or
          exclamation marks. While urgency can be effective, overusing it
          can backfire. Balance persuasion with authenticity, and always
          test your subject lines before sending to your full list to ensure
          maximum deliverability and engagement.
        </p>
      </section>

      {/* Tips Section */}
      <section className="max-w-4xl mx-auto px-4 py-8 no-print">
        <h2 className="text-xl font-bold mb-4">Tips & Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "A/B Test Your Subject Lines", text: "Test two or three variations on a small segment of your list before sending to everyone. Even small wording changes can produce 10-20% differences in open rates." },
            { title: "Front-Load the Most Important Words", text: "Mobile clients truncate after 30-40 characters. Put your key message or value proposition at the beginning so it is always visible." },
            { title: "Avoid ALL CAPS and Excessive Punctuation", text: "Writing in all capitals or using multiple exclamation marks triggers spam filters and feels aggressive to readers. Use sentence case for best results." },
            { title: "Create Curiosity Without Clickbait", text: "Phrasing your subject as a question or teasing a benefit works well, but always deliver on the promise inside the email. Misleading subjects destroy trust." },
            { title: "Segment and Personalize", text: "Personalized subject lines with the recipient's name or company can boost open rates by 26%. Use merge tags from your email platform for easy personalization." },
            { title: "Test at Different Times", text: "Send time affects open rates as much as subject line quality. Test sending on different days and times to find when your audience is most engaged." },
          ].map((tip, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg p-4">
              <h3 className="font-semibold mb-1">{tip.title}</h3>
              <p className="text-sm text-[var(--muted)]">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>

      <AffiliateLink
        href="https://mailchimp.com"
        label="Recommended: Mailchimp Email Marketing"
        description="Put your optimized subject lines to work. Mailchimp makes it easy to send email campaigns, A/B test subject lines, and track open rates with a generous free tier for small businesses."
        sponsored
      />

      <AdPlaceholder size="banner" className="no-print" />

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 no-print">
        <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {[
            {
              q: "What is a good email subject line score?",
              a: "A score of 70 or above is considered good, while 85+ is excellent. The score is based on multiple factors including character length, power words, personalization, urgency, and spam risk. Focus on improving the lowest-scoring categories first to see the biggest gains in your overall score and open rates."
            },
            {
              q: "How long should an email subject line be?",
              a: "The ideal email subject line is between 30 and 50 characters, or roughly 5 to 9 words. This length ensures your subject line displays fully on both desktop and mobile email clients. With over 60% of emails opened on mobile devices, keeping subject lines concise is critical to avoid truncation and lost engagement."
            },
            {
              q: "What are power words in email subject lines?",
              a: "Power words are emotionally compelling words that trigger curiosity, urgency, or excitement in readers. Examples include \"free,\" \"exclusive,\" \"proven,\" \"discover,\" and \"secret.\" Using one or two power words in your subject line can significantly increase open rates by making your email stand out in a crowded inbox."
            },
            {
              q: "How do I avoid spam filters with my subject line?",
              a: "Avoid common spam trigger phrases like \"buy now,\" \"act now,\" \"100% free,\" and \"click here.\" Also steer clear of excessive capitalization and multiple exclamation marks. Our tester checks your subject line against a database of known spam triggers and flags any that could hurt your deliverability or land your email in junk folders."
            },
            {
              q: "Does personalization really improve email open rates?",
              a: "Yes, personalized email subject lines can boost open rates by up to 26% according to multiple industry studies. Using merge tags like {FirstName} to include the recipient's name makes the email feel more relevant and personal. Even simple personalization signals to the reader that the email was crafted specifically for them rather than mass-sent."
            },
            {
              q: "Should I use emojis in email subject lines?",
              a: "Emojis can increase open rates by up to 56% in certain industries, but they should be used sparingly. One or two relevant emojis can help your email stand out in the inbox, but overuse can appear unprofessional or trigger spam filters. Test with and without emojis to see what resonates best with your specific audience."
            },
          ].map((faq, i) => (
            <div key={i} className="border border-[var(--border)] rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-sm hover:bg-[var(--surface)] transition-colors"
              >
                {faq.q}
                <span className="ml-2 flex-shrink-0 text-[var(--muted)]">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-[var(--muted)] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <AdPlaceholder size="rectangle" />
    </div>
  );
}
