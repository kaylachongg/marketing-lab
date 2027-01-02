import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

const tool = { href: "/ads-lab/google", label: "Practise in the Google Ads simulator" };

export const googleAdsLessons: Lesson[] = [
  {
    id: "gads-auction",
    title: "How the Google Ads auction works",
    minutes: 12,
    level: "Foundation",
    skill: "google-ads",
    summary: "Why the highest bidder doesn't always win, and what you actually pay for a click.",
    objectives: ["Explain Ad Rank in plain language", "Predict how a change in bid or quality affects position and CPC", "Decide when to raise bids and when to fix relevance"],
    bridge: "Inbox placement is the closest thing you already know. A sender with a poor reputation can't buy their way into the inbox by sending more. In search, a low-quality ad can't cheaply buy its way to the top.",
    body: `## Every search is a new auction
When someone searches, Google collects every eligible ad, scores each one and decides which to show, in what order, and what each advertiser pays. This happens again for every single search, so you don't "own" a position. You win or lose thousands of small contests.

The score is called **Ad Rank**. It combines:
- your bid, meaning the most you're willing to pay for a click
- the quality of your ad and landing page at the moment of the auction
- the context of the search, such as the wording, location, device and time
- the expected impact of your assets, such as sitelinks and callouts
- minimum thresholds you have to clear to show at all

## Worked example
Three accounting software companies bid on "e-invoicing software malaysia". The numbers are simplified, because Google doesn't publish its formula.

| Advertiser | Max bid | Quality (1–10) | Simplified rank | Position |
| BukuPro | RM4.00 | 9 | 36 | 1 |
| LedgerOne | RM6.00 | 5 | 30 | 2 |
| CountIt | RM7.00 | 3 | 21 | 3 |

BukuPro bids the least and wins, because its ad and page answer the search better. It also pays less than its RM4.00 maximum. You generally pay only what's needed to hold your position against the advertiser below you.

> If a campaign is expensive, the instinct is to change the bid. Check relevance first. Better quality lowers cost and raises position together, while a higher bid only does the second.

## Reading it as a decision
- **Low position, good quality:** the bid is probably the constraint.
- **Low position, poor quality:** fix the ad-to-search match or the landing page before spending more.
- **High position, poor conversion rate:** the auction isn't the problem. Look at intent, the offer and the page.`,
    practice: {
      title: "Bid, relevance or landing page?",
      prompt: "Sort each situation by the first thing you'd fix.",
      categories: ["Raise the bid", "Improve ad relevance", "Fix the landing page"],
      items: [
        ["Quality is 8/10, conversions are profitable, but you miss 60% of impressions due to rank", 0, "Quality is strong and the clicks make money, so paying more for each is justified."],
        ["Your ad says “Business software”; people search “payroll software for SMEs”", 1, "The ad doesn't echo the need, so expected click-through and relevance suffer."],
        ["CTR is 9% but 95% of visitors leave a page that takes 7 seconds to load", 2, "People want the offer. The page is losing them."],
        ["One ad group holds 40 keywords on five different topics sharing one ad", 1, "One ad can't be relevant to five topics. Split the ad group."],
      ],
    },
    quiz: [
      q("Two advertisers bid RM3 and RM5. The RM3 advertiser shows first. What's the most likely reason?", ["Google rotates positions evenly", "The RM3 ad has higher quality for that search", "The RM5 advertiser has a larger budget", "Lower bids get priority"], 1, "Ad Rank combines bid with quality and context, so a stronger ad can beat a higher bid."),
      q("Your max CPC is RM6. What will you usually pay?", ["Exactly RM6", "RM6 plus service tax", "Up to RM6, and often less", "An average of all bids"], 2, "The maximum is a ceiling. You generally pay what's needed to clear the competitor below you."),
      q("What should you check first when CPC is high and quality is 3/10?", ["Relevance of keywords, ads and page", "Adding more budget", "Adding search partners", "Running at night only"], 0, "Low quality makes each click cost more. Extra budget just buys more overpriced clicks."),
    ],
    tool,
  },
  {
    id: "gads-structure",
    title: "Account and campaign structure",
    minutes: 11,
    level: "Foundation",
    skill: "google-ads",
    summary: "What belongs in a campaign, what belongs in an ad group, and how structure controls spending.",
    objectives: ["Choose what to separate into campaigns", "Group keywords by intent", "Spot structures that hide performance"],
    bridge: "Think of a campaign as an automation programme with its own rules and budget, and an ad group as a segment inside it that gets its own message.",
    body: `## Three levels, three jobs
| Level | What you control here | Split it when |
| Account | Billing, conversion tracking, shared negative lists | You have separate legal entities or currencies |
| Campaign | Budget, locations, language, bidding, networks | Something needs its own budget, target or location |
| Ad group | Keywords, ads, landing page | The searcher wants something different |

## Start with themes, not keywords
List the different *needs* people have, then make one ad group per need. For an accounting software company:
- **E-invoicing:** "e-invoice software", "lhdn e-invoice system" → page about e-invoicing
- **SME accounting:** "accounting software for small business" → product overview
- **Payroll:** "payroll software malaysia" → payroll page

If you can write one ad that fits every keyword in the group, the group is tight enough. If you can't, split it.

## Common splits worth making
- **Brand and non-brand** in separate campaigns. Brand searches convert well because the person already knows you. Mixed together, they make weak non-brand activity look healthy.
- **Different margins or targets.** A RM40 product and a RM4,000 service shouldn't share a target CPA.

## Splits that hurt
Automated bidding learns from conversions. Ten campaigns with three conversions each give it very little to learn from. A consolidated campaign with 30 conversions is usually a better start on a small budget.

> A good test: for every split, say out loud what you'd *do differently* because of it. If the answer is nothing, merge it.`,
    practice: {
      title: "Campaign or ad group?",
      prompt: "Where should each difference be handled?",
      categories: ["Separate campaign", "Separate ad group", "Keep together"],
      items: [
        ["Brand searches and generic searches", 0, "They need different budgets and expectations."],
        ["“Payroll software” and “e-invoicing software”, same target and region", 1, "Same settings, different need, so they need different ads and pages."],
        ["“payroll software malaysia” and “malaysia payroll system”", 2, "Same need, same ad, same page."],
        ["Penang gets RM1,000 a month and Klang Valley gets RM5,000", 0, "Budgets live at campaign level."],
      ],
    },
    quiz: [
      q("Which setting is controlled at campaign level?", ["Headlines", "Keywords", "Daily budget", "Final URL"], 2, "Budget, location, language and bidding sit on the campaign."),
      q("Why separate brand from non-brand?", ["Google requires it", "Strong brand results can hide weak non-brand results", "Brand clicks aren't charged", "It increases search volume"], 1, "Blended averages hide which part is working."),
      q("You have RM3,000 a month. What structure is the most sensible start?", ["12 campaigns, one per keyword", "One campaign with a few tight ad groups", "One ad group with every keyword", "A campaign for each Malaysian state"], 1, "It keeps messages relevant while giving bidding enough data."),
    ],
    tool,
  },
  {
    id: "gads-keywords",
    title: "Match types and negative keywords",
    minutes: 14,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Keywords are what you target. Search terms are what people typed. You pay for the second.",
    objectives: ["Predict which searches each match type can reach", "Use the search terms report to find waste", "Write negatives without blocking good traffic"],
    bridge: "Match types are like segment rules. Exact match is a tight filter, broad match is a loose one, and negatives are your suppression list.",
    body: `## The three match types
| Type | How you write it | Can show for |
| Exact | [payroll software] | Searches with the same meaning, including close variants |
| Phrase | "payroll software" | Searches that include the meaning of the phrase |
| Broad | payroll software | Searches related to the keyword, even without the same words |

Exact match isn't literal any more. Close variants, such as plurals, misspellings and reordered words with the same meaning, can also match.

## Broad match depends on your bidding
Broad match reaches the most searches, including ones you wouldn't think of. It makes most sense with conversion-based bidding, reliable conversion tracking and regular search term reviews. Without those, it mostly finds expensive ways to be irrelevant.

> **AI Max for Search** is an optional layer that you switch on for an existing Search campaign. It adds broader search term matching plus text customisation and final URL expansion. You can turn search term matching off for individual ad groups. Learn the three match types first so you can judge what it adds.

## Negatives: your suppression list
Negative keywords use match types too, but they behave differently: **negatives don't cover synonyms or plurals**. If you exclude "job", you still need to exclude "jobs" and "career". Misspellings are the one variant Google handles for you.

| Negative | Blocks | Doesn't block |
| free (broad) | free payroll software | payroll software trial |
| "payroll course" (phrase) | payroll course online | course for payroll |
| [payroll] (exact) | payroll | payroll software |

## A weekly routine
- Sort search terms by cost.
- Terms with real spend, no conversions and wrong intent become negatives.
- Terms that convert but aren't keywords become exact match keywords.
- Terms with right intent and little data stay. Three clicks isn't evidence.`,
    practice: {
      title: "Clean up a search terms report",
      prompt: "You sell payroll software to Malaysian SMEs. Decide what to do with each search term.",
      categories: ["Add as negative", "Add as exact keyword", "Leave and watch"],
      items: [
        ["payroll executive salary malaysia: 41 clicks, RM98, 0 conversions", 0, "A job seeker's search. Wrong intent, real cost."],
        ["payroll software with leave management: 28 clicks, RM92, 4 conversions", 1, "Proven and specific. Add it so you control its bid and ad."],
        ["best payroll system for restaurants: 3 clicks, RM10, 0 conversions", 2, "Right intent, but three clicks proves nothing."],
        ["payroll excel template free download: 37 clicks, RM71, 0 conversions", 0, "They want a free file, not software."],
        ["hr and payroll software malaysia price: 19 clicks, RM70, 3 conversions", 1, "High intent and already converting."],
      ],
    },
    quiz: [
      q("You add “course” as a broad match negative. Will “payroll courses online” be blocked?", ["Yes, negatives cover plurals", "No, negatives don't include plurals", "Only on mobile", "Only with phrase match"], 1, "Add singular and plural forms separately."),
      q("Which condition matters most before relying on broad match?", ["At least 15 headlines", "Search partners on", "Accurate conversion tracking with conversion-based bidding", "A high daily budget"], 2, "Broad match needs a reliable signal of which searches are worth paying for."),
      q("A term has 4 clicks and no conversions. Your normal conversion rate is 5%. What do you do?", ["Add it as a negative", "Pause the ad group", "Double its bid", "Wait for more data if the intent is right"], 3, "At 5%, you'd expect a conversion about every 20 clicks. Four clicks tells you nothing."),
    ],
    tool,
  },
  {
    id: "gads-rsa",
    title: "Writing responsive search ads",
    minutes: 12,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Write a set of parts that make sense in any order, and make each one earn its place.",
    objectives: ["Write headlines and descriptions within the limits", "Cover need, proof, offer and action", "Know when to pin and what it costs"],
    bridge: "You've written subject lines for years. This is the same craft with tighter limits, and the reader has just told you exactly what they want.",
    body: `## The format
A responsive search ad takes up to **15 headlines of 30 characters** and up to **4 descriptions of 90 characters**. Google assembles a few of them for each search. You don't control the combination, so every part has to stand on its own.

## Write in jobs, not variations
Fifteen versions of "Best Accounting Software" give Google one idea. Cover different jobs:

| Job | Example headline | Characters |
| Match the search | E-Invoicing Software Malaysia | 29 |
| Benefit | Send E-Invoices in Seconds | 26 |
| Proof | Used by 4,000 Malaysian SMEs | 28 |
| Offer | Free for Your First 30 Days | 27 |
| Handle an objection | Setup Help in BM & English | 26 |
| Action | Book a 15-Minute Demo | 21 |

Only use proof you can back up. An invented customer count is a policy problem and a trust problem.

## Descriptions finish the argument
> Create, send and store e-invoices in one place. Start free, no credit card needed.

One sentence on what it does, one on why it's easy to try.

## Pinning
You can pin a headline to a position, for example when a legal line must always show. Each pin reduces the combinations available, so pin only when there's a reason, and pin two or three options to the same slot if you can.

## Ad strength is a checklist, not a result
Ad strength rates how varied and complete your assets are. It doesn't measure sales. An "Average" ad with a clear offer can beat an "Excellent" one. Judge ads on conversions and cost.`,
    practice: {
      title: "What job does this headline do?",
      prompt: "Sort the headlines. A strong ad has at least one from each group.",
      categories: ["Matches the search", "Proof", "Offer or action"],
      items: [
        ["Aircon Servicing Klang Valley", 0, "It repeats the service and the place."],
        ["4.8 Stars from 1,200 Reviews", 1, "Specific, checkable evidence."],
        ["Book Today, Serviced Tomorrow", 2, "A clear action with a reason to act."],
        ["RM20 Off Your First Service", 2, "An offer."],
        ["Certified Technicians Since 2011", 1, "Credentials reduce risk. Note it's 32 characters, so it needs trimming before use."],
        ["Aircon Not Cold? Get It Fixed", 0, "It mirrors the problem behind the search."],
      ],
    },
    quiz: [
      q("What's the headline character limit?", ["25", "30", "60", "90"], 1, "30 characters for headlines and 90 for descriptions."),
      q("Ad strength is “Excellent” but the ad has no conversions. What does the rating tell you?", ["The ad is working", "Tracking is broken", "The assets are varied and complete, nothing more", "Google will give it more budget"], 2, "It's a rating of inputs, not performance."),
      q("When is pinning justified?", ["Always, for consistency", "When a legal disclaimer must show", "When you want lower CPC", "Never"], 1, "Pin for a genuine requirement, because it limits combinations."),
    ],
    tool,
  },
  {
    id: "gads-quality",
    title: "Quality Score and landing pages",
    minutes: 10,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Use Quality Score as a diagnostic to find out which part of the chain is weak.",
    objectives: ["Read the three Quality Score components", "Choose the right fix for each", "Match landing pages to search intent"],
    body: `## Three components, three fixes
Quality Score is a 1 to 10 diagnostic shown for each keyword. It's a summary and isn't itself used in the auction. Each component is rated above average, average or below average.

| Component | The question | Typical fix |
| Expected CTR | Will people click this ad for this search? | Stronger headline, clearer offer |
| Ad relevance | Does the ad match what they meant? | Tighter ad groups |
| Landing page experience | Is the page useful, fast and clear? | Matching page, faster load, clearer next step |

## Message match
The strongest landing page fix is usually to send people to a different page. Someone who searches "e-invoicing software" and lands on a homepage about "smart business solutions" has to start again.

Check these four things above the fold on a phone:
- The headline repeats the promise in the ad.
- The offer in the ad is visible.
- There's one obvious next step.
- There's a reason to trust you.

## Prioritise by money, not by score
A keyword with a score of 4 and RM12 of spend isn't urgent. A keyword with a score of 5 and RM1,800 of spend is. Sort by cost, then look at the weakest component.

> Don't chase 10/10. Competitor names and very broad topics naturally score low. If a low-scoring keyword converts within target, keep it.`,
    quiz: [
      q("Ad relevance is below average and the other two are fine. What do you do?", ["Speed up the page", "Raise bids", "Split the ad group so ads match the keywords", "Add negatives for competitors"], 2, "Ad relevance asks one thing: does the ad match what the person searched for? It's low when one ad has to cover keywords about different things. Split them, and each group gets an ad that fits its searches."),
      q("Which keyword do you work on first?", ["Score 3, RM8 spend", "Score 5, RM1,900 spend", "Score 9, RM2,500 spend", "Score 2, no impressions"], 1, "Look for two things together: a lot of spend, and room to improve. RM1,900 is real money, and 5 out of 10 can still go up. Cutting that cost by even a tenth saves RM190."),
      q("A keyword scores 4/10 but its CPA is half your target. What now?", ["Pause it", "Keep it, and improve it if it's easy", "Move it to broad match", "Lower its bid to zero"], 1, "Profit is the goal and the score is only a clue."),
    ],
    tool,
  },
  {
    id: "gads-bidding",
    title: "Choosing a bidding strategy",
    minutes: 13,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Match the strategy to your goal and to how much conversion data you really have.",
    objectives: ["Match strategies to objectives", "Calculate a defensible target CPA and ROAS", "Avoid targets that choke delivery"],
    body: `## Pick by goal and data
| Strategy | Optimises for | Use when |
| Manual CPC | Nothing, you set bids | You need tight control or have no conversion data |
| Maximise clicks | Most clicks for the budget | You need early traffic data |
| Maximise conversions | Most conversions for the budget | Tracking works and you want volume |
| Target CPA | Conversions near a cost | You have a stable history and a known limit |
| Maximise conversion value | Most revenue for the budget | Orders have different values |
| Target ROAS | Revenue near a return | You have values and a stable history |

Google restored **Target CPA** and **Target ROAS** as standalone names for Search in mid-2026. Before that they appeared as optional targets inside the two "Maximise" strategies, so older tutorials will look different. The bidding behaviour didn't change.

## Work out your target from the business
Start with what a customer is worth.

- Average first-year value: RM1,200
- Gross margin: 60%, so RM720 of gross profit
- Lead-to-customer rate: 20%, so each lead is worth RM144 at break-even
- To keep half as profit, your target CPA is about **RM72 per lead**

For e-commerce, break-even ROAS is 1 divided by gross margin. At a 40% margin that's 1 ÷ 0.4 = **2.5x**. Below that, each sale loses money before overheads.

## Set targets near reality
If your actual CPA is RM110, a RM40 target doesn't produce RM40 leads. It mostly stops your ads from entering auctions, and volume collapses. Move in steps of around 10 to 20%, then wait.

> After a major change, give the strategy time before you judge it. Allow at least one or two typical conversion delays. If leads take five days to convert, yesterday's CPA will always look bad.`,
    practice: {
      title: "Match the strategy",
      prompt: "Pick the best starting strategy for each account.",
      categories: ["Maximise clicks", "Maximise conversions", "Target ROAS"],
      items: [
        ["New site, tracking still being tested, needs to learn which searches matter", 0, "Conversion strategies can't learn from data you don't trust yet."],
        ["Lead form tracked, 25 leads last month, spend has been steady, goal is more leads", 1, "Working tracking and a volume goal."],
        ["Online store, 300 orders a month from RM40 to RM900, must stay above 3x", 2, "Plenty of data, varied order values and a clear return threshold."],
      ],
    },
    quiz: [
      q("Gross margin is 25%. What's break-even ROAS?", ["2.5x", "4x", "0.25x", "25x"], 1, "1 ÷ 0.25 = 4. You need RM4 of revenue for each RM1 of ad spend."),
      q("Your CPA is RM110 and you set a target of RM40. What's the likely first effect?", ["Leads arrive at RM40", "Impressions and conversions drop sharply", "CPC doubles", "Nothing changes"], 1, "The system can't find enough auctions that fit, so it stops entering them."),
      q("A lead closes 10% of the time and brings RM900 of gross profit. What's the break-even cost per lead?", ["RM9", "RM900", "RM90", "RM10"], 2, "RM900 × 10% = RM90."),
    ],
    tool,
  },
  {
    id: "gads-tracking",
    title: "Conversion tracking that you can trust",
    minutes: 10,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Automated bidding does exactly what your conversion data tells it to, including when the data is wrong.",
    objectives: ["Choose primary and secondary conversions", "Test that a conversion fires once", "Connect ad leads to CRM outcomes"],
    bridge: "This is where your CRM experience is an advantage. Most advertisers optimise for form fills. You know how to connect a form fill to a qualified lead and a sale.",
    body: `## Decide what counts
Each conversion action is **primary**, used for bidding and shown in the Conversions column, or **secondary**, for observation only. Keep primary actions close to revenue.

| Action | Use as | Why |
| Purchase or paid order | Primary | It's the goal |
| Demo request | Primary | A strong commercial signal |
| Brochure download | Secondary | Easy to get and weakly related to sales |
| Page view of the contact page | Secondary at most | Bidding would buy visitors, not leads |

## Common failures
- **Double counting.** A purchase tag fires again when the customer refreshes the thank-you page. Send a unique order ID so duplicates are ignored.
- **Counting the wrong thing.** The tag fires on button click even if the form shows an error.
- **Wrong count setting.** Use "one" for leads and "every" for purchases.

## Close the loop with your CRM
A form fill is only a proxy. If campaign A brings 50 leads at RM30 and campaign B brings 20 at RM60, A looks better. Now add CRM data:

| | Leads | CPL | Qualified | Cost per qualified lead |
| Campaign A | 50 | RM30 | 5 | RM300 |
| Campaign B | 20 | RM60 | 10 | RM120 |

B is far better. Capture the Google click ID with each lead, store it on the CRM record, and send qualified or closed stages back as offline conversions.

> Before launch: submit a test lead yourself. Check that it appears once in Google Ads, once in GA4 and once in the CRM.`,
    practice: {
      title: "Primary or secondary?",
      prompt: "A B2B software company wants more sales demos. Classify each action.",
      categories: ["Primary", "Secondary", "Don't track as a conversion"],
      items: [
        ["Demo request submitted", 0, "This is the goal."],
        ["Pricing PDF downloaded", 1, "Interesting, but not a commercial commitment."],
        ["Homepage viewed", 2, "Nearly every visitor does this, so it carries no signal."],
        ["CRM stage changed to “Qualified”", 0, "Closer to revenue than the form fill."],
      ],
    },
    quiz: [
      q("Why pass a unique transaction ID?", ["To lower CPC", "To stop the same order being counted twice", "To improve Quality Score", "To enable broad match"], 1, "Repeat fires with the same ID are ignored."),
      q("Campaign A: RM30 per lead, 10% qualify. Campaign B: RM60 per lead, 50% qualify. Which is better per qualified lead?", ["A, at RM30", "A, at RM300", "B, at RM120", "They're equal"], 2, "A costs RM300 per qualified lead and B costs RM120."),
      q("What happens if a contact page view is a primary conversion?", ["Nothing", "Bidding buys people who view the page, not people who enquire", "Ads are disapproved", "Budget doubles"], 1, "The system optimises for the signal you give it."),
    ],
    tool: { href: "/analytics", label: "Explore the analytics tools" },
  },
  {
    id: "gads-optimise",
    title: "Reading results and optimising",
    minutes: 13,
    level: "Advanced",
    skill: "google-ads",
    summary: "A repeatable way to go from a set of numbers to one well-justified change.",
    objectives: ["Diagnose from the metric chain", "Separate budget limits from rank limits", "Change one thing and record why"],
    body: `## Follow the chain
Impressions → clicks → conversions → value. Find the first weak link, because fixing later ones won't help.

| Symptom | Likely cause | First move |
| Few impressions, lost to budget | Daily budget runs out | Add budget if profitable, otherwise narrow targeting |
| Few impressions, lost to rank | Bid or quality too low | Fix quality, then bid |
| Many impressions, low CTR | Ad doesn't match the search | Tighten keywords, rewrite headlines |
| Good CTR, low conversion rate | Wrong intent or weak page | Check search terms, then the page |
| Good conversion rate, high CPA | CPC too high for the value | Lower bids or target, improve quality |

## Worked example
Spend RM3,000, 1,000 clicks, 20 conversions. CPC is RM3.00, conversion rate is 2% and CPA is RM150 against a target of RM100.

There are two ways to reach RM100:
- cut CPC to RM2.00 at the same conversion rate, or
- raise the conversion rate to 3% at the same CPC.

The search terms report shows 300 clicks went to job seekers and students, with no conversions. Remove those and you'd have 700 clicks, RM2,100 of spend and the same 20 conversions: **RM105 CPA** from one set of negatives. Do that before touching bids.

## Change log discipline
Write down the date, the change, the reason and the result you expect. Without this you can't tell your effect from normal variation. Avoid changing bids, ads and keywords on the same day.

> Small numbers swing. With 10 conversions a month, a move to 7 or 13 can easily be chance. Use longer windows before you call it a trend.`,
    practice: {
      title: "Find the weak link",
      prompt: "Match each account to its first move.",
      categories: ["Add negatives", "Rewrite ads", "Fix the landing page", "Increase budget"],
      items: [
        ["CTR 1.1% on tightly matched, high-intent searches", 1, "The right people see it and don't click."],
        ["CPA is 40% under target and 55% of impressions are lost to budget", 3, "Profitable and constrained by money."],
        ["35% of cost is on searches containing “salary”, “course” or “free”", 0, "You're paying for the wrong intent."],
        ["Right searches, CTR 8%, conversion rate 0.4%, form has 14 fields", 2, "The page is where people drop out."],
      ],
    },
    quiz: [
      q("Spend RM2,400, 40 conversions. What's the CPA?", ["RM60", "RM40", "RM96", "RM24"], 0, "2,400 ÷ 40 = RM60."),
      q("CPA is well under target and impressions are lost to budget. What do you do?", ["Lower bids", "Add budget gradually", "Pause weak ads first", "Switch to exact match"], 1, "There is profitable demand you can't currently afford to reach."),
      q("Why avoid making three changes on one day?", ["Google limits edits", "It raises CPC", "You won't know which one caused the result", "It resets Quality Score"], 2, "One change at a time keeps cause and effect readable."),
    ],
    tool,
  },
];
