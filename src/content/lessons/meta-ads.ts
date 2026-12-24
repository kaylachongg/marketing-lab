import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

const tool = { href: "/ads-lab/meta", label: "Practise in the Meta Ads simulator" };

export const metaAdsLessons: Lesson[] = [
  {
    id: "meta-delivery",
    title: "How Meta decides who sees your ad",
    minutes: 11,
    level: "Foundation",
    skill: "meta-ads",
    summary: "Search captures demand that exists. Meta creates and shapes it. That changes everything about how you plan.",
    objectives: ["Explain the Meta ad auction", "Contrast demand capture and demand creation", "Set realistic expectations for each channel"],
    bridge: "Email reaches people who already gave you permission. Meta reaches people who didn't ask to hear from you, so the first second has to earn the next one.",
    body: `## Nobody asked for your ad
On Google, a person types what they want. On Meta, they're watching a friend's holiday video. Your ad competes with everything else in the feed, so the creative does much of the work that keywords do in search.

## The auction
For each opportunity, Meta compares ads by **total value**, made up of:
- your **bid**, which is usually set automatically
- the **estimated action rate**, meaning how likely this person is to do what you optimised for
- **ad quality**, based on feedback and signals such as clickbait or people hiding the ad

An ad that people respond to costs less to deliver. Two advertisers with the same budget and audience can pay very different CPMs.

## What this means in practice
| | Google Search | Meta |
| Person's state | Looking for an answer | Browsing |
| Main lever | Keywords and intent | Creative and the optimisation event |
| You pay per | Click | Impression |
| Strong at | Capturing existing demand | Reaching people before they search |
| Weak at | New product categories nobody searches for | Urgent needs, such as a burst pipe |

> Because you pay for impressions, a weak creative makes everything after it more expensive. At RM15 CPM, a 0.5% CTR gives a RM3.00 click. A 1.5% CTR gives a RM1.00 click from the same audience.`,
    practice: {
      title: "Search or Meta first?",
      prompt: "With a limited budget, where would you start?",
      categories: ["Google Search", "Meta Ads"],
      items: [
        ["24-hour locksmith in Petaling Jaya", 0, "Urgent, and people actively search for it."],
        ["A new batik-inspired activewear brand", 1, "Visual, and nobody is searching for a brand they don't know."],
        ["E-invoicing software just before a compliance deadline", 0, "The deadline creates active searching."],
        ["A subscription box of regional kuih", 1, "An impulse idea that needs to be seen."],
      ],
    },
    quiz: [
      q("Which is NOT part of Meta's total value?", ["Bid", "Estimated action rate", "Ad quality", "Keyword match type"], 3, "Meta has no keyword match types in its auction."),
      q("CPM is RM20 and link CTR is 1%. What's the cost per link click?", ["RM0.20", "RM2.00", "RM20.00", "RM5.00"], 1, "1,000 impressions cost RM20 and give 10 clicks, so RM2.00 each."),
      q("Why does creative matter more on Meta than on Search?", ["Meta ads are cheaper", "People aren't already looking, so the ad has to create interest", "Search ads can't use text", "Meta charges per click"], 1, "There's no query doing the targeting for you."),
    ],
    tool,
  },
  {
    id: "meta-objectives",
    title: "Objectives and optimisation events",
    minutes: 11,
    level: "Foundation",
    skill: "meta-ads",
    summary: "Meta finds people who do the thing you ask for, so ask for the right thing.",
    objectives: ["Choose among the six objectives", "Pick an event with enough volume", "Recognise cheap but useless results"],
    body: `## Six objectives
| Objective | Finds people likely to | Typical use |
| Awareness | Remember or see the ad | Launches, broad reach |
| Traffic | Click a link | Content, low-commitment visits |
| Engagement | Message, watch or react | Messaging conversations, video views |
| Leads | Submit details | Quotes, consultations, B2B |
| App promotion | Install or use an app | Mobile apps |
| Sales | Buy or take a valuable action | E-commerce |

## The most common mistake
"We want sales, but traffic is cheaper, so we'll run Traffic." You'll get cheap clicks from people who habitually click and rarely buy. The system did exactly what you asked.

| | Traffic objective | Sales objective |
| Spend | RM1,000 | RM1,000 |
| Link clicks | 1,400 | 600 |
| Purchases | 3 | 15 |
| Cost per purchase | RM333 | RM67 |

These figures are illustrative, but the pattern is one you should expect.

## Choose the deepest event you can feed
Optimising for purchases is ideal. If you only get a couple a week, the system has little to learn from. Then consider an earlier step, such as add to cart or initiate checkout, and move down as volume grows.

## Leads: form or website?
Instant forms open inside the app, so they're easy and often cheaper. They can also bring weaker leads because the details are pre-filled. Adding a qualifying question or a review step raises the cost and usually the quality. Judge by **cost per qualified lead** from your CRM.`,
    practice: {
      title: "Choose the objective",
      prompt: "Pick the best objective for each brief.",
      categories: ["Awareness", "Leads", "Sales", "Engagement"],
      items: [
        ["Skincare store with 80 online orders a week wants more", 2, "Clear purchase goal with enough data."],
        ["Property developer wants viewing appointments", 1, "The sale happens offline, so capture details."],
        ["National snack brand launching a new flavour in supermarkets", 0, "There's no online action to optimise for."],
        ["Bakery that takes custom orders through WhatsApp", 3, "Message conversations sit under Engagement (also available for Leads and Sales)."],
      ],
    },
    quiz: [
      q("Your store wants purchases. Which objective do you choose?", ["Traffic, because clicks are cheaper", "Awareness", "Sales", "Engagement"], 2, "Ask for the outcome you want."),
      q("You get two purchases a week. What's a sensible adjustment?", ["Optimise for an earlier event such as add to cart", "Switch to Awareness", "Create ten ad sets", "Stop tracking purchases"], 0, "More frequent events give the system something to learn from."),
      q("Instant form leads cost half as much, but 5% qualify instead of 25%. Which is better?", ["Instant form", "Website form", "The same", "You can't tell"], 1, "Half the price but a fifth of the quality: website leads cost less per qualified lead."),
    ],
    tool,
  },
  {
    id: "meta-audiences",
    title: "Audiences and placements",
    minutes: 12,
    level: "Intermediate",
    skill: "meta-ads",
    summary: "When to give Meta room to explore, when to use your own data, and what control you still have over placements.",
    objectives: ["Choose between broad, interest, lookalike and custom audiences", "Avoid audiences that are too small", "Use the placement controls that still exist"],
    bridge: "Your segmentation skills transfer directly. A clean list of high-value customers is one of the best assets you can bring to Meta, and most advertisers upload a messy one.",
    body: `## Four kinds of audience
| Audience | Built from | Best for | Watch out for |
| Advantage+ audience | Meta's system, with your suggestions | Prospecting with conversion data | Little visibility into who it found |
| Detailed targeting | Interests and behaviours | New accounts, niche ideas | Overlap, and interests that sound right but aren't |
| Lookalike | People similar to a source list | Scaling from good customers | Only as good as the source list |
| Custom | Your site visitors, customers, engagers | Retargeting, exclusions | Small, so it saturates quickly |

## Use your CRM properly
Uploading every contact tells Meta "find more people like anyone who ever gave us an email". Upload customers with two or more purchases or the highest lifetime value. Also **exclude** existing customers from prospecting, or you'll pay to acquire people you already have. You need permission to use customer data this way, so check your privacy notice and the PDPA first.

## Size matters
A RM100-a-day budget into 8,000 people will show the same ad to the same person many times within days. The simulator lets you feel this: narrow the audience and watch frequency climb.

## Placements in late 2026
Meta has been removing manual placement selection from ad sets. According to trade reports, it's gone for engagement, leads, app promotion and sales campaigns, while awareness and traffic campaigns could still use it. What remains:
- **Account-level exclusions**, which fully block a surface for an objective
- **Value rules**, which raise or lower your bid for a placement (by up to 90% down)
- **Asset customisation**, so each placement gets the right crop

This rollout is recent and gradual. Check what your own account shows.

> Give Meta creative in both 4:5 or 1:1 and 9:16. A landscape image squeezed into Stories wastes the placement whatever your targeting says.`,
    practice: {
      title: "Pick the audience",
      prompt: "Which audience fits each task?",
      categories: ["Custom audience", "Lookalike", "Broad / Advantage+"],
      items: [
        ["Remind people who left items in their cart this week", 0, "You know exactly who they are."],
        ["Find new buyers who resemble your top 1,000 customers", 1, "That's what a value-based source list is for."],
        ["Established store, 200 purchases a week, wants to scale", 2, "Strong conversion data lets the system explore."],
        ["Exclude existing subscribers from an acquisition campaign", 0, "Custom audiences also work as exclusions."],
      ],
    },
    quiz: [
      q("Which source makes the best lookalike?", ["All newsletter subscribers", "Everyone who visited the site", "Repeat customers with high lifetime value", "Competition entrants"], 2, "The system copies the pattern in the list, so give it your best customers."),
      q("Frequency reaches 7 in five days. What's the likely cause?", ["The audience is too small for the budget", "The objective is wrong", "CPM is too low", "Too many placements"], 0, "The same few people are seeing the ad repeatedly."),
      q("You want to stop a Sales campaign showing on Audience Network entirely. What works?", ["A −90% value rule", "An account-level placement exclusion", "A smaller budget", "Uploading only video"], 1, "A value rule only lowers the bid. The placement stays eligible."),
    ],
    tool,
  },
  {
    id: "meta-creative",
    title: "Creative strategy and testing",
    minutes: 13,
    level: "Intermediate",
    skill: "meta-ads",
    summary: "Test different ideas, not different button colours.",
    objectives: ["Build a set of distinct creative angles", "Read hook rate, CTR and conversion rate together", "Refresh before fatigue sets in"],
    body: `## Angles before formats
An angle is the *reason to care*. A skincare brand selling a sunscreen could try:
- **Problem:** "White cast in every photo?"
- **Demonstration:** half a face with, half without
- **Proof:** a real customer after 30 days
- **Comparison:** what changes against a typical drugstore option
- **Offer:** "Free travel size this week"

These are five different ads. Five background colours on one image is one ad.

## Structure of a short video
| Seconds | Job |
| 0–3 | Stop the scroll: movement, a face, a problem or a surprising result |
| 3–10 | Show the product solving it |
| 10–20 | Proof or detail |
| Last 3 | One clear action |

Add captions, because many people watch without sound. Show the product early rather than ending with a logo reveal.

## Diagnose with three numbers
| Hook rate | CTR | Conversion rate | Reading |
| Low | Low | – | The opening fails. Change the first three seconds |
| High | Low | – | Interesting but not persuasive. Sharpen the offer |
| High | High | Low | The page doesn't match the ad, or the ad over-promises |

Hook rate is commonly calculated as 3-second video plays divided by impressions. Meta doesn't show it as a default column, so you create it as a custom metric.

## Fatigue
Rising frequency with falling CTR and rising CPA means people have seen enough. Changing the budget won't fix it. New angles will.

> Never invent testimonials or results. Health, finance and beauty claims are reviewed closely by the platforms and by Malaysian regulators.`,
    practice: {
      title: "New angle or just a variation?",
      prompt: "Your control ad says “Breathable activewear for hot weather”. Classify each new test.",
      categories: ["New angle", "Minor variation"],
      items: [
        ["Same line with a green background", 1, "The idea hasn't changed."],
        ["A customer describes training at noon in Ipoh", 0, "This uses proof and a story."],
        ["“Breathable activewear for humid weather”", 1, "One word different."],
        ["Side-by-side sweat test against cotton", 0, "Demonstration gives a new reason to believe."],
      ],
    },
    quiz: [
      q("Hook rate is high, CTR is high, conversion rate is low. Where do you look?", ["The first three seconds", "The landing page and promise match", "The audience size", "CPM"], 1, "The ad did its job. The drop is after the click."),
      q("What signals creative fatigue?", ["Falling frequency", "Rising frequency with falling CTR", "Rising CTR", "Falling CPM"], 1, "The same people see it more and respond less."),
      q("Which set is the best test?", ["Five button colours", "One video in three lengths", "Problem, demonstration and customer proof", "Three fonts"], 2, "Different angles can produce meaningfully different results."),
    ],
    tool,
  },
  {
    id: "meta-budget-learning",
    title: "Budgets and the learning phase",
    minutes: 11,
    level: "Intermediate",
    skill: "meta-ads",
    summary: "Do the budget arithmetic before you decide how many ad sets to run.",
    objectives: ["Calculate the budget needed to exit learning", "Choose campaign or ad set budgets", "Scale without restarting learning"],
    body: `## The learning phase
A new or heavily edited ad set starts in **learning**. Results are unstable while the system explores. The usual guide is about **50 optimisation events in a week** for an ad set to exit. If it can't get there, it may show "Learning limited".

## Do the arithmetic first
Budget needed per ad set per week ≈ 50 × expected cost per event.

With RM3,000 for a month, you have about RM700 a week:
- At RM60 per purchase, one ad set needs RM3,000 *a week*. You can't exit learning on purchases.
- At RM12 per add to cart, one ad set needs RM600 a week. **One** ad set can.
- Four ad sets would each get RM175 a week, and none would learn.

So a RM3,000 plan is usually one or two ad sets with several creatives, not a grid of ten.

## Where to put the budget
| Option | How it works | Use when |
| Advantage+ campaign budget | Meta moves money to the best ad sets | Ad sets share a goal and you trust the data |
| Ad set budget | You fix each amount | You need a protected test or a retargeting floor |

## Scaling
- Increase by around 20% at a time, then wait a few days.
- Large changes to budget, audience, creative or optimisation event can restart learning.
- If results hold at a higher budget, continue. If CPA rises sharply, you've reached the edge of the audience or the creative.

> "Learning limited" isn't a failure notice. If CPA is on target, carry on. If it isn't, combine ad sets, choose an earlier event or raise the budget.`,
    quiz: [
      q("Cost per lead is about RM20. Roughly what weekly budget does one ad set need to exit learning?", ["RM100", "RM1,000", "RM5,000", "RM200"], 1, "50 events × RM20 = RM1,000."),
      q("You have RM600 a week and leads cost RM15. How many ad sets is realistic?", ["One", "Three", "Six", "Ten"], 0, "One ad set needs about RM750, so even one is a stretch."),
      q("CPA is on target but the ad set says “Learning limited”. What do you do?", ["Pause it immediately", "Duplicate it five times", "Leave it running and monitor", "Change the audience daily"], 2, "The status is a caution about data volume. Results matter more."),
    ],
    tool,
  },
  {
    id: "meta-measurement",
    title: "Measuring Meta results honestly",
    minutes: 12,
    level: "Advanced",
    skill: "meta-ads",
    summary: "Why Ads Manager, GA4 and your sales report never agree, and what to tell your manager.",
    objectives: ["Read attribution settings", "Explain gaps between platforms", "Design a simple incrementality check"],
    body: `## What the default setting counts
For website conversions, the usual default credits a conversion that happens within:
- **7 days of a click-through**, meaning a click on the ad's link
- **1 day of an engage-through**, such as a like, save, share or an engaged video view
- **1 day of a view-through**, where the person saw the ad and did nothing

In March 2026 Meta narrowed "click-through" to link clicks and moved other interactions to engage-through. If you compare numbers across that date, compare the same definitions.

## Why the reports disagree
| Report | Credits Meta when | Tends to |
| Ads Manager | Someone clicked, engaged or viewed within the window | Over-credit Meta |
| GA4 | The visit can be tied to a Meta click on that browser | Under-credit Meta |
| Your order system | Never, it only knows the order happened | Be right on totals |

None is "wrong". They answer different questions. If Google says 60 sales, Meta says 55 and you only had 80 orders, both platforms are claiming some of the same customers.

## Give leadership a stable number
Use **blended ROAS**, also called MER: total revenue divided by total ad spend. It can't be double counted. Use platform numbers to compare ads *within* a platform.

## Ask the causal question
Attribution shows who touched a sale. It doesn't show whether the ad caused it. Options from simple to strong:
- Pause in one region and compare it with a similar region.
- Ask "How did you hear about us?" after purchase.
- Run a platform conversion lift test if you're eligible.

> Retargeting nearly always has the best reported ROAS and often the weakest incremental effect, because many of those people were about to buy.`,
    practice: {
      title: "Which number answers the question?",
      prompt: "Choose the best source.",
      categories: ["Ads Manager", "Blended ROAS", "Lift or geo test"],
      items: [
        ["Which of these four videos should get more budget?", 0, "Comparing ads within one platform is what it's best at."],
        ["Is our total marketing spend paying back?", 1, "Total revenue over total spend avoids double counting."],
        ["Would these customers have bought without the ads?", 2, "Only an experiment answers a causal question."],
      ],
    },
    quiz: [
      q("Google claims 60 sales and Meta 55, but there were 80 orders. Why?", ["Tracking must be broken", "Both platforms credited some of the same orders", "35 orders were cancelled", "GA4 is delayed"], 1, "Each platform credits itself without knowing about the other."),
      q("Revenue is RM90,000 and total ad spend is RM22,500. What's blended ROAS?", ["2.5x", "4x", "0.25x", "9x"], 1, "90,000 ÷ 22,500 = 4x."),
      q("Someone saves your ad, then buys the same day without clicking the link. How is that credited by default?", ["Click-through", "Engage-through", "Not at all", "Organic"], 1, "Non-link interactions fall under engage-through with a 1-day window."),
    ],
    tool,
  },
];
