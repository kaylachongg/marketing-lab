import type { Skill } from "@/lib/types";

export const SKILLS: Skill[] = [
  { id: "strategy", name: "Strategy & positioning", academy: "foundations", description: "Research, positioning and planning from a business goal." },
  { id: "brand", name: "Brand & communications", academy: "brand", description: "Brand platforms, voice, distinctive assets and brand measurement." },
  { id: "google-ads", name: "Google Ads & SEM", academy: "performance-advertising", description: "Search campaigns, bidding, ads and optimisation." },
  { id: "meta-ads", name: "Meta Ads & paid social", academy: "performance-advertising", description: "Objectives, audiences, creative testing and delivery." },
  { id: "keyword-research", name: "Keyword research & intent", academy: "seo-sem", description: "Finding, judging and grouping search demand." },
  { id: "onpage-seo", name: "On-page, links & local SEO", academy: "seo-sem", description: "Page optimisation, internal links, backlinks and local search." },
  { id: "technical-seo", name: "Technical SEO & audits", academy: "seo-sem", description: "Crawling, indexing, site health and prioritised audits." },
  { id: "content-strategy", name: "Content strategy", academy: "content", description: "Topics, briefs, audits and distribution." },
  { id: "copywriting", name: "Copywriting", academy: "content", description: "Persuasive writing for ads, pages and email." },
  { id: "email", name: "Email marketing", academy: "crm-lifecycle", description: "Campaigns, deliverability, testing and design." },
  { id: "segmentation", name: "Customer segmentation", academy: "crm-lifecycle", description: "Behavioural, value-based and lifecycle segments." },
  { id: "automation", name: "Marketing automation", academy: "crm-lifecycle", description: "Journeys, triggers, scoring and nurture programmes." },
  { id: "lifecycle", name: "Lifecycle & retention", academy: "crm-lifecycle", description: "Onboarding, retention, win-back and lifetime value." },
  { id: "ga4-gtm", name: "GA4 & Tag Manager", academy: "analytics", description: "Measurement plans, events, tagging and testing." },
  { id: "attribution", name: "Attribution & incrementality", academy: "analytics", description: "Models, experiments and blended measurement." },
  { id: "reporting", name: "Reporting & data analysis", academy: "analytics", description: "Dashboards, spreadsheets, SQL and insight writing." },
  { id: "cro", name: "Conversion optimisation", academy: "growth", description: "Funnel analysis, page improvement and testing." },
  { id: "growth", name: "Growth marketing", academy: "growth", description: "Growth models, loops and experimentation." },
  { id: "ecommerce", name: "E-commerce", academy: "growth", description: "Store economics, merchandising and marketplaces." },
  { id: "ai-marketing", name: "AI-powered marketing", academy: "ai", description: "AI workflows, briefing, governance and AI search." },
  { id: "martech-ops", name: "MarTech & operations", academy: "martech", description: "CRM platforms, integrations and data quality." },
  { id: "commercial", name: "Commercial acumen", academy: "commercial", description: "Unit economics, budgets and forecasting." },
  { id: "leadership", name: "Leadership & influence", academy: "leadership", description: "Stakeholders, teams and agencies." },
];

export const getSkill = (id: string) => SKILLS.find((s) => s.id === id);

/** What each level looks like in practice, so self-ratings mean the same thing each time. */
export const LEVEL_GUIDE: Record<"knowledge" | "execution" | "analysis" | "decision", string[]> = {
  knowledge: ["No rating yet", "Can explain the basic terms", "Can describe how the parts fit together", "Can explain trade-offs and common mistakes", "Can teach it to a colleague", "Can challenge accepted practice with evidence"],
  execution: ["No rating yet", "Has done it once in a guided exercise", "Can do it with a checklist or support", "Does routine work without help", "Delivers complex work reliably", "Sets up systems that others use"],
  analysis: ["No rating yet", "Can read the standard report", "Can spot what changed", "Can explain why it changed", "Finds causes that others miss", "Designs how success is measured"],
  decision: ["No rating yet", "Follows someone else's plan", "Makes small changes with guidance", "Chooses between options and explains why", "Owns budgets and results", "Sets direction under uncertainty"],
};
