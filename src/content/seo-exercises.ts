import type { SortExercise } from "@/lib/types";

export const SEO_MODULES: { title: string; lesson: string; exercise?: string }[] = [
  { title: "Search engine fundamentals", lesson: "seo-fundamentals" },
  { title: "Keyword research", lesson: "seo-keywords", exercise: "keywords" },
  { title: "Search intent", lesson: "seo-intent", exercise: "intent" },
  { title: "On-page SEO", lesson: "seo-onpage", exercise: "snippet" },
  { title: "Technical SEO", lesson: "seo-technical", exercise: "audit" },
  { title: "Crawling and indexing", lesson: "seo-crawling", exercise: "crawl" },
  { title: "Backlinks", lesson: "seo-backlinks" },
  { title: "Content strategy", lesson: "seo-content" },
  { title: "Internal linking", lesson: "seo-internal" },
  { title: "Local SEO", lesson: "seo-local" },
  { title: "Google Search Console", lesson: "seo-gsc", exercise: "search-console" },
  { title: "SEO audits", lesson: "seo-audits", exercise: "audit" },
  { title: "SEM and paid search", lesson: "sem-paid-search" },
  { title: "Google Ads keyword strategy", lesson: "sem-keyword-strategy" },
  { title: "GEO and AI search", lesson: "seo-geo", exercise: "ai-visibility" },
  { title: "AI search access and measurement", lesson: "seo-ai-access", exercise: "ai-visibility" },
];

export const SEO_EXERCISES = [
  { id: "audit", title: "SEO audit: Senyum Dental", text: "Inspect a sample clinic website, judge 14 findings and write a prioritised audit." },
  { id: "keywords", title: "Keyword prioritisation", text: "Pick the six keywords a small accounting software company should go after first." },
  { id: "intent", title: "Search intent sorting", text: "Match 12 Malaysian searches to intent." },
  { id: "snippet", title: "Snippet editor", text: "Rewrite a title and description with a live preview and checks." },
  { id: "crawl", title: "Crawl and index diagnosis", text: "Read robots.txt and page signals, then predict what Google will do." },
  { id: "search-console", title: "Search Console opportunities", text: "Turn a query report into the right next actions." },
  { id: "ai-visibility", title: "AI visibility audit: BukuPro", text: "Use crawler logs, prompt checks and GA4 data to find out why AI assistants skip or misquote a company." },
];
export const getSeoExercise = (id: string) => SEO_EXERCISES.find((e) => e.id === id);

export const INTENT_EXERCISE: SortExercise = {
  title: "Search intent sorting",
  prompt: "Decide what each person is mainly trying to do.",
  categories: ["Informational", "Commercial", "Transactional", "Navigational"],
  items: [
    ["how to register for e-invoice", 0, "They want instructions."],
    ["best cordless vacuum malaysia", 1, "“Best” signals comparison before buying."],
    ["maybank2u login", 3, "They want one specific site."],
    ["book aircon service pj tomorrow", 2, "They're ready to book."],
    ["hubspot vs activecampaign", 1, "They're comparing named options."],
    ["why is my cat sneezing", 0, "They want an explanation."],
    ["buy baju kurung online free shipping", 2, "“Buy” and the delivery detail show a purchase."],
    ["shopee seller centre", 3, "They want to reach a known page."],
    ["invisalign price kl", 1, "Price research comes before choosing a clinic. A good service page can satisfy it."],
    ["what is a good roas", 0, "They want to learn."],
    ["order birthday cake delivery klang valley", 2, "They want to order now."],
    ["top 10 coworking spaces kuala lumpur", 1, "A shortlist to compare."],
  ],
};

