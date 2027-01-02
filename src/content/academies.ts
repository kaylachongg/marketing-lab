import type { Academy } from "@/lib/types";

export const ACADEMIES: Academy[] = [
  {
    slug: "foundations", title: "Marketing Foundations & Strategy", short: "Strategy", icon: "Compass",
    summary: "Research, positioning and planning that starts from a business goal.",
    background: "Your Bachelor of Commerce covers the theory. These lessons focus on using it to make decisions.",
    topics: [
      { title: "Customer research", text: "Interviews, triggers and evidence you can gather in two weeks." },
      { title: "Positioning", text: "Alternatives, value and a statement that rules things out." },
      { title: "Planning", text: "Working back from revenue to a one-page plan." },
    ],
    competencies: ["Run customer interviews that change a decision", "Write positioning that a competitor couldn't copy", "Turn a revenue target into a funnel with costs"],
    skills: ["strategy"],
    paths: [{ id: "strategy-core", title: "Strategy in practice", outcome: "A one-page marketing plan for a real or sample business.", lessons: ["strat-research", "strat-positioning", "strat-planning"] }],
  },
  {
    slug: "brand", title: "Brand Management & Communications", short: "Brand", icon: "Sparkles",
    summary: "Build a brand people recognise, and explain its value in commercial terms.",
    topics: [
      { title: "Brand platform", text: "Promise, proof, personality and voice." },
      { title: "Distinctive assets", text: "What people recognise you by." },
      { title: "Brand measurement", text: "Branded search, awareness and the balance with activation." },
    ],
    competencies: ["Write brand guidance that others can apply", "Choose brand metrics that are practical to track", "Make the case for brand investment"],
    skills: ["brand"],
    paths: [{ id: "brand-core", title: "Brand essentials", outcome: "A brand platform and a measurement approach.", lessons: ["brand-platform", "brand-measure"] }],
  },
  {
    slug: "performance-advertising", title: "Digital Marketing & Performance Advertising", short: "Paid Ads", icon: "Megaphone",
    summary: "Plan, build and optimise Google Ads and Meta Ads campaigns.",
    background: "Your CRM knowledge gives you an edge in lead quality, audience lists and conversion data.",
    topics: [
      { title: "Google Ads Search", text: "The auction, structure, keywords, ads, bidding and optimisation." },
      { title: "Meta Ads", text: "Objectives, audiences, creative, the learning phase and measurement." },
      { title: "Paid search strategy", text: "Forecasting and dividing a small budget." },
    ],
    competencies: ["Structure a search campaign around intent", "Write complete responsive search ads", "Set a target CPA from business economics", "Plan distinct creative angles", "Diagnose performance from the metric chain", "Explain why platform reports disagree"],
    skills: ["google-ads", "meta-ads"],
    paths: [
      { id: "google-ads", title: "Google Ads Search", outcome: "Build, launch and improve a simulated search campaign.", lessons: ["gads-auction", "gads-structure", "gads-keywords", "gads-rsa", "gads-quality", "gads-bidding", "gads-tracking", "gads-optimise"] },
      { id: "meta-ads", title: "Meta Ads", outcome: "Plan a RM3,000 campaign and defend each choice.", lessons: ["meta-delivery", "meta-objectives", "meta-audiences", "meta-creative", "meta-budget-learning", "meta-measurement"] },
    ],
  },
  {
    slug: "seo-sem", title: "SEO, SEM & Organic Growth", short: "SEO", icon: "Search",
    summary: "Earn and buy visibility in search, from keyword research to AI answers.",
    background: "The language in your CRM notes and support tickets is excellent keyword research material.",
    topics: [
      { title: "Search foundations", text: "How search works, keywords and intent." },
      { title: "On-page and content", text: "Titles, structure, topics and internal links." },
      { title: "Technical SEO", text: "Crawling, indexing, site health and audits." },
      { title: "Authority and local", text: "Backlinks, digital PR and map results." },
      { title: "SEM and AI search", text: "Paid and organic together, keyword strategy and GEO." },
    ],
    competencies: ["Prioritise keywords by business value", "Match page type to intent", "Diagnose crawl and index problems", "Run a prioritised SEO audit", "Find opportunities in Search Console", "Assess GEO claims against evidence", "Audit a brand's visibility in AI answers"],
    skills: ["keyword-research", "onpage-seo", "technical-seo", "content-strategy", "google-ads"],
    paths: [
      { id: "seo-foundations", title: "SEO foundations", outcome: "A keyword map and optimised pages.", lessons: ["seo-fundamentals", "seo-keywords", "seo-intent", "seo-onpage", "seo-internal"] },
      { id: "technical-seo", title: "Technical SEO & audits", outcome: "A prioritised audit of a sample website.", lessons: ["seo-technical", "seo-crawling", "seo-gsc", "seo-audits"] },
      { id: "organic-growth", title: "Organic growth", outcome: "A content, authority and local plan.", lessons: ["seo-content", "seo-backlinks", "seo-local"] },
      { id: "sem-ai-search", title: "SEM & AI search", outcome: "A combined paid, organic and AI search approach.", lessons: ["sem-paid-search", "sem-keyword-strategy", "seo-geo", "seo-ai-access"] },
    ],
  },
  {
    slug: "content", title: "Content Marketing & Creative", short: "Content", icon: "PenLine",
    summary: "Plan and write content that reaches strangers as well as subscribers.",
    background: "You write for people who opted in. These lessons cover writing for people who don't know you yet.",
    topics: [
      { title: "Content briefs", text: "Reader, angle, distribution and next step." },
      { title: "Persuasive copy", text: "Awareness levels, proof and editing." },
      { title: "SEO content", text: "Topic clusters and content audits." },
    ],
    competencies: ["Write a brief that prevents rework", "Adapt copy to a reader's awareness", "Audit and improve an existing library"],
    skills: ["content-strategy", "copywriting"],
    paths: [{ id: "content-core", title: "Content that earns attention", outcome: "A content brief and a cold-audience ad.", lessons: ["content-brief", "content-copy", "seo-content", "meta-creative"] }],
  },
  {
    slug: "crm-lifecycle", title: "CRM, Lifecycle & Retention Marketing", short: "CRM", icon: "Repeat",
    summary: "Your existing depth, taken further into analysis and strategy.",
    background: "You have 5+ years here, so the basics are skipped. These lessons are about proving value and connecting CRM to growth.",
    topics: [
      { title: "Lifecycle as growth", text: "Your programmes in the language of growth teams." },
      { title: "Retention analysis", text: "Cohorts, lifetime value and payback." },
      { title: "Incrementality", text: "Holdouts that show what CRM really adds." },
    ],
    competencies: ["Connect lifecycle work to revenue levers", "Read and explain a cohort table", "Design a holdout and present its result"],
    skills: ["lifecycle", "email", "segmentation", "automation"],
    paths: [{ id: "crm-advanced", title: "From lifecycle execution to strategy", outcome: "An incrementality plan for a CRM programme.", lessons: ["crm-lifecycle-map", "crm-retention-math", "crm-incrementality"] }],
  },
  {
    slug: "analytics", title: "Marketing Analytics, Data & Measurement", short: "Analytics", icon: "BarChart3",
    summary: "Collect trustworthy data, analyse it and turn it into decisions.",
    background: "You already report on campaigns. This adds web analytics, tagging, attribution and SQL.",
    topics: [
      { title: "GA4 and Tag Manager", text: "Events, scopes, tagging and testing." },
      { title: "Performance metrics", text: "How CTR, CPC, CPM, CPA and ROAS connect." },
      { title: "Attribution", text: "Models, limits and experiments." },
      { title: "Reporting tools", text: "Dashboards, Excel and SQL." },
      { title: "Experimentation", text: "Funnels and A/B tests." },
    ],
    competencies: ["Write a measurement plan", "Set up and test event tracking", "Calculate and connect the core metrics", "Compare attribution models critically", "Query campaign data with SQL", "Plan and read an A/B test"],
    skills: ["ga4-gtm", "attribution", "reporting", "cro"],
    paths: [
      { id: "tracking", title: "Tracking & GA4", outcome: "A measurement plan and a UTM standard.", lessons: ["an-ga4", "an-gtm", "an-events", "an-utm"] },
      { id: "analysis", title: "Metrics & attribution", outcome: "Explain why performance changed and who gets credit.", lessons: ["an-metrics", "an-cvr", "an-attribution", "an-ab"] },
      { id: "reporting", title: "Reporting & data skills", outcome: "A one-page report built from raw data.", lessons: ["an-reporting", "an-data-studio", "an-excel-sql"] },
    ],
  },
  {
    slug: "growth", title: "E-commerce, Product & Growth Marketing", short: "Growth", icon: "Rocket",
    summary: "Find the constraint on growth, then fix it with experiments.",
    background: "Lifecycle covers activation and retention, so you already have half of a growth marketer's toolkit.",
    topics: [
      { title: "Growth models", text: "Loops, funnels and constraints." },
      { title: "Conversion optimisation", text: "Research, prioritising and testing." },
      { title: "E-commerce economics", text: "Contribution, order value and marketplaces." },
    ],
    competencies: ["Map a growth model and its constraint", "Run a CRO process", "Calculate contribution per order"],
    skills: ["growth", "cro", "ecommerce"],
    paths: [{ id: "growth-core", title: "Growth and CRO", outcome: "A growth model and a prioritised test backlog.", lessons: ["growth-model", "growth-cro", "an-cvr", "an-ab", "growth-ecom"] }],
  },
  {
    slug: "ai", title: "AI Marketing & Emerging Technology", short: "AI", icon: "Bot",
    summary: "Use AI where it helps, and catch it where it doesn't.",
    topics: [
      { title: "AI workflows", text: "Choosing tasks by risk and checkability." },
      { title: "Briefing AI", text: "Evidence, constraints and iteration." },
      { title: "Platform AI", text: "Smart Bidding, AI Max and Advantage+." },
      { title: "Governance", text: "Review, privacy and accountability." },
    ],
    competencies: ["Choose suitable tasks for AI", "Write a structured AI brief", "Set guardrails on platform automation", "Review AI output for risk"],
    skills: ["ai-marketing"],
    paths: [{ id: "ai-core", title: "AI-powered marketer", outcome: "A reusable brief and a review checklist.", lessons: ["ai-workflow", "ai-prompting", "ai-in-platforms", "ai-governance", "seo-geo", "seo-ai-access"] }],
  },
  {
    slug: "martech", title: "Marketing Technology & Operations", short: "MarTech", icon: "Workflow",
    summary: "Turn platform experience into architecture and operations skills.",
    background: "Salesforce, ActiveCampaign, HubSpot, Mailchimp, Higher Logic and iMIS give you a head start.",
    topics: [
      { title: "Stack design", text: "Layers, sources of truth and tool evaluation." },
      { title: "Data quality", text: "Complete, valid, unique and fresh." },
      { title: "First-party data", text: "Consent, audiences and server-side signals." },
    ],
    competencies: ["Map a stack and its data flows", "Evaluate a tool on full cost", "Plan the use of first-party data in advertising"],
    skills: ["martech-ops", "automation"],
    paths: [{ id: "martech-core", title: "MarTech architecture", outcome: "A stack map with owners and sources of truth.", lessons: ["mt-stack", "mt-data", "an-gtm"] }],
  },
  {
    slug: "commercial", title: "Commercial & Business Acumen", short: "Commercial", icon: "Coins",
    summary: "Speak finance: margins, payback, forecasts and budgets.",
    topics: [
      { title: "Unit economics", text: "CAC, margin, payback and marginal cost." },
      { title: "Budgeting", text: "Scenarios, stop rules and allocation." },
      { title: "Profitability", text: "Contribution and the real cost of a discount." },
    ],
    competencies: ["Set a maximum acquisition cost", "Present budget scenarios", "Judge a promotion on contribution"],
    skills: ["commercial"],
    paths: [{ id: "commercial-core", title: "Commercial fluency", outcome: "A budget with scenarios and stop rules.", lessons: ["com-unit-economics", "com-budget", "growth-ecom"] }],
  },
  {
    slug: "leadership", title: "Marketing Leadership & Management", short: "Leadership", icon: "Users",
    summary: "Influence decisions, lead projects and get good work from agencies.",
    topics: [
      { title: "Stakeholders", text: "Incentives, recommendations and disagreement." },
      { title: "Delegation", text: "Outcomes, limits and feedback." },
      { title: "Agencies", text: "Ownership, briefs and reviews." },
    ],
    competencies: ["Make a recommendation that gets a decision", "Delegate an outcome", "Hold an agency to clear criteria"],
    skills: ["leadership"],
    paths: [{ id: "leadership-core", title: "Leading without authority", outcome: "A decision memo and an agency review checklist.", lessons: ["lead-stakeholders", "lead-team", "an-reporting"] }],
  },
];

