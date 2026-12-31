import type { AuditFinding } from "@/content/seo-exercises";

/** Sample data for the AI search visibility audit. Everything here is invented for practice. */
export const AI_AUDIT_BACKGROUND = "BukuPro sells accounting and e-invoicing software to Malaysian firms with 5 to 30 staff. Salespeople keep hearing “ChatGPT quoted me a different price” and “Perplexity suggested your competitors”. The founder wants to know why, and has one developer for three days and one marketer.";

export const AI_AUDIT_ROBOTS = `User-agent: OAI-SearchBot
Disallow: /

User-agent: GPTBot
Disallow: /

User-agent: *
Disallow: /app/

Sitemap: https://www.bukupro.example/sitemap.xml`;

export const BOT_LOG: { bot: string; job: string; requests: number; ok: number; blocked: number; note: string }[] = [
  { bot: "Googlebot", job: "Google Search, including its AI features", requests: 4210, ok: 4210, blocked: 0, note: "All public pages" },
  { bot: "OAI-SearchBot", job: "ChatGPT search", requests: 61, ok: 61, blocked: 0, note: "Only ever fetched robots.txt" },
  { bot: "GPTBot", job: "Training OpenAI's models", requests: 58, ok: 58, blocked: 0, note: "Only ever fetched robots.txt" },
  { bot: "ChatGPT-User", job: "Opens a page when a person asks", requests: 96, ok: 96, blocked: 0, note: "Mostly the homepage" },
  { bot: "PerplexityBot", job: "Perplexity search", requests: 340, ok: 0, blocked: 340, note: "Stopped by the firewall" },
];

export type Seen = "Cited" | "Mentioned" | "Absent";
export const PROMPT_CHECKS: { prompt: string; branded: boolean; chatgpt: Seen; perplexity: Seen; gemini: Seen; overview: Seen; sources: string; accuracy: string }[] = [
  { prompt: "What is BukuPro?", branded: true, chatgpt: "Mentioned", perplexity: "Mentioned", gemini: "Cited", overview: "Cited", sources: "Software directory, bukupro.example", accuracy: "ChatGPT says it's for large enterprises" },
  { prompt: "How much does BukuPro cost?", branded: true, chatgpt: "Mentioned", perplexity: "Mentioned", gemini: "Cited", overview: "Absent", sources: "Software directory, /pricing-2024", accuracy: "All three quote the old RM89. It's now RM59" },
  { prompt: "Best e-invoice software for small business in Malaysia", branded: false, chatgpt: "Absent", perplexity: "Absent", gemini: "Mentioned", overview: "Absent", sources: "Two comparison articles, software directory", accuracy: "Three competitors named" },
  { prompt: "QuickBooks alternatives in Malaysia", branded: false, chatgpt: "Absent", perplexity: "Absent", gemini: "Absent", overview: "Absent", sources: "Competitor's comparison page, forum thread", accuracy: "Two competitors named" },
  { prompt: "How do I fix a rejected e-invoice?", branded: false, chatgpt: "Absent", perplexity: "Absent", gemini: "Cited", overview: "Cited", sources: "bukupro.example guide, government site", accuracy: "Correct" },
  { prompt: "Accounting software for a small restaurant", branded: false, chatgpt: "Absent", perplexity: "Absent", gemini: "Absent", overview: "Absent", sources: "Comparison article, YouTube review", accuracy: "Four competitors named" },
];
export const PROMPT_ENGINES = [["chatgpt", "ChatGPT"], ["perplexity", "Perplexity"], ["gemini", "Gemini"], ["overview", "AI Overviews"]] as const;

/** Share of prompt and assistant pairs where the brand appears at all, whether or not it's linked. */
export function presence(branded: boolean): { seen: number; total: number } {
  const cells = PROMPT_CHECKS.filter((p) => p.branded === branded).flatMap((p) => PROMPT_ENGINES.map(([k]) => p[k]));
  return { seen: cells.filter((c) => c !== "Absent").length, total: cells.length };
}

export const AI_TRAFFIC: { channel: string; source: string; sessions: number; trials: number }[] = [
  { channel: "Organic Search", source: "google / organic", sessions: 6200, trials: 124 },
  { channel: "Direct", source: "(direct)", sessions: 2100, trials: 38 },
  { channel: "AI Assistant", source: "Gemini and ChatGPT", sessions: 118, trials: 9 },
  { channel: "Referral", source: "perplexity.ai", sessions: 14, trials: 1 },
  { channel: "Referral", source: "All other sites", sessions: 430, trials: 6 },
];

