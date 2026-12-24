import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

export const coreLessons: Lesson[] = [
  // Foundations & strategy
  {
    id: "strat-positioning", title: "Positioning that guides decisions", minutes: 10, level: "Intermediate", skill: "strategy",
    summary: "Choose who you're for and what you replace, before you write a word of copy.",
    objectives: ["Name the real alternative", "Write a positioning statement", "Test whether it's distinctive"],
    bridge: "You segment lists already. Positioning is choosing which segment the *whole business* is built around.",
    body: `## Start with the alternative
Customers compare you with what they'd do otherwise. For accounting software aimed at small firms, the main competitor often isn't another product. It's a spreadsheet and a part-time bookkeeper.

## Five questions
- What would customers do if we didn't exist?
- What can we do that the alternative can't?
- What's that worth to them?
- Who cares about that most?
- What category helps them understand us?

## Worked example
For **Malaysian firms with 5 to 30 staff** who manage invoices in **spreadsheets**, BukuPro is **e-invoicing software** that **submits compliant invoices from WhatsApp**, so owners **avoid rejected invoices without hiring**.

## Test it
Swap in a competitor's name. If the sentence is still true, it isn't positioning. Then ask what you'd now *stop* doing. Good positioning rules out some customers, features and channels.`,
    quiz: [
      q("What's the best test of a positioning statement?", ["It sounds inspiring", "It stops being true with a competitor's name in it", "It's under ten words", "Everyone agrees with it"], 1, "If anyone could say it, it doesn't separate you."),
      q("A small firm uses spreadsheets today. Who's your real competitor?", ["The market leader", "The spreadsheet", "Nobody", "A consultant"], 1, "That's what you have to be better than."),
    ],
  },
  {
    id: "strat-planning", title: "From business goal to marketing plan", minutes: 11, level: "Intermediate", skill: "strategy",
    summary: "Work backwards from revenue so that every activity has a number and a reason.",
    objectives: ["Break a revenue goal into a funnel", "Choose the constraint to attack", "Write a one-page plan"],
    body: `## Work backwards
Goal: RM600,000 of new annual revenue. Average customer: RM6,000 a year.

| Step | Rate | Needed |
| New customers | – | 100 |
| Sales calls | 25% close | 400 |
| Qualified leads | 50% book | 800 |
| Leads | 40% qualify | 2,000 |

Now the discussion is practical. Can we get 2,000 leads? If each costs RM60, that's RM120,000, or RM1,200 per customer.

## Find the cheapest lever
Moving the close rate from 25% to 33% cuts the leads needed from 2,000 to about 1,500, which saves roughly RM29,000. It may be cheaper to improve sales follow-up than to buy more leads. You can do that with lifecycle marketing.

## One-page plan
- **Objective:** one number and a date
- **Audience and position:** who, and why us
- **Constraint:** the step that limits growth now
- **Three bets:** what we'll do, cost and expected result
- **Not doing:** what we considered and dropped
- **Review:** when we'll stop or increase each bet`,
    quiz: [
      q("Goal is 50 customers. Close rate 20%, and 50% of leads become calls. How many leads?", ["250", "500", "100", "1,000"], 1, "50 ÷ 0.2 = 250 calls, and 250 ÷ 0.5 = 500 leads."),
      q("Why include a “not doing” list?", ["To fill the page", "It makes trade-offs visible and protects focus", "Finance requires it", "To assign blame"], 1, "Strategy is choosing."),
    ],
  },
  {
    id: "strat-research", title: "Customer research you can finish in two weeks", minutes: 9, level: "Foundation", skill: "strategy",
    summary: "Ten good conversations beat a 60-question survey.",
    objectives: ["Recruit the right people", "Ask about past behaviour", "Turn interviews into decisions"],
    body: `## Who to talk to
Speak to 8 to 12 people: recent buyers, people who nearly bought, and people who left. Recent buyers remember what happened. Your CRM can find all three groups in minutes.

## Ask about the past
| Avoid | Ask instead |
| Would you use this? | Tell me about the last time you dealt with this |
| How much would you pay? | What do you spend on it today? |
| Do you like our brand? | What else did you look at, and why did you drop it? |

People are poor at predicting themselves and good at describing what they did.

## Make sense of it
Write one line per observation. Group by **trigger** (what started the search), **anxiety** (what nearly stopped them) and **outcome** (what they wanted). Keep the exact words, because they'll become your headlines.

## Finish with a decision
"Six of ten started looking after a rejected invoice. We'll test that trigger in search and Meta this month."`,
    quiz: [
      q("Which question gives the most reliable answer?", ["Would you buy this?", "How did you solve this last time?", "Do you like our ads?", "Rate your interest from 1 to 10"], 1, "Past behaviour is better evidence than intentions."),
      q("Which three groups should you interview?", ["Friends, family and staff", "Recent buyers, near-buyers and people who left", "Only happy customers", "Only non-customers"], 1, "Together they show why people choose, hesitate and leave."),
    ],
  },
  // Brand
  {
    id: "brand-platform", title: "Building a usable brand platform", minutes: 9, level: "Intermediate", skill: "brand",
    summary: "A short document that helps someone else make an on-brand decision without you.",
    objectives: ["Define promise, proof and personality", "Write voice guidance with examples", "Identify distinctive assets"],
    body: `## Keep it to what people use
| Part | Question | Example (kopi brand) |
| Promise | What can people count on? | Proper kopitiam coffee, wherever you are |
| Proof | Why believe it? | Roasted with margarine and sugar in Ipoh since 1978 |
| Personality | How do we act? | Straight-talking, warm, a little cheeky |
| Distinctive assets | What makes us recognisable? | Green enamel cup, "Ngam ngam" sign-off |

## Voice needs examples
"Friendly and professional" helps nobody. Show the edges:
- **We say:** "Your order's late. That's on us. Here's RM5 back."
- **We don't say:** "We apologise for any inconvenience caused."

## Protect distinctive assets
Colours, shapes, sounds and characters help people recognise you in half a second. Teams get bored of them long before customers notice them. Change them rarely.

## Test
Cover the logo on your last ten posts. Could a customer tell that they're yours?`,
    quiz: [
      q("What makes voice guidelines useful?", ["Adjectives", "Side-by-side examples of what you do and don't say", "Length", "A mood board"], 1, "Examples remove interpretation."),
      q("The team is tired of the brand colour. What do you do?", ["Refresh it yearly", "Keep it unless customers show a problem", "Hold a vote", "Use more colours"], 1, "Recognition takes years to build, and the team sees it far more than customers do."),
    ],
  },
  {
    id: "brand-measure", title: "Measuring brand without pretending", minutes: 9, level: "Advanced", skill: "brand",
    summary: "Track signals that move slowly, and explain why they matter to someone who wants leads.",
    objectives: ["Choose practical brand metrics", "Balance brand and activation", "Explain brand value commercially"],
    body: `## Practical metrics
| Metric | Source | Notes |
| Branded search volume | Search Console, Google Trends | Free and hard to fake |
| Direct traffic trend | GA4 | Noisy, so watch the direction |
| Unprompted awareness | Survey twice a year | Ask before showing a list |
| Share of search | Trends for you and competitors | A useful proxy for market interest |

## Two jobs, two clocks
**Activation** harvests people who are ready now, and pays back in days. **Brand** reaches people who'll be ready later, and pays back over months or years. Most people in your market aren't buying today.

Cut brand spending and this quarter often looks *better*. Next year, acquisition gets more expensive because fewer people know you.

## How to say it to finance
"Branded search is up 22% on last year. Those visitors convert at 6%, against 1.5% for others, and cost us less. Brand work is lowering future acquisition cost."

Link it to money, name the time frame and admit what you can't prove.`,
    quiz: [
      q("Which is a practical, low-cost brand signal?", ["Likes on one post", "Branded search trend", "Number of posts", "Logo size"], 1, "It shows people looking for you by name."),
      q("Brand spend is cut and this quarter's profit rises. What's the risk?", ["None", "Acquisition may cost more later", "Rankings drop immediately", "Email stops working"], 1, "The effects arrive on different clocks."),
    ],
  },
  // Content
  {
    id: "content-brief", title: "Content briefs that produce good work", minutes: 8, level: "Foundation", skill: "content-strategy",
    summary: "Prevent three rounds of edits with one page of thinking.",
    objectives: ["Write a complete brief", "Define a single reader and job", "Give useful feedback"],
    body: `## The brief
| Field | Example |
| Reader | Finance manager at a 40-person distributor |
| Situation | Just had an e-invoice rejected |
| After reading, they will | Know the five common errors and check theirs |
| Our angle | Based on 2,000 rejected invoices we've processed |
| Must include | Screenshots, error codes, checklist |
| Search terms | e-invoice rejected, e-invoice error codes |
| Next step | Free invoice checker |
| Done when | A manager can fix an error without calling support |

The **angle** is the field most briefs miss. It answers why this piece should exist when ten others already do.

## Distribution is part of the brief
Decide before writing: which email segment gets it, which post introduces it, which sales conversation uses it and which pages link to it. If nobody can name two routes to a reader, delay the piece.

## Feedback
Comment on the goal, not on taste. "The reader won't know which error they have until paragraph six. Can the checklist come first?" helps. "Doesn't feel right" doesn't.`,
    quiz: [
      q("Which field explains why the piece should exist?", ["Word count", "Angle", "Deadline", "Font"], 1, "It states what's different from what's already published."),
      q("When should distribution be planned?", ["After publishing", "In the brief", "When traffic is low", "Quarterly"], 1, "Content without a route to readers is wasted."),
    ],
  },
  {
    id: "content-copy", title: "Persuasive copy for cold audiences", minutes: 10, level: "Intermediate", skill: "copywriting",
    summary: "Your subscribers know you. Strangers don't. Adjust the copy to how aware the reader is.",
    objectives: ["Match copy to awareness", "Lead with the reader's problem", "Edit for clarity"],
    bridge: "In email, your name in the From field does a lot of persuading. In a cold ad you start with no trust, so proof has to come earlier.",
    body: `## Five levels of awareness
| Reader | Lead with | Channel |
| Unaware | A story or surprising fact | Meta, video |
| Problem aware | The problem, in their words | Meta, guides |
| Solution aware | How your approach differs | Search, comparison pages |
| Product aware | Proof and objections | Retargeting, sales page |
| Most aware | The offer | Email, brand search |

"20% off this week" works for the last group and means nothing to the first.

## Rewrite in three passes
**Draft:** "Our innovative cloud-based platform leverages automation to streamline your invoicing."
- **Whose problem?** "You're fixing rejected invoices at 9 pm."
- **What changes?** "BukuPro checks each one before it's sent."
- **Why believe it?** "It has caught 2,000 errors for firms like yours."

## Quick edit list
- Cut the first sentence. The second is often the real opening.
- Replace adjectives with facts.
- Read it aloud, and rewrite anywhere you stumble.
- One action per piece.`,
    practice: {
      title: "Match the message to awareness", prompt: "Which reader is each line written for?", categories: ["Problem aware", "Solution aware", "Most aware"],
      items: [
        ["“Invoice rejected again? You're not alone.”", 0, "It names the problem, not the product."],
        ["“Why WhatsApp invoicing beats a desktop system for small teams”", 1, "It compares approaches."],
        ["“Your 20% renewal discount ends Friday”", 2, "They already know and use you."],
      ],
    },
    quiz: [
      q("A cold Meta audience has never heard of you. What do you lead with?", ["A discount code", "Their problem or a striking demonstration", "Company history", "Feature list"], 1, "They need a reason to care before an offer means anything."),
      q("Which edit usually helps the most?", ["Adding adjectives", "Replacing adjectives with facts", "Making it longer", "Adding exclamation marks"], 1, "Facts are believable. Adjectives aren't."),
    ],
  },
  // CRM: advanced, because this is Kayla's existing depth
  {
    id: "crm-lifecycle-map", title: "Lifecycle as a growth system", minutes: 9, level: "Advanced", skill: "lifecycle",
    summary: "Reframe the work you already do in the language that growth and performance teams use.",
    objectives: ["Link lifecycle programmes to revenue levers", "Use CRM data to improve acquisition", "Spot gaps between teams"],
    bridge: "This one assumes your experience. There's no explanation of what a welcome series is.",
    body: `## Your programmes in growth terms
| You call it | A growth team calls it | The metric they'll ask about |
| Welcome series | Activation | Share reaching first value in 7 days |
| Post-purchase flow | Second-order rate | 60-day repeat rate |
| Win-back | Resurrection | Reactivated customers and margin after discount |
| Lead nurture | Pipeline acceleration | Days to opportunity |

Open rate rarely appears. Lead with the business metric in interviews and reports.

## Your unfair advantage in acquisition
Most performance marketers can't do these. You can:
- Build a **value-based seed list** for Meta lookalikes from lifetime value.
- **Suppress** existing customers and open opportunities from prospecting.
- Send **qualified-lead stages** back to Google Ads as offline conversions.
- Find the source that brings customers who *stay*, not just customers who buy.

## A project that proves it
Compare 12-month value by first acquisition source. It's common to find that the channel with the cheapest customers has the weakest retention. That finding changes budgets, and it needs both skill sets.`,
    quiz: [
      q("Which metric best describes a welcome series to a growth team?", ["Open rate", "Share of new users reaching first value", "Emails sent", "Unsubscribes"], 1, "Activation is the business outcome."),
      q("Which CRM contribution improves Smart Bidding the most?", ["Sending more newsletters", "Importing qualified-lead stages as offline conversions", "A new template", "A larger list"], 1, "It teaches bidding what a good lead looks like."),
    ],
  },
  {
    id: "crm-retention-math", title: "Cohorts, retention and lifetime value", minutes: 11, level: "Advanced", skill: "lifecycle",
    summary: "The analysis layer that turns lifecycle execution into strategy.",
    objectives: ["Read a cohort table", "Calculate LTV on gross profit", "Use LTV:CAC sensibly"],
    body: `## Read a cohort table
Share of each month's new customers who ordered again:

| Joined | Month 1 | Month 2 | Month 3 |
| Jan | 22% | 14% | 11% |
| Feb | 23% | 15% | 11% |
| Mar | 31% | 21% | 17% |

Read **down** a column to see whether newer customers behave better. March improved by 8 points. What changed? If the new onboarding flow launched on 1 March, that's encouraging evidence, though a promotion could explain it too.

## LTV on profit, not revenue
12-month LTV = orders per customer × average order × **gross margin**.
2.4 × RM150 × 45% = **RM162**

If acquisition costs RM60, LTV:CAC is 2.7. Using revenue instead (RM360) would show 6.0 and lead you to overspend.

## Payback matters as well
A ratio of 4 over three years can still run a small business out of cash. Ask how many months of gross profit repay the cost of acquisition.

> Predicted lifetime value over five years for a two-year-old company is a guess. Prefer observed 6 or 12-month value.`,
    quiz: [
      q("3 orders a year, RM100 each, 40% margin. What's 12-month LTV on profit?", ["RM300", "RM120", "RM40", "RM75"], 1, "3 × 100 × 0.4 = RM120."),
      q("How do you see whether newer cohorts retain better?", ["Read across a row", "Read down a column", "Sum the table", "Take the average"], 1, "It compares cohorts at the same age."),
    ],
  },
  {
    id: "crm-incrementality", title: "Holdouts: proving what CRM really adds", minutes: 9, level: "Advanced", skill: "lifecycle",
    summary: "Replace “email-attributed revenue” with a number a CFO will accept.",
    objectives: ["Design a holdout", "Calculate incremental revenue", "Present an uncomfortable result"],
    body: `## Why attributed revenue overstates
You email your most loyal customers. Many would have bought anyway. Attribution gives the email all the credit.

## Run a holdout
Randomly keep 10% of eligible contacts out of the programme. Compare **revenue per contact**, not per open or click.

| | Contacts | Revenue | Per contact |
| Received | 45,000 | RM405,000 | RM9.00 |
| Holdout | 5,000 | RM39,000 | RM7.80 |

Lift is RM1.20 per contact. Incremental revenue is 45,000 × 1.20 = **RM54,000**. The platform may have claimed RM210,000.

## Do it properly
- Randomise. Don't use unsubscribed or inactive people as the control.
- Fix the duration first, and cover at least one buying cycle.
- Check the difference is larger than normal variation.

## Presenting it
RM54,000 looks worse than RM210,000. It's also true, and it lets you compare CRM fairly with paid media. A marketer who brings this unprompted is trusted with larger budgets.`,
    quiz: [
      q("Received: RM5.00 per contact. Holdout: RM4.50. 20,000 received. What's the incremental revenue?", ["RM100,000", "RM10,000", "RM90,000", "RM5,000"], 1, "RM0.50 × 20,000 = RM10,000."),
      q("Who should be in the holdout?", ["Unsubscribed contacts", "A random sample of eligible contacts", "Inactive contacts", "New contacts"], 1, "Only random assignment makes the groups comparable."),
    ],
  },
  // Growth, ecommerce, product
  {
    id: "growth-model", title: "Growth models and loops", minutes: 10, level: "Intermediate", skill: "growth",
    summary: "Understand how one group of customers leads to the next.",
    objectives: ["Map an activation, retention and referral model", "Distinguish funnels from loops", "Find the limiting step"],
    body: `## Funnel or loop
A **funnel** needs new input every month. A **loop** feeds itself: an output becomes the next input.

| Loop | How it works | Example |
| Content | Users create pages that attract searchers | Reviews and recipes |
| Referral | Customers invite others | RM10 for both people |
| Paid | Profit from customers pays for more ads | Works while payback is short |
| Collaboration | Using the product exposes it to others | Sending an e-invoice with your branding |

## Find the constraint
An app gets 10,000 installs, 2,000 activate and 300 stay after a month. Doubling installs gives 600 retained users at double the cost. Raising activation from 20% to 35% gives 525 at no media cost, and improves every future campaign.

## Growth marketer or channel marketer?
A channel marketer asks "How do I lower CPA?" A growth marketer asks "Is acquisition the problem at all?" Your lifecycle background already covers activation and retention, which many acquisition specialists lack.`,
    practice: {
      title: "Funnel or loop?", prompt: "Classify each mechanism.", categories: ["Loop", "One-way funnel"],
      items: [
        ["Customers' public reviews rank in search and bring new customers", 0, "The output becomes the next input."],
        ["A one-off trade show booth", 1, "It stops when the event ends."],
        ["Each invoice sent shows “Made with BukuPro”", 0, "Usage creates exposure."],
        ["A billboard on Federal Highway", 1, "It needs new money each month."],
      ],
    },
    quiz: [
      q("What defines a growth loop?", ["It uses paid ads", "Its output becomes its next input", "It has five steps", "It goes viral"], 1, "It compounds rather than resetting."),
      q("Installs are high and activation is 15%. What do you improve first?", ["Ad budget", "Onboarding", "App icon", "PR"], 1, "More installs would leak from the same hole."),
    ],
  },
  {
    id: "growth-cro", title: "Conversion rate optimisation", minutes: 12, level: "Intermediate", skill: "cro",
    summary: "Research first, then prioritise, then test. Guessing at button colours isn't CRO.",
    objectives: ["Collect evidence", "Prioritise ideas", "Improve a landing page systematically"],
    bridge: "You already optimise emails with evidence. CRO applies the same loop to pages, with more moving parts and slower feedback.",
    body: `## The process
- **Research:** analytics, recordings, surveys and support tickets
- **Hypothesis:** because we saw X, changing Y should improve Z
- **Prioritise:** impact, confidence, effort
- **Test or ship:** test when you have the traffic, otherwise ship and monitor
- **Record:** what you learned, including failures

## Landing page check
| Question | Common problem |
| Is it clear in 5 seconds what this is and who it's for? | A clever headline |
| Does it match the ad? | Generic homepage |
| Is there one obvious action? | Five buttons |
| Are worries answered near the button? | Price, delivery and returns hidden |
| Is there believable proof? | Vague logos |
| Is it easy on a phone? | 14-field form |

## Prioritise with ICE
| Idea | Impact | Confidence | Ease | Average |
| Show delivery fee earlier | 8 | 8 | 7 | 7.7 |
| Cut form from 12 to 5 fields | 7 | 8 | 8 | 7.7 |
| Rebuild the homepage | 8 | 3 | 2 | 4.3 |
| Change button colour | 2 | 2 | 10 | 4.7 |

The scores are opinions, so use them to structure an argument and not to end it.

> Higher conversion isn't always better. Hiding the price may raise leads and waste your sales team's time. Check quality further down.`,
    practice: {
      title: "Evidence or opinion?", prompt: "Is there enough behind each idea?", categories: ["Evidence-based", "Opinion"],
      items: [
        ["31 of 80 exit surveys mention unclear delivery costs", 0, "Customers told you directly."],
        ["The CEO prefers a blue button", 1, "It's a preference without data."],
        ["Recordings show repeated taps on an image that isn't a link", 0, "Observed behaviour."],
        ["A competitor just added a video", 1, "You don't know whether it works for them."],
      ],
    },
    quiz: [
      q("What should come before testing ideas?", ["A redesign", "Research into why people don't convert", "Button colours", "More traffic"], 1, "Tests are only as good as the insight behind them."),
      q("Leads rise 40% after you hide pricing, but sales stay flat. What's the verdict?", ["A success", "Not an improvement: more low-quality leads", "Test failed technically", "Raise the budget"], 1, "Judge changes by their effect on revenue."),
    ],
    tool: { href: "/analytics/ab-test", label: "Open the A/B test calculator" },
  },
  {
    id: "growth-ecom", title: "E-commerce economics and merchandising", minutes: 10, level: "Intermediate", skill: "ecommerce",
    summary: "The levers behind online revenue, on your own store and on marketplaces.",
    objectives: ["Use the revenue equation", "Calculate contribution per order", "Weigh marketplaces against your own store"],
    body: `## The revenue equation
Revenue = visitors × conversion rate × average order value × purchase frequency.

A 10% gain in each lifts revenue by 46%, because they multiply. The last two are close to your lifecycle skills.

## Contribution per order
| Item | RM |
| Order value | 120 |
| Product cost | –48 |
| Payment and packaging | –7 |
| Delivery subsidy | –8 |
| Ad cost | –30 |
| **Contribution** | **27** |

A 20% discount removes RM24. Contribution falls from RM27 to RM3, so orders would need to rise nine times to earn the same money.

## Marketplace or own store?
| | Marketplace | Own store |
| Demand | Already there | You create it |
| Fees | Commission and campaign costs | Payment and platform costs |
| Customer data | Limited | Yours |
| Brand control | Low | High |

Many Malaysian brands use both: marketplaces to be discovered, their own store for loyalty, bundles and data.`,
    quiz: [
      q("Contribution is RM27 on a RM120 order. What does a 20% discount leave?", ["RM21.60", "RM3", "RM24", "RM7"], 1, "RM120 × 20% = RM24 off the contribution."),
      q("What's the main strategic cost of selling only on marketplaces?", ["Delivery time", "Limited customer data and relationship", "Too much traffic", "Photo size"], 1, "You can't build a lifecycle programme without the data."),
    ],
  },
  // MarTech
  {
    id: "mt-stack", title: "Designing a marketing stack", minutes: 9, level: "Intermediate", skill: "martech-ops",
    summary: "Choose tools by the job and the data flow, not by the feature list.",
    objectives: ["Map systems and their owners", "Define a source of truth", "Evaluate a tool"],
    bridge: "You've worked across six platforms. This gives you a way to explain that experience as architecture and not as a list of logos.",
    body: `## Draw the flow
| Layer | Job | Examples |
| Collect | Capture behaviour | GTM, forms, server events |
| Store | Keep the record | CRM, warehouse |
| Decide | Segment and score | CRM, CDP |
| Act | Send and advertise | Email platform, ad platforms |
| Measure | Report | GA4, BI tool |

For each piece of data, name **one source of truth**. If the CRM owns email consent, no other tool may overwrite it.

## Evaluate a tool
- What job does it do that current tools can't?
- Who'll own it, and how many hours a week will it take?
- How does data get in and *out*?
- What's the full cost, including contacts, seats, setup and training?
- What do we switch off if we buy it?

## Integration questions that catch problems
- Is the sync one-way or two-way?
- How often does it run, and what happens when it fails?
- Which field identifies the same person in both systems?`,
    quiz: [
      q("Why define one source of truth per field?", ["To reduce cost", "To stop systems overwriting each other", "To speed up email", "Vendors require it"], 1, "Conflicting updates silently corrupt data."),
      q("Which cost is most often missed when buying a tool?", ["The licence", "The time to own and run it", "Tax", "The logo"], 1, "Unowned tools become shelfware."),
    ],
  },
  {
    id: "mt-data", title: "Data quality and first-party data", minutes: 9, level: "Intermediate", skill: "martech-ops",
    summary: "Better targeting starts with cleaner fields, clear consent and server-side signals.",
    objectives: ["Audit data quality", "Plan first-party data for ads", "Explain server-side tracking simply"],
    body: `## Four quality checks
| Check | Question | Example |
| Complete | How many records have it? | Phone: 41% |
| Valid | Is it in the right format? | "KL", "Kuala Lumpur", "WP KL" |
| Unique | How many duplicates? | 6% share an email |
| Fresh | When was it last confirmed? | Job titles from 2021 |

Fix it at the point of entry. A dropdown on the form is worth more than a cleaning project every year.

## First-party data in advertising
With permission, customer lists can power exclusions, retargeting, lookalikes and better conversion matching. Lists are normally hashed before upload, so readable emails aren't shared. Hashing isn't consent, though: you still need a lawful basis.

## Server-side tracking
With a browser pixel, the visitor's browser sends the event. Ad blockers, browser limits and closed tabs can stop it. With **server-side** tracking, such as Meta's Conversions API, your server sends it. Most setups use both, with a shared event ID so that each purchase counts once.

> It improves measurement of people who agreed to it. It isn't a way around someone's refusal.`,
    quiz: [
      q("Browser and server both send the same purchase. What prevents double counting?", ["Hashing", "A shared event ID", "A cookie banner", "Two pixels"], 1, "The platform uses the ID to remove the duplicate."),
      q("Does hashing emails remove the need for consent?", ["Yes", "No", "Only for Google", "Only under 1,000 contacts"], 1, "Hashing protects data in transfer but doesn't grant permission."),
    ],
  },
  // Commercial
  {
    id: "com-unit-economics", title: "Unit economics for marketers", minutes: 10, level: "Intermediate", skill: "commercial",
    summary: "Know what you can afford to pay for a customer, and be able to defend it.",
    objectives: ["Calculate CAC, margin and payback", "Set a maximum CPA", "Challenge a discount"],
    body: `## Four numbers
| Number | Formula | Example |
| Gross profit per customer | price × margin | RM1,200 × 60% = RM720 |
| CAC | all acquisition cost ÷ new customers | RM36,000 ÷ 120 = RM300 |
| Ratio | gross profit ÷ CAC | 2.4 |
| Payback | CAC ÷ monthly gross profit | 300 ÷ 60 = 5 months |

**All** acquisition cost includes agency fees, tools and salaries, not only media. Media-only CAC flatters you.

## Set a maximum
If the business wants payback within six months, and a customer brings RM60 of gross profit a month, the most you can pay is **RM360**. With a 20% lead-to-customer rate, that's RM72 per lead.

## The marginal question
Average CPA hides the cost of the *last* customers. Spend goes from RM10,000 to RM15,000, and customers from 100 to 120. Average CAC moves from RM100 to RM125, which looks fine. But the extra 20 customers cost **RM250 each**.`,
    quiz: [
      q("Spend rises by RM4,000 and brings 10 more customers. What's the marginal CAC?", ["RM400", "RM40", "RM4,000", "RM100"], 0, "4,000 ÷ 10 = RM400 for each extra customer."),
      q("Which CAC is the most honest?", ["Media only", "Media, fees, tools and salaries", "Google only", "Last month's"], 1, "It reflects what winning a customer really costs."),
    ],
  },
  {
    id: "com-budget", title: "Building and defending a budget", minutes: 9, level: "Intermediate", skill: "commercial",
    summary: "Ask for money the way a finance partner would like to be asked.",
    objectives: ["Build a budget from goals", "Present scenarios", "Plan for bad outcomes"],
    body: `## Build from the goal
Avoid "last year plus 10%". Start with the target, work backwards through the funnel and attach a cost to each step.

## Offer three scenarios
| | Lean | Plan | Stretch |
| Budget | RM60,000 | RM100,000 | RM150,000 |
| New customers | 220 | 340 | 450 |
| CAC | RM273 | RM294 | RM333 |
| Main risk | Slow learning | Creative capacity | Rising marginal cost |

Now the conversation is about which trade-off to accept, not about whether marketing deserves money.

## Split it sensibly
A common starting point is roughly 70% on proven activity, 20% on scaling promising work and 10% on experiments. Adjust it to your situation.

## Agree the stop rule first
"If cost per qualified lead is still above RM150 after RM6,000, we'll pause and move the money to search." Agreeing in advance removes the drama and builds credibility.`,
    quiz: [
      q("Why present three scenarios?", ["It looks thorough", "It turns yes-or-no into a choice of trade-offs", "Finance requires three", "To hide risk"], 1, "Decision makers can weigh cost against outcome."),
      q("When should you agree the stop rule?", ["After poor results", "Before spending", "At year end", "Never"], 1, "It's easier to be objective before you're invested."),
    ],
  },
  // Leadership
  {
    id: "lead-stakeholders", title: "Influencing stakeholders", minutes: 9, level: "Intermediate", skill: "leadership",
    summary: "Get to a decision with sales, finance and product, without authority over any of them.",
    objectives: ["Understand each stakeholder's incentive", "Structure a recommendation", "Handle “just boost the post”"],
    body: `## Know what they're measured on
| Stakeholder | Worried about | Useful language |
| Sales | Quota, lead quality | "Leads that match last quarter's wins" |
| Finance | Predictability | "Payback in five months, with a stop rule" |
| Product | Roadmap, support load | "Expected sign-ups per week" |
| Founder | Growth, reputation | "What we'll know by Friday" |

## Recommendation in four lines
- **Recommend:** move RM5,000 from display to search.
- **Because:** search brings qualified leads at RM120, and display at RM410.
- **Risk:** we'll lose some reach. We'll watch branded search.
- **Need:** your approval by Wednesday.

## When someone asks for a tactic
"Can you just boost this post?" Don't refuse and don't simply comply. Ask: "What would you like it to achieve?" If they want enquiries, offer the option that produces enquiries, with the cost of each.

## Disagree usefully
"I see it differently. Here's the evidence that would change my mind." It keeps the discussion on the facts.`,
    quiz: [
      q("What does finance usually want to hear?", ["Reach figures", "Payback, risk and a stop rule", "Creative concepts", "Follower growth"], 1, "Predictability is their job."),
      q("A founder asks you to boost a post. What's the best first response?", ["Do it", "Refuse", "Ask what outcome they want", "Forward it to the agency"], 2, "The outcome tells you which tactic fits."),
    ],
  },
  {
    id: "lead-team", title: "Leading projects, agencies and people", minutes: 9, level: "Intermediate", skill: "leadership",
    summary: "Set direction, delegate outcomes and hold agencies to account fairly.",
    objectives: ["Delegate an outcome", "Run an agency relationship", "Use a simple rhythm"],
    body: `## Delegate the outcome
**Task:** "Make four videos."
**Outcome:** "We need two new angles that beat a 1.2% CTR by month end. You've RM2,000 and three customer interviews. Check with me before we make any claims."

The second gives purpose, limits and freedom.

## Working with an agency
- Own your accounts and data. The ad accounts, GA4 and pixel should belong to your business.
- Brief with margins and customer quality, not only CPA.
- Ask what they tested, learned and would do next.
- Agree a review after 90 days, with criteria set at the start.

**Warning signs:** reports without recommendations, reluctance to give you account access, only good news.

## A simple rhythm
| When | Purpose |
| Weekly, 30 minutes | Numbers, blockers, next actions |
| Monthly | What worked, what to stop |
| Quarterly | Strategy, budget, skills |

## Feedback
Describe what happened, the effect and the next step. "The report went out without the lead quality data, so sales challenged it in the meeting. Next time, let's add it to the checklist."`,
    quiz: [
      q("Who should own the ad accounts when you use an agency?", ["The agency", "Your business", "The platform", "A freelancer"], 1, "Otherwise you lose your history when you part ways."),
      q("Which is outcome-based delegation?", ["“Make four videos”", "“Find two angles that beat a 1.2% CTR by month end”", "“Work harder on video”", "“Copy the competitor”"], 1, "It defines success and leaves room for judgement."),
    ],
  },
];
