import { mult, num, pct, ratio, rm } from "@/lib/format";
import { DAYS, STRATEGIES, type GoogleDraft, type GoogleRun } from "@/lib/sim/google";
import type { GoogleScenario } from "@/lib/sim/google-data";
import { clickMaths, ENOUGH_CONVERSIONS } from "@/lib/sim/google-guide";

/** The campaign on screen, so an answer can use its real numbers. */
export interface AskContext {
  sc: GoogleScenario;
  d: GoogleDraft;
  /** Latest results, once there are some. */
  run?: GoogleRun;
}
export type Topic = "Terms" | "Money and numbers" | "Building the campaign" | "Reading results" | "Lessons";
export interface Question {
  id: string;
  topic: Topic;
  q: string;
  /** Other ways to ask it. Only used for matching. */
  also: string;
  /** Paragraphs, with **bold**. */
  a: string[];
  /** The same idea with this campaign's numbers. Null when there is nothing to show yet. */
  here?: (c: AskContext) => string | null;
  /** How it compares with email marketing. */
  email?: string;
  related: string[];
  lesson?: string;
  /** Shows the calculator for your own business. */
  calculator?: boolean;
}

const unit = (c: AskContext) => c.sc.conversion.toLowerCase();
/** Latest totals, when conversions were recorded. */
const tracked = (c: AskContext) => (c.run?.tracked ? c.run.totals : null);
const last = (c: AskContext) => `In period ${c.run?.period}`;
const breakEven = (c: AskContext) => c.sc.value * c.sc.margin;