export const getAcademy = (slug: string) => ACADEMIES.find((a) => a.slug === slug);

/** A lesson can sit in several paths. Its home is the first academy that lists it. */
export const academyLessons = (a: Academy) => [...new Set(a.paths.flatMap((p) => p.lessons))];
export const homeAcademy = (lessonId: string) => HOME[lessonId] ?? ACADEMIES[0];
const HOME: Record<string, Academy> = {};
const PREFIX: Record<string, string> = { gads: "performance-advertising", meta: "performance-advertising", seo: "seo-sem", sem: "seo-sem", an: "analytics", ai: "ai", strat: "foundations", brand: "brand", content: "content", crm: "crm-lifecycle", growth: "growth", mt: "martech", com: "commercial", lead: "leadership" };
for (const a of ACADEMIES) for (const id of academyLessons(a)) HOME[id] ??= ACADEMIES.find((x) => x.slug === PREFIX[id.split("-")[0]]) ?? a;

export const lessonHref = (id: string) => `/academies/${homeAcademy(id).slug}/${id}`;

/**
 * Course numbers such as "3.6": academy, then lesson. Worked out from the order of ACADEMIES and their paths,
 * so they can't drift. A lesson listed in several academies keeps the number from its home.
 */
export const homeLessons = (a: Academy) => academyLessons(a).filter((id) => homeAcademy(id) === a);
export const academyNumber = (a: Academy) => ACADEMIES.indexOf(a) + 1;
const NUMBERS = new Map(ACADEMIES.flatMap((a) => homeLessons(a).map((id, i) => [id, `${academyNumber(a)}.${i + 1}`] as const)));
export const lessonNumber = (id: string) => NUMBERS.get(id) ?? "";