export interface KeywordOption {
  k: string;
  vol: number;
  diff: number;
  intent: string;
  value: 0 | 1 | 2 | 3;
  why: string;
}
/** value: business value from 0 (none) to 3 (ready to buy). `diff` is a 0–100 sample difficulty. */
export const KEYWORD_OPTIONS: KeywordOption[] = [
  { k: "what is accounting", vol: 12000, diff: 62, intent: "Informational", value: 0, why: "Students. High volume, no customers." },
  { k: "e-invoice software for small business", vol: 480, diff: 24, intent: "Commercial", value: 3, why: "Exactly your buyer, and realistic to rank for." },
  { k: "accounting software malaysia", vol: 3600, diff: 71, intent: "Commercial", value: 3, why: "Valuable, but too competitive for a new site. A later goal, and a good paid search term now." },
  { k: "e-invoice penalty malaysia", vol: 880, diff: 21, intent: "Informational", value: 2, why: "Worried business owners. A good path to your product." },
  { k: "accounting jobs", vol: 9800, diff: 55, intent: "Navigational", value: 0, why: "Job seekers." },
  { k: "how to issue e-invoice step by step", vol: 1300, diff: 27, intent: "Informational", value: 2, why: "Your product solves this exact task." },
  { k: "free invoice template excel", vol: 5400, diff: 48, intent: "Transactional", value: 1, why: "Some fit, but most want a free file." },
  { k: "accounting software for f&b business", vol: 210, diff: 14, intent: "Commercial", value: 3, why: "Small and specific, with strong intent and low competition." },
  { k: "sst calculator", vol: 6600, diff: 58, intent: "Transactional", value: 1, why: "Useful tool idea, but weak buying intent and hard to win." },
  { k: "switch from excel to accounting software", vol: 170, diff: 11, intent: "Commercial", value: 3, why: "They've already decided to change." },
  { k: "acca exam dates", vol: 4400, diff: 40, intent: "Informational", value: 0, why: "Accounting students, not business owners." },
  { k: "e-invoice rejected reasons", vol: 390, diff: 12, intent: "Informational", value: 2, why: "An urgent problem that your product prevents." },
  { k: "bookkeeping services kl", vol: 720, diff: 35, intent: "Transactional", value: 1, why: "They want a person, not software. Possible partnership topic." },
  { k: "quickbooks alternative malaysia", vol: 320, diff: 18, intent: "Commercial", value: 3, why: "Actively looking to switch." },
  { k: "accounting meaning in malay", vol: 2400, diff: 15, intent: "Informational", value: 0, why: "Easy to rank and worth nothing to the business." },
  { k: "best payroll and accounting software", vol: 590, diff: 52, intent: "Commercial", value: 2, why: "Good intent, but big review sites dominate." },
];
/** Realistic to win soon and worth something: value first, then difficulty, with volume as a tiebreaker. */
export const keywordScore = (o: KeywordOption) => (o.value === 0 ? 0 : o.value * 30 - Math.max(0, o.diff - 20) * 0.9 + Math.min(10, Math.log10(o.vol) * 3));

export const CRAWL_ROBOTS = `User-agent: *
Disallow: /checkout
Disallow: /search
Disallow: /*?sort=

Sitemap: https://www.kasaliving.example/sitemap.xml`;
export const CRAWL_EXERCISE: SortExercise = {
  title: "Crawl and index diagnosis",
  prompt: "Use the robots.txt above and the page signals to predict what Google is most likely to do.",
  categories: ["Can be indexed", "Not crawled (robots.txt)", "Crawled, kept out by noindex", "Consolidated into another URL", "Dropped (error)"],
  items: [
    ["/standing-desks: status 200, canonical to itself, linked in the menu", 0, "Nothing prevents it."],
    ["/standing-desks?sort=price: status 200, linked from the category page", 1, "It matches Disallow: /*?sort="],
    ["/thank-you: status 200, meta robots noindex", 2, "Google can crawl it, sees noindex and leaves it out."],
    ["/chairs?colour=black: status 200, canonical to /chairs", 3, "The canonical suggests that /chairs is the main version."],
    ["/old-desk-2019: status 404, still linked from a blog post", 4, "Not-found pages fall out of the index. Update the link or redirect it."],
    ["/checkout/payment: status 200, meta robots noindex", 1, "It's blocked, so Google never sees the noindex. That's the classic trap."],
    ["/desk-buying-guide: 301 redirect to /guides/standing-desks", 3, "A permanent redirect passes signals to the destination."],
    ["/guides/standing-desks: status 200, missing from the sitemap, linked from six pages", 0, "A sitemap helps discovery, but internal links are enough."],
  ],
};

export const GSC_ROWS = [
  { q: "aircon service pj", page: "/aircon-service-pj", clicks: 38, impressions: 4100, position: 2.8, type: "Service" },
  { q: "aircon chemical wash price", page: "/chemical-wash", clicks: 61, impressions: 5200, position: 11.4, type: "Service" },
  { q: "why is my aircon leaking", page: "/blog/aircon-leaking", clicks: 940, impressions: 13800, position: 2.1, type: "Guide" },
  { q: "aircon installation kl", page: "/installation and /blog/installation-guide", clicks: 22, impressions: 3900, position: 14.8, type: "Two URLs" },
  { q: "sejukair", page: "/", clicks: 410, impressions: 620, position: 1, type: "Brand" },
  { q: "aircon service near me", page: "/aircon-service", clicks: 74, impressions: 6900, position: 9.2, type: "Service" },
  { q: "how many hp aircon for room", page: "/blog/aircon-hp-guide", clicks: 24, impressions: 3300, position: 3.4, type: "Guide" },
];
export const GSC_EXERCISE: SortExercise = {
  title: "Search Console opportunities",
  prompt: "SejukAir is an aircon servicing company. Choose the best next action for each row in the report.",
  categories: ["Rewrite the title and description", "Improve the page and add internal links", "Merge or separate competing pages", "Add a link to a service page", "Leave it alone"],
  items: [
    ["aircon service pj: position 2.8, CTR 0.9%", 0, "It's visible, but the result isn't earning clicks."],
    ["aircon chemical wash price: position 11.4, 5,200 impressions", 1, "Just off page one with strong commercial intent."],
    ["why is my aircon leaking: position 2.1, 940 clicks", 3, "It performs well. Send those readers to the repair service."],
    ["aircon installation kl: two URLs share the query, position 14.8", 2, "The service page and the guide compete with each other."],
    ["sejukair: position 1, CTR 66%", 4, "A healthy brand query."],
    ["aircon service near me: position 9.2, 6,900 impressions", 1, "High demand and close to better positions."],
    ["how many hp aircon for room: position 3.4, CTR 0.7%", 0, "Good position, weak click-through. Put the answer or a size chart in the title."],
  ],
};