export const QUESTIONS: Question[] = [
  // Terms
  {
    id: "cpa", topic: "Terms", q: "What is CPA?", also: "cost per acquisition cost per action cost per conversion cost per lead cpl cost per booking",
    a: ["**CPA is cost per acquisition:** what you spend on ads to get one result, such as a booking or a sale. It's spend ÷ conversions.", "Spend RM1,000 and get 10 bookings, and your CPA is RM100. Lower is better, as long as you still get enough of them."],
    here: (c) => { const t = tracked(c); return t?.conversions ? `${last(c)} you spent ${rm(t.cost)} for ${num(t.conversions)} conversions, so your CPA was ${rm(t.cost / t.conversions)}. The target is RM${c.sc.targetCpa}.` : `The target is RM${c.sc.targetCpa} for each ${unit(c)}.`; },
    related: ["target-cpa", "good-cpa", "conversion", "roas"], lesson: "gads-bidding",
  },
  {
    id: "cpc", topic: "Terms", q: "What is CPC?", also: "cost per click price of a click how much is a click typical cpc average cpc",
    a: ["**CPC is cost per click:** what you pay each time someone clicks your ad. It's spend ÷ clicks. You don't pay when the ad is only seen.", "The price isn't fixed. Every search runs its own auction, so popular searches with a lot of competition cost more."],
    here: (c) => { const t = c.run?.totals; const typical = `A typical click for this business costs about ${rm(clickMaths(c.sc).typical)}.`; return t?.clicks ? `${typical} ${last(c)} you paid ${rm(t.cost / t.clicks)} on average.` : typical; },
    email: "An email costs you when you send it. A search ad costs you only when someone clicks.",
    related: ["click-worth", "max-cpc", "lower-cpc", "ctr"], lesson: "gads-auction",
  },
  {
    id: "ctr", topic: "Terms", q: "What is CTR, and what is a good one?", also: "click through rate clickthrough good ctr low ctr percentage",
    a: ["**CTR is click-through rate:** the share of people who saw your ad and clicked it. It's clicks ÷ impressions.", "Search ads usually get a few percent or more, because people are already looking for something. It varies a lot by industry, so compare your own ad groups with each other before you compare with a benchmark.", "A low CTR usually means the ad doesn't match what people searched for."],
    here: (c) => { const t = c.run?.totals; return t?.impressions ? `${last(c)} your ads were seen ${num(t.impressions)} times and clicked ${num(t.clicks)} times, a CTR of ${pct(t.clicks / t.impressions)}.` : null; },
    email: "It's the click rate you know from email, except that people see the ad because they searched, not because you sent it.",
    related: ["impressions", "headlines", "quality-score"], lesson: "gads-optimise",
  },
  {
    id: "impressions", topic: "Terms", q: "What are impressions?", also: "impr views seen shown reach",
    a: ["**An impression is one time your ad was shown.** The same person can count more than once, and you don't pay for impressions in a normal search campaign.", "On their own they say little. They matter as the start of the chain: impressions → clicks → conversions → money."],
    here: (c) => (c.run ? `${last(c)}: ${num(c.run.totals.impressions)} impressions → ${num(c.run.totals.clicks)} clicks${c.run.tracked ? ` → ${num(c.run.totals.conversions)} conversions` : ""}.` : null),
    email: "Closer to an email open than a delivery: the ad was actually on the page.",
    related: ["ctr", "impression-share"],
  },
  {
    id: "conversion", topic: "Terms", q: "What counts as a conversion?", also: "what is conversion what is a lead conversions conv result action goal lead purchase demo booking",
    a: ["**A conversion is the action you want after the click,** such as a purchase, booking or demo request. You decide what counts when you set up tracking.", "Pick something close to money. If you count page views, Google will find you people who view pages."],
    here: (c) => `For ${c.sc.name}, one conversion is one ${unit(c)}, worth RM${c.sc.value} (${c.sc.valueNote.charAt(0).toLowerCase()}${c.sc.valueNote.slice(1)}).`,
    email: "The same idea as the goal that ends a customer journey in your CRM tool.",
    related: ["conversion-rate", "tracking", "value"], lesson: "gads-tracking",
  },
  {
    id: "conversion-rate", topic: "Terms", q: "What is conversion rate?", also: "cvr percentage of clicks that convert good conversion rate",
    a: ["**Conversion rate is the share of clicks that become a conversion.** It's conversions ÷ clicks. If 100 people click and 3 book, that's 3%.", "It depends mostly on two things: whether the right people clicked, and whether the page makes the next step easy."],
    here: (c) => { const t = tracked(c); return t?.clicks ? `${last(c)}, ${pct(t.conversions / t.clicks, 1)} of clicks became a ${unit(c)}.` : `Here, about ${pct(clickMaths(c.sc).rate, 1)} of clicks from good keywords become a ${unit(c)}.`; },
    related: ["click-worth", "landing-page", "clicks-no-conversions"], lesson: "gads-optimise",
  },
  {
    id: "roas", topic: "Terms", q: "What is ROAS?", also: "return on ad spend return roi 2.5x 4x times what does x mean",
    a: ["**ROAS is return on ad spend:** how much revenue you get for each RM1 of ads. It's conversion value ÷ spend. A ROAS of 4x means RM4 came back for each RM1.", "It counts revenue, not profit. That's why 2x can still lose money: you also have to pay for the product."],
    here: (c) => { const t = tracked(c); const be = `Break-even here is ${mult(1 / c.sc.margin)}.`; return t?.cost ? `${last(c)} your ROAS was ${mult(t.value / t.cost)}. ${be}` : be; },
    related: ["break-even-roas", "margin", "target-roas"], lesson: "gads-bidding",
  },
  {
    id: "keyword-vs-search-term", topic: "Terms", q: "What's the difference between a keyword and a search term?", also: "search terms query queries keyword vs search term actual searches",
    a: ["**A keyword is what you choose. A search term is what the person actually typed.** You bid on the first and pay for the second.", "One keyword can match many search terms, including some you don't want. That's why you check the search terms list after launch."],
    here: (c) => { const r = c.run?.rows.find((x) => x.groupId && x.term !== x.keyword); return r ? `${last(c)}, your keyword “${r.keyword}” showed for the search “${r.term}”.` : null; },
    related: ["match-types", "negatives", "results-first"], lesson: "gads-keywords",
  },
  {
    id: "match-types", topic: "Terms", q: "What do exact, phrase and broad match mean?", also: "match type types brackets quotes which match type should i use",
    a: ["They decide how closely a search has to fit your keyword.", "**Exact** [aircon repair]: searches with the same meaning. **Phrase** “aircon repair”: searches that include that meaning, such as “aircon repair near me”. **Broad** aircon repair: anything Google thinks is related.", "Start with phrase. Add exact for searches that have proved themselves. Leave broad until tracking has recorded plenty of conversions."],
    here: (c) => { const n = { exact: 0, phrase: 0, broad: 0 }; c.d.groups.forEach((g) => g.keywords.forEach((k) => n[k.match]++)); return n.exact + n.phrase + n.broad ? `You have ${n.exact} exact, ${n.phrase} phrase and ${n.broad} broad.` : null; },
    email: "Like segment rules: exact is a tight filter and broad is a loose one.",
    related: ["keyword-vs-search-term", "negatives", "how-many-keywords"], lesson: "gads-keywords",
  },
  {
    id: "negatives", topic: "Terms", q: "What is a negative keyword?", also: "negatives block exclude exclusion unwanted searches",
    a: ["**A word that stops your ad from showing.** If you block “jobs”, nobody searching for “accounting jobs” will see or click your ad.", "Negatives are literal. Blocking “job” doesn't block “jobs”, so add both."],
    here: (c) => `You're blocking ${c.d.negatives.length} word${c.d.negatives.length === 1 ? "" : "s or phrases"}.`,
    email: "It's your suppression list, but for searches.",
    related: ["negatives-too-many", "keyword-vs-search-term", "match-types"], lesson: "gads-keywords",
  },
  {
    id: "ad-group", topic: "Terms", q: "What is an ad group?", also: "adgroup ad groups structure campaign difference how many ad groups",
    a: ["**A set of keywords that share the same ads and landing page.** The campaign holds the budget and settings. Each ad group inside it answers one need.", "A quick test: if one ad fits every keyword in the group, it's fine. If not, split it."],
    here: (c) => `${c.sc.name} has ${c.sc.themes.length} needs, so ${c.sc.themes.length} ad groups make sense: ${c.sc.themes.map((t) => t.label.toLowerCase()).join(", ")}. You have ${c.d.groups.length} now.`,
    email: "The campaign is the programme, and each ad group is a segment with its own message.",
    related: ["how-many-keywords", "landing-page", "headlines"], lesson: "gads-structure",
  },
  {
    id: "quality-score", topic: "Terms", q: "What is Quality Score?", also: "quality 7/10 out of 10 score relevance low quality",
    a: ["**A 1 to 10 rating of how well your ad and page answer a search.** It looks at how likely people are to click, how well the ad matches and how useful the page is.", "Higher is better. As a rough guide, 1 to 4 is weak, 5 to 6 is average and 7 to 10 is good. Google doesn't publish official bands.", "Better quality usually means cheaper clicks and a higher position. Treat the score as a clue about what to fix, not as the goal."],
    here: (c) => { const r = c.run?.rows.filter((x) => x.groupId && x.impressions) ?? []; const n = r.reduce((t, x) => t + x.impressions, 0); return n ? `${last(c)} your average was ${(r.reduce((t, x) => t + x.quality * x.impressions, 0) / n).toFixed(1)} out of 10. This simulator uses its own simplified score.` : null; },
    email: "Like sender reputation: a good one gets you better placement for less.",
    related: ["lower-cpc", "landing-page", "auction"], lesson: "gads-quality",
  },
  {
    id: "impression-share", topic: "Terms", q: "What is impression share?", also: "lost to budget lost to rank lost impression share percentage",
    a: ["**The share of possible showings that you got.** At 40%, your ad appeared in 40 of every 100 searches it could have appeared in.", "**Lost to budget** means your money ran out. **Lost to rank** means your bid or quality was too low to win.", "You don't need 100%. If you're profitable and losing to budget, spending more can make sense. If you're losing to rank, fix the ad and page first."],
    here: (c) => (c.run ? `${last(c)} you got ${pct(c.run.impressionShare, 0)}. You lost ${pct(c.run.lostToBudget, 0)} to budget and ${pct(c.run.lostToRank, 0)} to rank.` : null),
    related: ["impressions", "quality-score", "increase-budget"], lesson: "gads-optimise",
  },
  {
    id: "margin", topic: "Terms", q: "What is gross margin?", also: "profit margin gross profit percent margin",
    a: ["**The share of a sale left after paying for the product or service itself.** Sell something for RM100 that costs RM60 to provide, and the margin is 40%.", "It matters because ads are paid from that RM40, not from the full RM100. For a real business, ask finance or the owner."],
    here: (c) => `Here it's ${pct(c.sc.margin, 0)}, so RM${num(breakEven(c))} of each RM${c.sc.value} is left to pay for ads and profit.`,
    related: ["break-even-roas", "target-cpa", "own-numbers"],
  },
  {
    id: "landing-page", topic: "Terms", q: "What is a landing page, and which should I choose?", also: "homepage page url website send people final url",
    a: ["**The page people reach after they click.** Choose the one that answers the search directly. Someone looking for a repair should land on the repair page, not the homepage.", "The homepage makes people search again, so fewer of them act."],
    here: (c) => { const home = c.d.groups.filter((g) => g.pageId === "home").map((g) => `“${g.name}”`); return home.length ? `${home.join(" and ")} ${home.length > 1 ? "send" : "sends"} people to the homepage now. Check for a closer match.` : null; },
    email: "Same rule as email: the page should repeat the promise that got the click.",
    related: ["conversion-rate", "quality-score", "headlines"], lesson: "gads-quality",
  },
  {
    id: "auction", topic: "Terms", q: "How does Google decide whose ad shows first?", also: "auction what is ad rank position top bid highest bidder competitors ranking",
    a: ["**Every search runs a quick auction.** Google scores each ad on its bid, its quality and the context of the search. That score is called Ad Rank.", "The highest bid doesn't always win. A more relevant ad can appear higher and pay less for the click."],
    related: ["quality-score", "cpc", "max-cpc"], lesson: "gads-auction",
  },
  {
    id: "seo-vs-ads", topic: "Terms", q: "What's the difference between Google Ads and SEO?", also: "sem organic free results paid search sponsored",
    a: ["**Google Ads buys a place marked “Sponsored”.** You can appear as soon as the ad is approved, and you stop appearing when you stop paying.", "**SEO earns a place in the unpaid results.** Clicks are free, but it usually takes months and you can't control the timing. Many businesses use ads to learn which searches convert, then build SEO pages for those."],
    related: ["auction", "cpc", "keyword-research"],
  },

  // Money and numbers
  {
    id: "target-cpa", topic: "Money and numbers", q: "Where does the target CPA come from?", also: "target cost per acquisition calculate set how is target decided why rm",
    a: ["**It's a choice about profit.** First find the most you could pay for one result without losing money: value × gross margin. Then aim lower, so there's profit left.", "How much lower is up to the business. A company that wants fast growth accepts a higher CPA. One that needs cash now sets a lower one."],
    here: (c) => `RM${c.sc.value} × ${pct(c.sc.margin, 0)} margin = RM${num(breakEven(c))}, the break-even point. The target is RM${c.sc.targetCpa}, which leaves RM${num(breakEven(c) - c.sc.targetCpa)} from each ${unit(c)}.`,
    related: ["own-numbers", "margin", "good-cpa", "target-too-low"], lesson: "gads-bidding",
  },
  {
    id: "good-cpa", topic: "Money and numbers", q: "How do I know if my CPA is good?", also: "good cpa high cpa too expensive benchmark average is this normal",
    a: ["**Compare it with what a result is worth to you, not with an industry average.** RM100 is excellent if a customer brings RM500 of profit and terrible if they bring RM50.", "Below your target is good. Between target and break-even still makes money, but less than planned. Above break-even loses money."],
    here: (c) => { const t = tracked(c); const cpa = t && ratio(t.cost, t.conversions); const scale = `Here: up to RM${c.sc.targetCpa} is good, up to RM${num(breakEven(c))} still makes money, and above that loses money.`; return cpa ? `${scale} ${last(c)} it was ${rm(cpa)}.` : scale; },
    related: ["target-cpa", "cpa-too-high", "own-numbers"],
  },
  {
    id: "value", topic: "Money and numbers", q: "How is the value of one conversion worked out?", also: "value each value per lead worth customer lifetime value ltv close rate",
    a: ["**For a sale,** it's the average order value.", "**For a lead,** not everyone buys, so multiply: customer value × the share of leads that become customers. If a customer is worth RM1,500 and 20% of leads buy, each lead is worth RM300."],
    here: (c) => `Here it's RM${c.sc.value}: ${c.sc.valueNote.charAt(0).toLowerCase()}${c.sc.valueNote.slice(1)}.`,
    email: "Your CRM already has these numbers: order value, repeat rate and lead-to-customer rate.",
    related: ["own-numbers", "margin", "target-cpa"], lesson: "gads-bidding",
  },
  {
    id: "break-even-roas", topic: "Money and numbers", q: "What does break-even ROAS mean?", also: "breakeven break even roas 1 divided by margin lose money",
    a: ["**The return at which ads exactly pay for themselves.** Below it you lose money on each sale. Above it you make some.", "The sum is 1 ÷ gross margin. With a 40% margin, 1 ÷ 0.4 = 2.5x, so you need RM2.50 of sales for each RM1 of ads."],
    here: (c) => `Here it's 1 ÷ ${c.sc.margin} = ${mult(1 / c.sc.margin)}.`,
    related: ["roas", "margin", "target-roas"], lesson: "gads-bidding",
  },
  {
    id: "budget", topic: "Money and numbers", q: "How much budget do I need?", also: "how much should i spend monthly budget minimum enough money cost to start",
    a: [`**Work backwards: results you want × target CPA.** Aim for at least ${ENOUGH_CONVERSIONS} results in a month, because with fewer you can't tell a good campaign from a lucky one.`, "For a real first campaign, also ask what you could afford to lose completely while you learn."],
    here: (c) => `${ENOUGH_CONVERSIONS} × RM${c.sc.targetCpa} = RM${num(ENOUGH_CONVERSIONS * c.sc.targetCpa)} a month as a careful minimum. Yours is RM${num(c.d.budget)}, which pays for about ${num(c.d.budget / c.sc.targetCpa)} ${unit(c)}s at the target.`,
    related: ["daily-budget", "own-numbers", "increase-budget", "real-money"],
  },
  {
    id: "daily-budget", topic: "Money and numbers", q: "Why does Google use a daily budget?", also: "per day daily monthly 30.4 overspend spend more than budget twice",
    a: ["**You set an average amount per day, and Google spreads the month around it.** For most campaigns, a busy day can cost up to twice that amount, but the month won't go over 30.4 times your daily budget. 30.4 is the average number of days in a month.", "To set one, divide your monthly budget by 30.4."],
    here: (c) => `RM${num(c.d.budget)} ÷ 30.4 = about ${rm(c.d.budget / 30.4)} a day in Google Ads. This simulator uses a simple ${DAYS}-day month.`,
    related: ["budget", "increase-budget"],
  },
  {
    id: "forecast", topic: "Money and numbers", q: "What does the quick forecast tell me?", also: "forecast needed conversion rate clicks buys average cpc goal page numbers",
    a: ["**It checks whether your plan is realistic before you spend.** It divides your budget by a typical click price to get clicks, then shows what share of those clicks must convert to hit the target.", "If the conversion rate you'd need is far higher than the business normally gets, you need cheaper clicks, a better page or a higher target."],
    here: (c) => { const m = clickMaths(c.sc); return `You need about ${pct(m.typical / c.sc.targetCpa, 1)} of clicks to convert. Good keywords here convert at about ${pct(m.rate, 1)}, so it's ${m.rate >= m.typical / c.sc.targetCpa ? "realistic if you choose good keywords" : "tight, and you'll need relevant ads and pages to lower your click price"}.`; },
    related: ["conversion-rate", "click-worth", "budget"],
  },
  {
    id: "click-worth", topic: "Money and numbers", q: "What is the most I should pay for a click?", also: "how much is a click worth maximum bid affordable click",
    a: ["**Target CPA × conversion rate.** If you can pay RM100 for a booking and 5% of clicks book, each click is worth RM5.", "Pay more than that on average and you'll miss your target, however good the ad is."],
    here: (c) => { const m = clickMaths(c.sc); return `RM${c.sc.targetCpa} × ${pct(m.rate, 1)} = about ${rm(m.affordable)}. A typical click costs ${rm(m.typical)}.`; },
    related: ["cpc", "max-cpc", "own-numbers"], lesson: "gads-bidding",
  },
  {
    id: "own-numbers", topic: "Money and numbers", q: "How do I work out these numbers for my own business?", also: "my business my company real campaign calculator calculate own target share details",
    a: ["Fill in what you know below. A rough guess is fine to start, and your CRM or finance team can improve it later."],
    related: ["target-cpa", "value", "budget"], lesson: "gads-bidding", calculator: true,
  },
  {
    id: "real-money", topic: "Money and numbers", q: "Am I spending real money here?", also: "is this real simulated fake practice charged credit card pay simulator accurate",
    a: ["**No.** Nothing here connects to Google Ads, and no money moves. The businesses, search volumes and prices are invented for practice.", "The model reacts the way a real campaign tends to, so it's good for learning cause and effect. Don't use its numbers to predict a real campaign."],
    related: ["keyword-research", "budget"],
  },

  // Building
  {
    id: "objective", topic: "Building the campaign", q: "Should I choose leads, sales or website traffic?", also: "objective goal which campaign objective",
    a: ["**Sales** if people buy on the website. **Leads** if they enquire, book or ask for a demo first.", "**Traffic** only asks for visits, so it's rarely right when you need customers."],
    here: (c) => `${c.sc.name} earns from each ${unit(c)}, so choose ${c.sc.conversion === "Purchase" ? "Sales" : "Leads"}.`,
    related: ["conversion", "bidding-strategy", "budget"],
  },
  {
    id: "which-keywords", topic: "Building the campaign", q: "How do I know which keywords are good?", also: "choose keywords pick intent ready to buy just learning wrong intent high volume monthly searches",
    a: ["**Ask what the person wants to do next.** “Aircon repair near me” wants to book. “How to clean aircon filter” wants to do it alone.", "A high number of monthly searches doesn't make a keyword good. A smaller one from people ready to buy usually earns more. Words such as price, near me, a city or “for small business” are good signs."],
    here: (c) => { const [a, b] = [c.sc.terms.filter((t) => t.kind === "core").sort((x, y) => y.cvr - x.cvr)[0], c.sc.terms.filter((t) => t.kind === "junk").sort((x, y) => y.vol - x.vol)[0]]; return `“${a.t}” has only ${num(a.vol)} searches a month but strong intent. “${b.t}” has ${num(b.vol)}, and almost none of those people will buy.`; },
    related: ["how-many-keywords", "keyword-research", "match-types", "negatives"], lesson: "gads-keywords",
  },
  {
    id: "how-many-keywords", topic: "Building the campaign", q: "How many keywords should I add?", also: "number of keywords too many too few per ad group",
    a: ["**3 to 7 closely related keywords in each ad group is plenty to start.** Phrase match already covers many variations, so you don't need every wording.", "Too many spreads a small budget thin, and you won't learn much about any of them."],
    here: (c) => (c.d.groups.length ? `Yours: ${c.d.groups.map((g) => `${g.name}, ${g.keywords.length}`).join("; ")}.` : null),
    related: ["which-keywords", "ad-group", "match-types"], lesson: "gads-structure",
  },
  {
    id: "keyword-research", topic: "Building the campaign", q: "Where do real keyword numbers come from?", also: "keyword planner google trends research tool search volume find keywords",
    a: ["**Google Keyword Planner,** inside a Google Ads account. It gives ideas, monthly searches and bid estimates. Google Trends shows whether interest is rising and when it peaks.", "Free alternatives: Google's autocomplete, the “People also ask” box, and the exact words customers use in emails and calls.", "The numbers in the Google Ads simulator are sample data."],
    related: ["which-keywords", "real-money"],
  },
  {
    id: "negatives-too-many", topic: "Building the campaign", q: "Can negative keywords block good customers?", also: "too many negatives risk blocking wrong free mistake",
    a: ["**Yes.** Before you block a word, ask whether a real customer might use it. Blocking “free” also blocks “free trial”. Blocking “cheap” may lose people who would still pay your price.", "In the simulator, the Negatives step lists the searches your keywords could trigger and marks the blocked ones. Read that list after each change."],
    related: ["negatives", "match-types", "keyword-vs-search-term"], lesson: "gads-keywords",
  },
  {
    id: "headlines", topic: "Building the campaign", q: "Why do I need so many headlines?", also: "responsive search ad rsa 15 headlines descriptions how many write ad copy characters 30 90",
    a: ["**Google tests different combinations and shows up to three headlines at a time.** More distinct headlines give it more to test. Aim for 8 to 10.", "Give each one a different job: match the search, state a benefit, give proof, make an offer, ask for an action. They have to make sense in any order.", "The limits are 30 characters for a headline and 90 for a description."],
    email: "Think of it as ongoing subject line testing, where Google picks the mix for each search.",
    related: ["ad-strength", "landing-page", "ctr"], lesson: "gads-rsa",
  },
  {
    id: "ad-strength", topic: "Building the campaign", q: "Does ad strength need to be Excellent?", also: "ad strength poor average good excellent meaning",
    a: ["**No. Good is enough to launch.** Ad strength measures how many varied, relevant lines you've written. It doesn't measure sales.", "If a “Good” ad brings cheaper bookings than an “Excellent” one, keep the Good one."],
    related: ["headlines", "quality-score"], lesson: "gads-rsa",
  },
  {
    id: "bidding-strategy", topic: "Building the campaign", q: "Which bidding strategy should I start with?", also: "bidding bid strategies maximise maximize conversions clicks conversion value automated smart bidding choose what is a bid",
    a: ["**Start with Maximise conversions, or Maximise conversion value if your orders vary a lot in size.** A bid is what you're willing to pay for a click, and these strategies set it for you on every search.", "Set no target at first. Once you have results, move to Target CPA or Target ROAS. Both need conversion tracking."],
    here: (c) => `You've chosen ${STRATEGIES[c.d.strategy].label}. For ${c.sc.name}, start with ${STRATEGIES[c.sc.conversion === "Purchase" ? "max_value" : "max_conversions"].label}.`,
    related: ["when-target", "target-too-low", "max-cpc", "tracking"], lesson: "gads-bidding",
  },
  {
    id: "when-target", topic: "Building the campaign", q: "When should I switch to Target CPA or Target ROAS?", also: "move change strategy when 15 30 conversions target cpa bidding",
    a: ["**After about 15 to 30 conversions in a month.** Before that, there isn't enough evidence to aim at a number.", "Set the first target close to what you actually achieved, then tighten it by 10 to 20% at a time."],
    here: (c) => { const t = tracked(c); return t ? `${last(c)} you had ${num(t.conversions)} conversions, so ${t.conversions >= ENOUGH_CONVERSIONS ? "you can try a target now" : "wait a little longer"}.` : null; },
    related: ["bidding-strategy", "target-too-low", "target-roas"], lesson: "gads-bidding",
  },
  {
    id: "target-too-low", topic: "Building the campaign", q: "What happens if I set my target too low?", also: "low target cpa stops showing no impressions strict aggressive",
    a: ["**Your ads mostly stop showing.** Asking for RM40 results when they really cost RM110 doesn't make them cheaper. Google can't find auctions that fit, so it stays out of them.", "If clicks suddenly drop after you change a target, check this first."],
    here: (c) => (c.d.strategy === "target_cpa" ? `Your target is set to RM${c.d.targetCpa}. The business target is RM${c.sc.targetCpa}.` : null),
    related: ["when-target", "no-clicks", "target-cpa"], lesson: "gads-bidding",
  },
  {
    id: "target-roas", topic: "Building the campaign", q: "What target ROAS should I set?", also: "target roas number set return value",
    a: ["**Start near what you already achieve, and stay above break-even.** Setting it much higher makes your ads show less, just as a very low target CPA does.", "Raise it by 10 to 20% at a time."],
    here: (c) => { const t = tracked(c); return `Break-even is ${mult(1 / c.sc.margin)}.${t?.cost ? ` ${last(c)} you reached ${mult(t.value / t.cost)}.` : ""}`; },
    related: ["roas", "break-even-roas", "when-target"], lesson: "gads-bidding",
  },
  {
    id: "max-cpc", topic: "Building the campaign", q: "What is max CPC, and will I pay all of it?", also: "maximum cpc manual cpc bid pay full bid ceiling",
    a: ["**It's the most you'd pay for one click, and you often pay less.** You generally pay what's needed to beat the advertiser below you.", "You only set it yourself with Manual CPC. The automated strategies set a different bid for each search."],
    here: (c) => (c.d.strategy === "manual_cpc" && c.d.groups.length ? `Yours: ${c.d.groups.map((g) => `${g.name}, ${rm(g.maxCpc)}`).join("; ")}.` : null),
    related: ["click-worth", "cpc", "bidding-strategy", "auction"], lesson: "gads-auction",
  },
  {
    id: "tracking", topic: "Building the campaign", q: "What is conversion tracking, and do I need it?", also: "tag gtm ga4 google tag measure track install",
    a: ["**It tells Google Ads when a click leads to a result.** A small piece of code on your site reports each purchase or enquiry.", "You need it. Without it you can see what you spent but not what you got, and automated bidding has nothing to learn from. On a real site, submit a test order or form before you launch."],
    here: (c) => `In this campaign it's ${c.d.tracking ? "on" : "off. Turn it on in Settings before you launch"}.`,
    email: "Like connecting orders to your email tool, so you can see revenue and not only clicks.",
    related: ["conversion", "bidding-strategy"], lesson: "gads-tracking",
  },
  {
    id: "networks", topic: "Building the campaign", q: "What are search partners and the Display Network?", also: "display network partner banner networks turn off settings",
    a: ["**Search partners** are other sites that show Google search ads. **The Display Network** shows banner-style ads on websites and apps, to people who aren't searching.", "For a first campaign, turn both off. The results are easier to read, and your budget stays with people who are looking for you."],
    here: (c) => `Now: search partners ${c.d.searchPartners ? "on" : "off"}, Display Network ${c.d.displayNetwork ? "on" : "off"}.`,
    related: ["location", "tracking"], lesson: "gads-structure",
  },
  {
    id: "location", topic: "Building the campaign", q: "What does “people in my location only” change?", also: "location targeting presence interest malaysia klang valley area geo schedule",
    a: ["**It leaves out people who are elsewhere but interested in your area.** With it off, someone overseas reading about Malaysia could see your ad.", "Keep it on for a local service. A hotel or a university might leave it off, because its customers are often somewhere else."],
    related: ["networks", "negatives"],
  },

  // Results
  {
    id: "results-first", topic: "Reading results", q: "Which number should I look at first?", also: "read results understand report metrics important where to start overwhelmed too many numbers",
    a: ["**Start with CPA against your target.** That tells you whether it's working. Then find out why:", "**1. Search terms:** are these the right people? **2. CTR:** do they like the ad? **3. Conversion rate:** does the page convince them? **4. CPC:** is each click affordable?", "Fix the first weak one before you touch the others."],
    here: (c) => { const t = tracked(c); const cpa = t && ratio(t.cost, t.conversions); return cpa ? `${last(c)}: CPA ${rm(cpa)} against a target of RM${c.sc.targetCpa}, so you're ${cpa <= c.sc.targetCpa ? "on target" : "above target"}.` : null; },
    related: ["good-cpa", "cpa-too-high", "one-change"], lesson: "gads-optimise",
  },
  {
    id: "cpa-too-high", topic: "Reading results", q: "My CPA is too high. What should I do?", also: "reduce lower cpa expensive above target improve losing money fix",
    a: ["**CPA is CPC ÷ conversion rate, so either clicks cost too much or too few convert.** Try these in order:", "**1.** Block search terms from the wrong people. **2.** Send each ad group to its own page. **3.** Make the ad match the search, which can also lower your CPC. **4.** Move budget away from the weakest ad group.", "Leave bids until last."],
    here: (c) => { const t = tracked(c); return t?.conversions ? `${last(c)}: ${rm(t.cost / t.clicks)} a click ÷ ${pct(t.conversions / t.clicks, 1)} converting = ${rm(t.cost / t.conversions)}.` : null; },
    related: ["negatives", "landing-page", "lower-cpc", "one-change"], lesson: "gads-optimise",
  },
  {
    id: "lower-cpc", topic: "Reading results", q: "How do I get cheaper clicks?", also: "reduce cpc lower cost expensive clicks",
    a: ["**Improve relevance first.** Use the words people search for in your headlines, and send them to the matching page. Better quality usually lowers the price.", "Then look for more specific keywords with less competition. Lowering your bid also works, but you'll show less often."],
    here: (c) => { const t = c.run?.totals; return t?.clicks ? `${last(c)} you paid ${rm(t.cost / t.clicks)} a click. The typical price is ${rm(clickMaths(c.sc).typical)}.` : null; },
    related: ["quality-score", "cpc", "click-worth"], lesson: "gads-quality",
  },
  {
    id: "clicks-no-conversions", topic: "Reading results", q: "Why am I getting clicks but no conversions?", also: "zero conversions no sales no leads clicks not converting",
    a: ["Check these in order:", "**1. Tracking:** is it on? **2. Search terms:** are they looking to buy, or for jobs, free files or information? **3. Page:** does it repeat what the ad promised? **4. Enough clicks?** If 3% normally convert, 20 clicks with no result is just chance."],
    here: (c) => { const m = clickMaths(c.sc); return `Here about ${pct(m.rate, 1)} of good clicks convert, so expect roughly one ${unit(c)} in every ${num(1 / m.rate)} clicks.`; },
    related: ["tracking", "landing-page", "keyword-vs-search-term", "enough-data"], lesson: "gads-optimise",
  },
  {
    id: "no-clicks", topic: "Reading results", q: "Why is my ad not showing?", also: "no impressions no clicks nothing not spending underspend budget not used",
    a: ["Usually one of these: your bid or target is too low, your keywords are too narrow, a negative blocks your own keywords, or your ad and page don't match the search.", "On a real account, also check that the ad has been approved and that billing is set up."],
    here: (c) => (c.run ? `${last(c)} you spent ${rm(c.run.totals.cost)} of RM${num(c.run.used.budget)} and lost ${pct(c.run.lostToRank, 0)} of possible showings to rank.` : null),
    related: ["target-too-low", "impression-share", "negatives-too-many"], lesson: "gads-optimise",
  },
  {
    id: "enough-data", topic: "Reading results", q: "How long before I can judge the results?", also: "wait how many clicks conversions data learning period time weeks chance luck significance",
    a: [`**Give it a month and at least ${ENOUGH_CONVERSIONS} conversions.** With small numbers, chance moves the result a lot: 7 one month and 13 the next can be the same campaign.`, "Automated bidding also needs time to settle after a big change, so avoid judging it in the first few days."],
    here: (c) => { const t = tracked(c); return t ? `${last(c)} you had ${num(t.conversions)} conversions, ${t.conversions >= ENOUGH_CONVERSIONS ? "enough for a first judgement" : "so part of the result is chance"}.` : null; },
    related: ["one-change", "when-target", "clicks-no-conversions"], lesson: "gads-optimise",
  },
  {
    id: "one-change", topic: "Reading results", q: "Why should I change only one thing at a time?", also: "optimise optimize next steps change several test after launch what next",
    a: ["**So you know what caused the difference.** If you change bids, ads and keywords together and CPA falls, you can't tell which one to repeat.", "Write down the change, the reason and what you expect. Blocking clearly wrong searches is the exception: do that any time."],
    email: "The same reason you test a subject line without changing the send time as well.",
    related: ["enough-data", "results-first"], lesson: "gads-optimise",
  },
  {
    id: "increase-budget", topic: "Reading results", q: "When should I increase the budget?", also: "scale spend more grow raise budget",
    a: ["**When CPA is below target and you're losing impressions to budget.** Both matter: the first says it's profitable, the second says there's more to buy.", "Raise it by about 20% at a time, because extra clicks are often a little less efficient than the first ones."],
    here: (c) => { const t = tracked(c); const cpa = t && ratio(t.cost, t.conversions); return cpa && c.run ? `${last(c)}: CPA ${rm(cpa)} against RM${c.sc.targetCpa}, with ${pct(c.run.lostToBudget, 0)} lost to budget.` : null; },
    related: ["impression-share", "budget", "good-cpa"], lesson: "gads-optimise",
  },
];

