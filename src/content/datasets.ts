export interface CampaignRow {
  month: string;
  channel: string;
  campaign: string;
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  revenue: number;
}
const r = (month: string, channel: string, campaign: string, impressions: number, clicks: number, cost: number, conversions: number, revenue: number): CampaignRow => ({ month, channel, campaign, impressions, clicks, cost, conversions, revenue });

/** Kasa Living, an invented furniture brand. Built so that each channel has a story to find. */
export const CAMPAIGNS: CampaignRow[] = [
  r("2026-09", "Google Ads", "Brand search", 5200, 1660, 1328, 58, 35960),
  r("2026-09", "Google Ads", "Ergonomic chairs", 41200, 2390, 4302, 41, 22960),
  r("2026-09", "Google Ads", "Standing desks", 26800, 1420, 2982, 19, 21280),
  r("2026-09", "Meta Ads", "Prospecting video", 512000, 6650, 7180, 62, 35340),
  r("2026-09", "Meta Ads", "Cart retargeting", 38400, 960, 1150, 34, 20740),
  r("2026-09", "TikTok Ads", "Desk setup creators", 604000, 5430, 3260, 12, 5880),
  r("2026-09", "Email", "Newsletter", 48000, 1440, 380, 26, 13780),
  r("2026-09", "Email", "Abandoned cart", 3100, 465, 60, 31, 18910),
  r("2026-10", "Google Ads", "Brand search", 5600, 1790, 1450, 63, 39060),
  r("2026-10", "Google Ads", "Ergonomic chairs", 43900, 2500, 4650, 44, 24640),
  r("2026-10", "Google Ads", "Standing desks", 31500, 1700, 3560, 26, 29120),
  r("2026-10", "Meta Ads", "Prospecting video", 498000, 4980, 7420, 43, 24510),
  r("2026-10", "Meta Ads", "Cart retargeting", 41000, 940, 1210, 32, 19520),
  r("2026-10", "TikTok Ads", "Desk setup creators", 655000, 6550, 3600, 17, 8330),
  r("2026-10", "Email", "Newsletter", 49500, 1390, 380, 24, 12720),
  r("2026-10", "Email", "Abandoned cart", 3250, 500, 60, 34, 20740),
  r("2026-11", "Google Ads", "Brand search", 9100, 2910, 2470, 118, 70800),
  r("2026-11", "Google Ads", "Ergonomic chairs", 58200, 3380, 7100, 71, 38340),
  r("2026-11", "Google Ads", "Standing desks", 42700, 2390, 5380, 45, 48600),
  r("2026-11", "Meta Ads", "Prospecting video", 541000, 3790, 8650, 34, 18700),
  r("2026-11", "Meta Ads", "Cart retargeting", 52000, 1250, 1880, 51, 29580),
  r("2026-11", "TikTok Ads", "Desk setup creators", 702000, 7720, 3900, 29, 13630),
  r("2026-11", "Email", "Newsletter", 51000, 2040, 420, 52, 26000),
  r("2026-11", "Email", "Abandoned cart", 5400, 890, 95, 66, 38280),
];

export const CUSTOMERS: [number, string, string, string][] = [
  [1, "Aisyah", "Selangor", "Meta Ads"], [2, "Wei Ling", "Penang", "Google Ads"], [3, "Raj", "Kuala Lumpur", "Google Ads"], [4, "Farid", "Johor", "TikTok Ads"], [5, "Mei Xin", "Selangor", "Email"],
  [6, "Priya", "Kuala Lumpur", "Meta Ads"], [7, "Daniel", "Sabah", "Google Ads"], [8, "Nurul", "Selangor", "TikTok Ads"], [9, "Jason", "Penang", "Google Ads"], [10, "Siti", "Kuala Lumpur", "Meta Ads"], [11, "Kumar", "Perak", "Google Ads"], [12, "Hui Min", "Selangor", "TikTok Ads"],
];
export const ORDERS: [number, number, string, number][] = [
  [101, 1, "2026-09-04", 620], [102, 2, "2026-09-09", 1180], [103, 3, "2026-09-15", 540], [104, 3, "2026-10-02", 160], [105, 5, "2026-10-08", 890], [106, 2, "2026-10-20", 210], [107, 6, "2026-10-28", 590],
  [108, 7, "2026-11-05", 1240], [109, 9, "2026-11-11", 720], [110, 9, "2026-11-11", 180], [111, 1, "2026-11-12", 340], [112, 8, "2026-11-18", 480], [113, 11, "2026-11-24", 1090], [114, 3, "2026-11-27", 880],
];