export const AI_SITE_FACTS = [
  { label: "Pricing page", value: "The price table is loaded by a script after the page opens. The first HTML response contains the heading and no prices." },
  { label: "/pricing-2024", value: "Still live and indexed. It shows the old price, RM89 a month." },
  { label: "Software directory listing", value: "Created in 2023. It shows RM89 a month and hasn't been updated since." },
  { label: "Who it's for", value: "Product page: “for firms with 5 to 30 staff”. About page: “enterprise finance platform”. Organization markup uses the old name, “BukuPro Enterprise”." },
  { label: "E-invoicing guides", value: "Three guides answer nearly the same question. Each gets some impressions, and none has the full answer." },
  { label: "YouTube", value: "Eleven tutorials with uncorrected automatic captions and no chapters." },
  { label: "llms.txt", value: "Not present." },
];

export const AI_AUDIT_FINDINGS: AuditFinding[] = [
  { id: "searchbot", text: "robots.txt blocks OAI-SearchBot from the whole site", answer: "high", why: "OpenAI says blocked sites won't appear in ChatGPT search answers, apart from plain navigational links. It's a two-line change.", fix: "Allow OAI-SearchBot in robots.txt, then check the logs for page requests over the next few days." },
  { id: "firewall", text: "The firewall refuses every PerplexityBot request", answer: "high", why: "robots.txt allows it, so nobody noticed. All 340 requests got a 403. Only the logs show this.", fix: "Allow PerplexityBot in the firewall by user agent and by Perplexity's published IP ranges, because the name alone can be faked." },
  { id: "price", text: "Three assistants quote the old price, RM89", answer: "high", why: "Buyers are being told a price that's 51% too high. Both sources are ones you can correct.", fix: "Redirect /pricing-2024 to /pricing and update the directory listing. Then ask the same question again each month." },
  { id: "script", text: "The current prices only load through a script", answer: "medium", why: "Google can run scripts, so this doesn't hide them everywhere. Many other AI crawlers have been found not to, and they'd see a page with no prices.", fix: "Ask the developer to include the price table in the HTML that the server sends." },
  { id: "position", text: "The About page and markup describe an enterprise product", answer: "medium", why: "Your own pages disagree, and one assistant already repeats the wrong version.", fix: "Use one description, one name and one audience on the About page, product page, markup and directory profiles." },
  { id: "guides", text: "Three guides answer nearly the same e-invoicing question", answer: "medium", why: "They compete with each other, and no single page is the best one to cite.", fix: "Merge them into the strongest URL and 301 redirect the other two." },
  { id: "compare", text: "There's no page comparing BukuPro with the alternatives", answer: "medium", why: "Buyers ask this, and a competitor's comparison page is being cited instead.", fix: "Publish one honest comparison with prices, limits and who each product suits." },
  { id: "thirdparty", text: "Competitors are cited from comparison articles that leave BukuPro out", answer: "medium", why: "These sources shape the non-branded answers. Getting included takes time, and it isn't fully in your control.", fix: "Offer the writers a trial account and accurate facts. Ask real customers for reviews, and never pay for fake mentions." },
  { id: "video", text: "The YouTube tutorials have no chapters and uncorrected captions", answer: "low", why: "It's useful for viewers and makes the content easier to understand. It won't fix the wrong price or the blocked crawlers.", fix: "Correct the captions and add chapters, starting with the three most-watched videos." },
  { id: "ga4", text: "Perplexity visits appear under Referral, not AI Assistant", answer: "low", why: "Only 14 sessions are affected. It's a reporting gap, not a visibility problem.", fix: "Create a custom channel group in GA4 that includes perplexity.ai." },
  { id: "gptbot", text: "robots.txt blocks GPTBot", answer: "none", why: "GPTBot collects training data and is separate from ChatGPT search. Blocking it is a business choice, not a fault.", fix: "" },
  { id: "llms", text: "The site has no llms.txt file", answer: "none", why: "Google says Search doesn't use it, and it wouldn't fix anything found here.", fix: "" },
  { id: "variations", text: "The site doesn't have a separate page for each of 60 question variations", answer: "none", why: "Making pages for every variation mainly to influence AI answers breaks Google's scaled content abuse policy. One thorough page is better.", fix: "" },
  { id: "screenshot", text: "A colleague's screenshot shows a competitor recommended first", answer: "none", why: "Answers change between people and between attempts. One screenshot isn't a trend, so use the monthly question set.", fix: "" },
];