// ---------- Audit ----------
export interface AuditPage {
  url: string;
  status: number;
  title: string;
  description: string;
  h1: string;
  words: number;
  inlinks: number;
  depth: number | null;
  index: string;
  canonical: string;
  clicks: number;
  impressions: number;
  position: number | null;
}
const P = (url: string, status: number, title: string, description: string, h1: string, words: number, inlinks: number, depth: number | null, index: string, canonical: string, clicks: number, impressions: number, position: number | null): AuditPage => ({ url, status, title, description, h1, words, inlinks, depth, index, canonical, clicks, impressions, position });

export const AUDIT_SITE = {
  name: "Senyum Dental",
  background: "A two-branch dental clinic in Bangsar and Cheras. The owner relaunched the website eight weeks ago. Online bookings are down by about a third, and they want to know why. Invisalign and implants are the most profitable services.",
  robots: "User-agent: *\nDisallow: /wp-admin/\n\nSitemap: https://www.senyumdental.example/sitemap.xml",
  pages: [
    P("/", 200, "Home | Senyum Dental", "Welcome to Senyum Dental.", "Welcome to Senyum Dental", 310, 48, 0, "index", "self", 402, 5900, 6.2),
    P("/services", 200, "Services | Senyum Dental", "", "Our Services", 140, 47, 1, "index", "self", 31, 1900, 18.4),
    P("/services/invisalign", 200, "Services | Senyum Dental", "", "Invisalign", 260, 1, 2, "noindex", "self", 0, 0, null),
    P("/services/dental-implants", 200, "Services | Senyum Dental", "", "Dental Implants", 240, 1, 2, "noindex", "self", 0, 0, null),
    P("/services/scaling", 200, "Services | Senyum Dental", "", "Scaling & Polishing", 190, 1, 2, "noindex", "self", 0, 0, null),
    P("/services/braces", 200, "Services | Senyum Dental", "", "Braces", 210, 1, 2, "noindex", "self", 0, 0, null),
    P("/bangsar", 200, "Dentist in Bangsar | Senyum Dental", "Family dentist near Bangsar LRT. Open until 9 pm. Book online or on WhatsApp.", "Dentist in Bangsar", 520, 12, 1, "index", "self", 288, 4100, 4.1),
    P("/cheras", 200, "Dentist in Bangsar | Senyum Dental", "Family dentist near Bangsar LRT. Open until 9 pm. Book online or on WhatsApp.", "Dentist in Bangsar", 515, 12, 1, "index", "/bangsar", 6, 380, 41.7),
    P("/blog/braces-vs-invisalign", 200, "Braces vs Invisalign: Cost, Time and Comfort Compared", "Compare price, treatment time and comfort, with real examples from our clinic.", "Braces vs Invisalign", 1650, 3, 3, "index", "self", 611, 15200, 5.3),
    P("/blog/world-smile-day-2022", 200, "World Smile Day 2022", "", "World Smile Day", 90, 2, 3, "index", "self", 1, 60, 63),
    P("/book", 200, "Book an Appointment | Senyum Dental", "Choose a branch, dentist and time.", "Book an Appointment", 80, 48, 1, "index", "self", 95, 900, 3.2),
    P("/thank-you", 200, "Thank You", "", "Thank You", 20, 0, null, "noindex", "self", 0, 0, null),
    P("/invisalign-kl", 404, "–", "–", "–", 0, 4, 3, "–", "–", 0, 0, null),
  ] as AuditPage[],
  extra: [
    { label: "Old URL /invisalign-kl", value: "Had 640 clicks a month and 23 linking websites before the relaunch. It now returns 404 with no redirect." },
    { label: "Mobile Core Web Vitals (real visits)", value: "LCP 4.9 s, INP 160 ms, CLS 0.04. The homepage banner is a 3.8 MB image." },
    { label: "Structured data", value: "Dentist markup on both branch pages. FAQ markup on the blog post." },
    { label: "Google Business Profile", value: "Bangsar: 4.8 stars, 312 reviews. Cheras: 4.7 stars, 41 reviews, and its website link points to the homepage." },
  ],
};