export interface SqlTask {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  solution: string;
  ordered?: boolean;
}
export const SQL_TASKS: SqlTask[] = [
  { id: "filter", title: "Filter rows", prompt: "Show the campaign, cost and conversions for November 2026 (month = '2026-11').", hint: "SELECT the three columns FROM campaigns, then add a WHERE clause.", solution: "SELECT campaign, cost, conversions\nFROM campaigns\nWHERE month = '2026-11';" },
  { id: "group", title: "Total by channel", prompt: "Show each channel with its total cost and total revenue, highest revenue first.", hint: "Use SUM() with GROUP BY channel, then ORDER BY the revenue total DESC.", solution: "SELECT channel, SUM(cost) AS cost, SUM(revenue) AS revenue\nFROM campaigns\nGROUP BY channel\nORDER BY revenue DESC;", ordered: true },
  { id: "cpa", title: "Calculate CPA", prompt: "Show each campaign with its CPA over all months, rounded to 2 decimals.", hint: "ROUND(SUM(cost) * 1.0 / SUM(conversions), 2). Don't average monthly CPAs.", solution: "SELECT campaign, ROUND(SUM(cost) * 1.0 / SUM(conversions), 2) AS cpa\nFROM campaigns\nGROUP BY campaign;" },
  { id: "having", title: "Filter groups", prompt: "Show campaigns with more than 150 conversions in total, with the total.", hint: "Totals exist only after grouping, so filter with HAVING.", solution: "SELECT campaign, SUM(conversions) AS conversions\nFROM campaigns\nGROUP BY campaign\nHAVING SUM(conversions) > 150;" },
  { id: "join", title: "Join two tables", prompt: "Show each acquisition source from customers with the total order value from orders (column: total).", hint: "JOIN orders ON orders.customer_id = customers.id, then group by customers.source.", solution: "SELECT customers.source, SUM(orders.total) AS revenue\nFROM customers\nJOIN orders ON orders.customer_id = customers.id\nGROUP BY customers.source;" },
  { id: "left", title: "Find who's missing", prompt: "Show the names of customers who have never ordered.", hint: "LEFT JOIN keeps every customer. Those without orders have a NULL order id.", solution: "SELECT customers.name\nFROM customers\nLEFT JOIN orders ON orders.customer_id = customers.id\nWHERE orders.id IS NULL;" },
];

export const ANALYTICS_MODULES: { title: string; lesson: string }[] = [
  { title: "GA4", lesson: "an-ga4" }, { title: "Google Tag Manager", lesson: "an-gtm" }, { title: "Events and conversions", lesson: "an-events" }, { title: "UTM tracking", lesson: "an-utm" },
  { title: "Attribution", lesson: "an-attribution" }, { title: "CTR, CPC, CPM, CPA and ROAS", lesson: "an-metrics" }, { title: "Conversion rates", lesson: "an-cvr" }, { title: "Reporting", lesson: "an-reporting" },
  { title: "Looker Studio (Data Studio)", lesson: "an-data-studio" }, { title: "Excel and SQL", lesson: "an-excel-sql" }, { title: "A/B testing", lesson: "an-ab" },
];
export const ANALYTICS_TOOLS = [
  { id: "dashboard", title: "Reporting workbench", text: "Filter and pivot three months of campaign data, answer questions and save a report." },
  { id: "sql", title: "SQL practice", text: "Write real queries against sample campaign, customer and order tables." },
  { id: "attribution", title: "Attribution explorer", text: "See how credit moves when the model changes." },
  { id: "calculator", title: "Metrics calculator", text: "Change CPM, CTR or conversion rate and see the effect on CPA and ROAS." },
  { id: "ab-test", title: "A/B test calculator", text: "Plan a sample size and read a result." },
  { id: "utm", title: "UTM builder", text: "Create consistent tracking links, with checks." },
];
export const getAnalyticsTool = (id: string) => ANALYTICS_TOOLS.find((t) => t.id === id);

/** Sample conversion paths for the attribution explorer: channels in order, number of customers, order value. */
export const PATHS: { path: string[]; customers: number; value: number }[] = [
  { path: ["Meta Ads", "Brand search"], customers: 42, value: 590 },
  { path: ["Meta Ads", "Email", "Brand search"], customers: 28, value: 640 },
  { path: ["Generic search"], customers: 31, value: 560 },
  { path: ["Generic search", "Brand search"], customers: 26, value: 610 },
  { path: ["TikTok Ads", "Generic search", "Brand search"], customers: 14, value: 540 },
  { path: ["Email"], customers: 35, value: 480 },
  { path: ["TikTok Ads", "Meta Ads", "Email"], customers: 9, value: 620 },
  { path: ["Meta Ads"], customers: 18, value: 520 },
  { path: ["Generic search", "Email", "Email"], customers: 16, value: 700 },
];
