import type { Level } from "@/lib/types";

export interface Career {
  id: string;
  title: string;
  summary: string;
  day: string[];
  fit: string;
  skills: Record<string, Level>;
  missions: string[];
  lessons: string[];
  interview: string[];
}

export const CAREERS: Career[] = [
  {
    id: "performance-marketer", title: "Performance Marketer",
    summary: "Runs paid search and paid social against cost and revenue targets.",
    day: ["Review search terms, creative and spend", "Launch and read tests", "Report results and recommend budget changes"],
    fit: "You bring lead quality, audience and lifetime value knowledge that many channel specialists lack. The gap is hands-on platform work.",
    skills: { "google-ads": 4, "meta-ads": 4, "keyword-research": 3, "ga4-gtm": 3, attribution: 3, reporting: 4, cro: 3, copywriting: 3, commercial: 3, segmentation: 3 },
    missions: ["accounting-leads", "meta-3000", "ecommerce-growth"],
    lessons: ["gads-keywords", "gads-bidding", "meta-budget-learning", "an-attribution"],
    interview: ["Your CPA rose 40% this week. Walk me through your first hour.", "How would you spend RM10,000 to launch a product nobody searches for?", "Google and Meta together claim more sales than we had. What do you tell the CEO?"],
  },
  {
    id: "growth-marketer", title: "Growth Marketer",
    summary: "Finds the constraint across acquisition, activation and retention, then runs experiments on it.",
    day: ["Study the funnel and cohorts", "Prioritise and launch experiments", "Work with product, data and design"],
    fit: "A natural step from lifecycle marketing. You already own activation and retention. Add acquisition, analytics and testing.",
    skills: { growth: 4, cro: 4, lifecycle: 4, "ga4-gtm": 3, attribution: 3, reporting: 4, "meta-ads": 3, "google-ads": 3, "ai-marketing": 3, commercial: 3 },
    missions: ["ecommerce-growth", "crm-winback", "meta-3000"],
    lessons: ["growth-model", "growth-cro", "an-ab", "crm-retention-math"],
    interview: ["Tell me about an experiment that failed and what you did next.", "Installs are up and revenue is flat. Where do you look?", "How do you choose between ten ideas?"],
  },
  {
    id: "seo-specialist", title: "SEO & Content Lead",
    summary: "Grows organic visibility and revenue through content, technical health and authority.",
    day: ["Check Search Console", "Brief content and review drafts", "Write tickets for developers"],
    fit: "Your writing and segmentation skills help. You'd need technical depth and a record of organic results.",
    skills: { "keyword-research": 4, "onpage-seo": 4, "technical-seo": 4, "content-strategy": 4, copywriting: 3, "ga4-gtm": 3, reporting: 3, "ai-marketing": 3 },
    missions: ["local-clinic", "seo-new-site"],
    lessons: ["seo-audits", "seo-crawling", "seo-content", "seo-geo", "seo-ai-access"],
    interview: ["Organic traffic dropped 30% last month. How do you investigate?", "How do you get developers to prioritise SEO work?", "How is AI search changing your approach?"],
  },
  {
    id: "lifecycle-lead", title: "Senior Lifecycle / CRM Lead",
    summary: "Owns retention strategy, the CRM roadmap and proof of incremental value.",
    day: ["Set the lifecycle roadmap", "Review tests and holdouts", "Coach the team and align with product"],
    fit: "Your most direct promotion route. Closing the analysis and leadership gaps makes the difference.",
    skills: { lifecycle: 5, email: 5, segmentation: 5, automation: 5, "martech-ops": 4, reporting: 4, attribution: 3, commercial: 3, leadership: 3 },
    missions: ["crm-winback"],
    lessons: ["crm-incrementality", "crm-retention-math", "com-unit-economics", "lead-team"],
    interview: ["How do you prove that email drives incremental revenue?", "Design a lifecycle strategy for a subscription product in its first year.", "Which programme would you switch off, and why?"],
  },
  {
    id: "martech-manager", title: "Marketing Operations Manager",
    summary: "Runs the systems, data and processes that marketing depends on.",
    day: ["Maintain integrations and data quality", "Evaluate and roll out tools", "Support campaign teams"],
    fit: "Six platforms is strong evidence. Add GTM, server-side tracking and SQL.",
    skills: { "martech-ops": 5, automation: 4, "ga4-gtm": 4, segmentation: 4, reporting: 4, attribution: 3, "ai-marketing": 3, leadership: 3 },
    missions: ["crm-winback", "accounting-leads"],
    lessons: ["mt-stack", "mt-data", "an-gtm", "an-excel-sql"],
    interview: ["Two systems disagree on a customer's consent. What do you do?", "How would you choose between HubSpot and Salesforce for a 40-person firm?", "Describe a migration you'd run."],
  },
  {
    id: "marketing-manager", title: "Marketing Manager (T-shaped)",
    summary: "Leads an integrated plan across channels, with depth in one or two.",
    day: ["Plan and prioritise across channels", "Manage budget, agencies and people", "Report to leadership"],
    fit: "CRM is your deep column. Reach working level across paid, SEO and analytics so that you can brief and challenge specialists.",
    skills: { strategy: 4, brand: 3, "google-ads": 3, "meta-ads": 3, "keyword-research": 3, "content-strategy": 3, lifecycle: 4, reporting: 4, attribution: 3, commercial: 4, leadership: 4 },
    missions: ["accounting-leads", "ecommerce-growth", "seo-new-site"],
    lessons: ["strat-planning", "com-budget", "lead-stakeholders", "an-reporting"],
    interview: ["Build a RM200,000 annual plan for us in ten minutes.", "Sales says the leads are poor. What next?", "How do you manage an underperforming agency?"],
  },
];
export const getCareer = (id: string) => CAREERS.find((c) => c.id === id);