export type Priority = "high" | "medium" | "low" | "none";
export const PRIORITIES: { id: Priority; label: string }[] = [
  { id: "high", label: "High: fix now" },
  { id: "medium", label: "Medium: plan it" },
  { id: "low", label: "Low: when convenient" },
  { id: "none", label: "Not a problem" },
];
export interface AuditFinding { id: string; text: string; answer: Priority; why: string; fix: string }
export const AUDIT_FINDINGS: AuditFinding[] = [
  { id: "noindex", text: "Four treatment pages are set to noindex", answer: "high", why: "Invisalign and implants can't appear in Google at all. It's probably left over from the staging site.", fix: "Remove noindex from the four treatment pages, then request indexing in Search Console." },
  { id: "404", text: "/invisalign-kl returns 404 after the relaunch", answer: "high", why: "It lost 640 clicks a month and the value of 23 linking websites, for the most profitable service.", fix: "301 redirect /invisalign-kl to /services/invisalign and update the four internal links." },
  { id: "cheras", text: "The Cheras page is a copy of Bangsar, with a canonical to /bangsar", answer: "high", why: "Google is told to ignore the page, and a whole branch is missing from local search.", fix: "Write unique Cheras content, and set the canonical to itself." },
  { id: "titles", text: "Treatment pages all share the title “Services | Senyum Dental”", answer: "medium", why: "Nobody can tell them apart in results. It matters once the pages can be indexed.", fix: "Write a unique title for each, such as “Invisalign in KL: Prices & Process | Senyum Dental”." },
  { id: "inlinks", text: "Each treatment page has only one internal link", answer: "medium", why: "The blog post with 611 clicks doesn't lead people to the Invisalign page.", fix: "Link to the treatments from the homepage, branch pages and the comparison article." },
  { id: "lcp", text: "Mobile LCP is 4.9 seconds, with a 3.8 MB banner image", answer: "medium", why: "It's well above 2.5 seconds and affects every visitor, but pages still work. Compressing one image is a quick win.", fix: "Compress and resize the banner, then check LCP again after four weeks." },
  { id: "thin", text: "Treatment pages have around 200 words and no prices", answer: "medium", why: "Patients compare price, process and dentist. Length isn't the goal, but answers are missing.", fix: "Add price ranges, steps, aftercare, dentist details and photos." },
  { id: "home", text: "The homepage title is “Home | Senyum Dental”", answer: "medium", why: "It wastes the strongest page. Naming the service and area is an easy improvement.", fix: "Use “Dental Clinic in Bangsar & Cheras | Senyum Dental”." },
  { id: "gbp", text: "The Cheras Business Profile links to the homepage", answer: "low", why: "It's a five-minute fix that helps once the Cheras page is unique.", fix: "Point it to /cheras with UTM tags." },
  { id: "smile", text: "The World Smile Day 2022 post gets one click a month", answer: "low", why: "It does no harm. Remove or update it when there's time.", fix: "Remove it, or replace it with something useful." },
  { id: "thankyou", text: "/thank-you is noindexed and has no internal links", answer: "none", why: "That's correct for a confirmation page.", fix: "" },
  { id: "robots", text: "robots.txt blocks /wp-admin/", answer: "none", why: "That's normal for WordPress. It doesn't affect public pages.", fix: "" },
  { id: "inp", text: "INP is 160 ms", answer: "none", why: "Under 200 ms is good.", fix: "" },
  { id: "faq", text: "The FAQ markup on the blog post shows no rich result", answer: "none", why: "Google stopped showing FAQ rich results in May 2026. The markup is harmless.", fix: "" },
];
const RANK: Record<Priority, number> = { none: 0, low: 1, medium: 2, high: 3 };
/** Full marks for the right priority, half for one step away. Calling a non-issue a problem (or the reverse) earns nothing. */
export function scoreAudit(picks: Record<string, Priority>, findings = AUDIT_FINDINGS): number {
  const pts = findings.reduce((t, f) => {
    const p = picks[f.id];
    if (!p) return t;
    if (p === f.answer) return t + 1;
    if (p === "none" || f.answer === "none") return t;
    return t + (Math.abs(RANK[p] - RANK[f.answer]) === 1 ? 0.5 : 0);
  }, 0);
  return pts / findings.length;
}