/** Questions for each place in the simulator, most likely first. */
export const PLACE_QUESTIONS = {
  pick: ["real-money", "target-cpa", "value", "own-numbers", "seo-vs-ads", "conversion"],
  0: ["target-cpa", "break-even-roas", "value", "margin", "conversion", "own-numbers"],
  1: ["budget", "forecast", "objective", "daily-budget", "cpc", "own-numbers"],
  2: ["which-keywords", "match-types", "ad-group", "how-many-keywords", "cpc", "keyword-research"],
  3: ["negatives", "negatives-too-many", "keyword-vs-search-term", "match-types"],
  4: ["headlines", "landing-page", "ad-strength", "quality-score", "ctr"],
  5: ["bidding-strategy", "click-worth", "when-target", "target-too-low", "max-cpc", "target-roas"],
  6: ["tracking", "networks", "location", "daily-budget"],
  7: ["enough-data", "results-first", "one-change", "real-money"],
  results: ["results-first", "good-cpa", "impression-share", "cpa-too-high", "roas", "ctr", "clicks-no-conversions", "enough-data"],
} satisfies Record<string | number, string[]>;
export type Place = keyof typeof PLACE_QUESTIONS;

const byId = new Map(QUESTIONS.map((x) => [x.id, x]));
export const getQuestion = (id: string) => byId.get(id)!;
