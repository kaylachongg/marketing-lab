import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

export const analyticsLessons: Lesson[] = [
  {
    id: "an-ga4", title: "GA4: how it thinks", minutes: 12, level: "Foundation", skill: "ga4-gtm",
    summary: "Users, sessions, events and scopes, explained so that the reports stop surprising you.",
    objectives: ["Explain the event-based model", "Choose the right scope for a question", "Know when to use Reports or Explore"],
    bridge: "GA4 is an activity timeline, much like a contact record in HubSpot. Every action is an event attached to a user, and events can carry extra details.",
    body: `## Everything is an event
A page view, a scroll, a form submission and a purchase are all events. Each carries **parameters** that describe it. A {{purchase}} event might carry {{value}}, {{currency}} and {{items}}.

| Term | Meaning |
| User | A person, as best GA4 can tell from a device or login |
| Session | A visit. It ends after 30 minutes of inactivity by default |
| Engaged session | Lasted over 10 seconds, or had a key event, or had two or more page views |
| Key event | An event you've marked as important to the business |

## Scope causes the most confusion
- **User scope:** "First user source" is how someone was *first* acquired.
- **Session scope:** "Session source" is what started *this* visit.
- **Event scope:** which source gets credit for *this* key event.

A person finds you on Instagram in May and returns through an email in June to buy. First user source is Instagram and session source is email. Both are true, so choose the one that fits your question.

## Where to look
| Question | Report |
| Where do new people come from? | User acquisition |
| Which channels drive visits and sales? | Traffic acquisition |
| Which landing pages convert? | Landing page |
| Where do people leave the funnel? | Explore → Funnel exploration |

> "(not set)" and "Unassigned" usually point to missing or inconsistent UTM tags. Fix the tagging and not the report.`,
    practice: {
      title: "Choose the scope", prompt: "Which scope answers each question?", categories: ["User", "Session", "Event"],
      items: [
        ["Which channel first introduced our customers?", 0, "First acquisition is a user-level fact."],
        ["How many visits did yesterday's newsletter drive?", 1, "A visit is a session."],
        ["Which page was the demo form submitted on?", 2, "It's a detail of one event."],
        ["Which campaign starts the most engaged visits?", 1, "Engagement rate is measured per session."],
      ],
    },
    quiz: [
      q("Someone first arrives via Instagram and later buys through an email link. What's the first user source?", ["Email", "Instagram", "Direct", "Both"], 1, "User scope keeps the original source."),
      q("A visit lasts 6 seconds with one page view and a demo request, which is a key event. Is it engaged?", ["No, it's under 10 seconds", "Yes, it had a key event", "Only on mobile", "Only with two pages"], 1, "Any one of the three conditions is enough."),
      q("What usually causes “Unassigned” traffic?", ["Bots", "Inconsistent UTM values", "Slow pages", "Ad blockers"], 1, "GA4 can't map the source and medium to a channel."),
    ],
    tool: { href: "/analytics/dashboard", label: "Open the reporting workbench" },
  },
  {
    id: "an-gtm", title: "Google Tag Manager", minutes: 12, level: "Intermediate", skill: "ga4-gtm",
    summary: "Tags, triggers and variables, plus the testing habits that stop you breaking your own data.",
    objectives: ["Explain tags, triggers and variables", "Plan a form tracking setup", "Test before publishing"],
    bridge: "It's workflow automation. A trigger is the enrolment condition, a tag is the action and variables are the personalisation tokens.",
    body: `## Three building blocks
| Block | Question | Example |
| Tag | What should happen? | Send a GA4 event |
| Trigger | When? | When {{form_submit_success}} occurs |
| Variable | With what details? | The form name |

## The data layer
The data layer is a list where the website leaves information for GTM to read:

{{dataLayer.push({ event: 'generate_lead', form_name: 'demo', lead_value: 144 })}}

Your developer adds this when the form **succeeds**. In GTM you create a trigger for {{generate_lead}}, a variable for {{form_name}}, and a GA4 event tag that uses both. It's more reliable than watching for clicks on a button that might be redesigned next month.

## Test, then publish
- Open **Preview** and use the site as a customer would.
- Check the tag fired once, on the right action.
- Try the failure case: submit an incomplete form. The tag shouldn't fire.
- Check GA4 DebugView for the event and its parameters.
- Publish with a version name like "Add demo lead event – Jan 2027".

## Consent and care
Tags that set marketing or analytics cookies should respect the visitor's consent choice. Never send names, emails or phone numbers to GA4 in plain text. That breaks Google's terms and creates a privacy problem.`,
    practice: {
      title: "Tag, trigger or variable?", prompt: "Classify each item in a GTM container.", categories: ["Tag", "Trigger", "Variable"],
      items: [
        ["Send “generate_lead” to GA4", 0, "It's an action."],
        ["Event equals “purchase”", 1, "It's a condition for when to act."],
        ["Order value read from the data layer", 2, "It's a piece of information."],
        ["Page URL contains /thank-you", 1, "A condition again."],
        ["Meta Pixel base code", 0, "It's code that runs."],
      ],
    },
    quiz: [
      q("Why prefer a data layer event to a button click trigger?", ["It's faster to load", "It fires on success, not just an attempt", "It needs no developer", "It avoids consent"], 1, "A click doesn't mean that the form was accepted."),
      q("What must you never send to GA4?", ["Order value", "A customer's email address in plain text", "Form name", "Currency"], 1, "Personal information isn't allowed."),
      q("What's the last step before publishing?", ["Delete old versions", "Test in Preview, including failure cases", "Add more tags", "Turn off consent"], 1, "Mistakes in tags corrupt data that you can't repair later."),
    ],
  },
  {
    id: "an-events", title: "Events, key events and conversions", minutes: 10, level: "Intermediate", skill: "ga4-gtm",
    summary: "Design a measurement plan before you tag anything.",
    objectives: ["Write a measurement plan", "Name events consistently", "Distinguish key events from Google Ads conversions"],
    body: `## Start from decisions
A measurement plan links each event to a decision. If no decision depends on it, don't track it.

| Business question | Event | Parameters | Key event? |
| Are we getting leads? | generate_lead | form_name, lead_value | Yes |
| Does pricing help? | view_pricing | plan_viewed | No |
| Where do forms fail? | form_error | field_name | No |
| What sells? | purchase | value, currency, items | Yes |

## Naming
- Use Google's recommended event names where one exists, such as {{purchase}}, {{generate_lead}} and {{sign_up}}.
- Use lowercase with underscores. {{Form_Submit}} and {{form_submit}} are different events.
- Put details in parameters. Use {{generate_lead}} with {{form_name}}, not {{demo_form_lead_homepage}}.
- Register a parameter as a custom dimension if you want it in standard reports.

## Two similar words
- A **key event** is an important action, marked in GA4.
- A **conversion** in Google Ads is what bidding uses. You can create conversions from GA4 key events.

They can differ because Ads and Analytics may use different attribution, counting and dates. Expect a gap, know the reason, and pick one for each purpose.

> Three to five key events is plenty for most businesses. If everything is key, nothing is.`,
    practice: {
      title: "Key event or supporting event?", prompt: "For an online furniture store:", categories: ["Key event", "Supporting event", "Don't track"],
      items: [
        ["purchase", 0, "It's the outcome."],
        ["add_to_cart", 1, "Useful for funnel analysis, but not the goal."],
        ["Mouse moved over the logo", 2, "No decision depends on it."],
        ["Showroom visit booked", 0, "A strong commercial action."],
      ],
    },
    quiz: [
      q("Which is the best-designed event?", ["HomepageDemoFormSubmitted", "generate_lead with form_name = demo", "click1", "Lead_Form_Home_Demo_2026"], 1, "It uses a standard name with the details in parameters."),
      q("Why might Google Ads and GA4 show different totals?", ["One is always broken", "Different attribution, counting and dates", "GA4 excludes ads", "Ads counts impressions"], 1, "They answer slightly different questions."),
      q("How many key events suit a typical small business?", ["3 to 5", "30", "Every event", "None"], 0, "A short list keeps attention on what matters."),
    ],
  },
  {
    id: "an-utm", title: "UTM tracking", minutes: 8, level: "Foundation", skill: "ga4-gtm",
    summary: "A naming standard you can enforce, so that channel reports mean something.",
    objectives: ["Use the five main parameters", "Write a naming convention", "Avoid tagging internal links"],
    bridge: "You've probably tagged thousands of email links. The skill to add is governance: one convention shared by every channel and agency.",
    body: `## The parameters
| Parameter | Answers | Example |
| utm_source | Which platform? | facebook |
| utm_medium | What kind of traffic? | paid_social |
| utm_campaign | Which campaign? | 2027_raya_sale |
| utm_content | Which creative or link? | video_testimonial |
| utm_term | Which keyword or audience? | lookalike_vip |

## Rules that prevent mess
- **Lowercase always.** {{Facebook}} and {{facebook}} become two rows.
- **Use mediums GA4 recognises.** {{email}}, {{cpc}}, {{paid_social}} and {{organic_social}} fall into sensible default channels. {{eblast}} doesn't.
- **Use underscores**, not spaces.
- **Never tag internal links.** Tagging a banner on your own homepage overwrites the visitor's real source.
- **Use auto-tagging for Google Ads** and leave the {{gclid}} parameter alone.

## Keep a shared sheet
One row per link: campaign, owner, final URL, each parameter, launch date. A shared builder with dropdowns stops creative spelling. The one in this lab checks these rules for you.`,
    quiz: [
      q("Which medium will GA4 group under Email?", ["eblast", "email", "Newsletter-Jan", "EDM"], 1, "The default channel rules look for recognised values such as “email”."),
      q("What happens if you add UTMs to a homepage banner?", ["Nothing", "The visitor's original source is replaced", "The page is deindexed", "Better tracking"], 1, "You'd lose the channel that really brought the visitor."),
      q("Facebook, facebook and FB appear as three sources. What's the fix?", ["Delete GA4", "A lowercase naming standard", "More campaigns", "Turn off cookies"], 1, "Consistency at creation is the only reliable fix."),
    ],
    tool: { href: "/analytics/utm", label: "Open the UTM builder" },
  },
  {
    id: "an-attribution", title: "Attribution", minutes: 13, level: "Advanced", skill: "attribution",
    summary: "What each model assumes, which ones still exist, and how to use the answer without over-trusting it.",
    objectives: ["Explain common models", "Compare results across models", "Know what attribution can't tell you"],
    bridge: "Email often looks brilliant in last-click reports, because it reaches people who already know you. You may have benefited from that bias.",
    body: `## Same journey, different credit
A customer's path: Meta ad → Google generic search → Email → Google brand search → RM400 order.

| Model | Meta | Generic | Email | Brand |
| Last click | – | – | – | RM400 |
| First click | RM400 | – | – | – |
| Linear | RM100 | RM100 | RM100 | RM100 |

Nothing about the customer changed. Only the rule did.

## What's available now
GA4 offers **data-driven**, **paid and organic last click** and **Google paid channels last click**. First click, linear, time decay and position-based were removed in November 2023. They're still worth understanding, because they show how much a conclusion depends on the rule. The explorer in this lab includes them for that reason.

## Data-driven attribution
It compares paths that converted with those that didn't and shares credit by estimated contribution. It's the usual default, and it's a model you can't fully inspect.

## Three limits
- **It only sees tracked touches.** A friend's recommendation, a podcast or an unconsented visit is invisible.
- **It isn't causation.** Someone who clicks a brand ad may have bought anyway.
- **Platforms mark their own homework.** Add up every platform's claims and you'll often exceed actual orders.

## Use three lenses
| Lens | Good for |
| Attribution | Daily optimisation within channels |
| Experiments | Whether a channel causes sales |
| Blended metrics | Whether the total plan is healthy |

> When someone asks "what's the true ROAS?", answer with a range and the assumption behind each end.`,
    practice: {
      title: "Who does the model favour?", prompt: "Which model gives the most credit?", categories: ["First click", "Last click", "Linear"],
      items: [
        ["A prospecting video that introduces the brand", 0, "It rewards the introduction."],
        ["A brand search just before purchase", 1, "It rewards the final step."],
        ["A nurture email in the middle of a four-touch journey", 2, "Middle touches get nothing in first or last click."],
      ],
    },
    quiz: [
      q("Which model is still available in GA4?", ["Linear", "Time decay", "Data-driven", "Position-based"], 2, "The other three were removed in November 2023."),
      q("Why does last click tend to favour brand search?", ["It costs less", "It's often the final step before purchase", "It has more impressions", "Google prefers it"], 1, "People search the brand once they've already decided."),
      q("Which method best shows whether ads caused sales?", ["Last click", "Data-driven attribution", "A controlled experiment", "Linear"], 2, "Only a comparison with people who weren't exposed answers that."),
    ],
    tool: { href: "/analytics/attribution", label: "Open the attribution explorer" },
  },
  {
    id: "an-metrics", title: "CTR, CPC, CPM, CPA and ROAS", minutes: 10, level: "Foundation", skill: "reporting",
    summary: "The five metrics as one connected chain, so you can calculate any of them from the others.",
    objectives: ["Calculate each metric", "Trace a CPA change to its cause", "Explain ROAS against margin"],
    body: `## The formulas
| Metric | Formula | Tells you |
| CTR | clicks ÷ impressions | Does the ad earn interest? |
| CPC | cost ÷ clicks | What does a visit cost? |
| CPM | cost ÷ impressions × 1,000 | What does attention cost? |
| CVR | conversions ÷ clicks | Does the page persuade? |
| CPA | cost ÷ conversions | What does an outcome cost? |
| ROAS | revenue ÷ cost | What comes back per ringgit? |

## They're connected
- CPC = CPM ÷ (1,000 × CTR)
- CPA = CPC ÷ CVR
- ROAS = average order value ÷ CPA

**Example:** CPM RM16, CTR 1.6%, CVR 2.5%, average order RM180.
- CPC = 16 ÷ 16 = RM1.00
- CPA = 1.00 ÷ 0.025 = RM40
- ROAS = 180 ÷ 40 = 4.5x

If CPA rises to RM60, you now have three suspects: CPM went up, CTR went down, or CVR went down. Check each one.

## ROAS isn't profit
At a 30% margin, a 3x ROAS returns RM0.90 of gross profit for each RM1 spent. That's a loss. Always hold ROAS against break-even (1 ÷ margin).

> Average ratios by recalculating from totals. Two campaigns with CTRs of 10% (100 impressions) and 1% (100,000 impressions) don't average 5.5%. The real figure is about 1.01%.`,
    quiz: [
      q("CPM RM20, CTR 2%. What's CPC?", ["RM1.00", "RM10.00", "RM0.40", "RM4.00"], 0, "20 ÷ (1,000 × 0.02) = RM1.00."),
      q("CPC is RM2 and CVR is 4%. What's CPA?", ["RM8", "RM50", "RM80", "RM0.08"], 1, "2 ÷ 0.04 = RM50."),
      q("Margin is 40% and ROAS is 2.2x. Is it profitable before overheads?", ["Yes", "No", "It breaks even exactly", "You can't tell"], 1, "Break-even is 1 ÷ 0.4 = 2.5x."),
    ],
    tool: { href: "/analytics/calculator", label: "Open the metrics calculator" },
  },
  {
    id: "an-cvr", title: "Conversion rates and funnels", minutes: 10, level: "Intermediate", skill: "cro",
    summary: "Find the step that loses the most money, then find out why.",
    objectives: ["Choose the right denominator", "Locate the costliest drop-off", "Combine numbers with qualitative evidence"],
    body: `## Mind the denominator
"Our conversion rate is 3%" means little until you know: 3% of what? Clicks, sessions or users? Always state both parts.

## Read the funnel
| Step | Users | Continue |
| Product page | 10,000 | – |
| Add to cart | 900 | 9% |
| Checkout | 540 | 60% |
| Payment | 380 | 70% |
| Purchase | 190 | 50% |

The product page has the biggest drop in *numbers*, which is normal because many people are browsing. The last step is the odd one: half the people who chose a payment method didn't finish. That's worth investigating first, because those people were nearly customers.

## Then ask why
Numbers show where. These show why:
- Session recordings of failed payments
- Error logs: is one bank or e-wallet failing?
- A one-question exit survey
- Five usability tests on real phones

## Segment before concluding
A 2.4% average may hide 4.5% on desktop and 1.1% on mobile. New and returning visitors differ too. Never compare rates across periods when the traffic mix changed.

> Fixing the last step from 50% to 65% gives 57 more orders (380 × 15%) with no extra ad spend.`,
    practice: {
      title: "Where or why?", prompt: "Which kind of evidence is it?", categories: ["Shows where", "Shows why"],
      items: [
        ["GA4 funnel exploration", 0, "It locates the drop."],
        ["Five usability tests", 1, "You see and hear the reason."],
        ["Conversion rate by device", 0, "It narrows the location."],
        ["Exit survey: “What stopped you today?”", 1, "Customers tell you."],
      ],
    },
    quiz: [
      q("Checkout 540, purchases 190. What's the checkout-to-purchase rate?", ["19%", "35%", "50%", "28%"], 1, "190 ÷ 540 = 35%."),
      q("Overall CVR fell but mobile and desktop CVR both held steady. Why?", ["A tracking error", "A larger share of traffic is now on the lower-converting device", "Prices rose", "It's impossible"], 1, "The mix changed. This is a form of Simpson's paradox."),
      q("Which drop-off deserves attention first?", ["Always the largest number", "The one that's abnormal and closest to revenue", "Always the first step", "The one that's easiest to change"], 1, "People near the end have already shown intent."),
    ],
  },
  {
    id: "an-reporting", title: "Reporting that leads to action", minutes: 10, level: "Intermediate", skill: "reporting",
    summary: "Go from “here are the numbers” to “here's what we should do”.",
    objectives: ["Structure a one-page report", "Write insights, not descriptions", "Match detail to the audience"],
    bridge: "You already report on campaigns. The step up is recommending a decision and stating how confident you are.",
    body: `## Description or insight?
**Description:** Meta CPA rose 34% to RM67.
**Insight:** Meta CPA rose 34% because our main video has reached the same people six times and its CTR has halved. We recommend launching the two new angles this week and holding the budget. We'd expect CPA to return to about RM50 within two weeks.

An insight has **what changed, why, what to do and what to expect**.

## One-page structure
- **Headline:** the answer in a sentence
- **Scorecard:** three to five numbers against target
- **What changed and why:** two or three points with evidence
- **Decisions needed:** who, what and by when
- **Appendix:** everything else

## Match the audience
| Audience | Cares about | Show |
| Founder or CMO | Growth, profit, risk | Revenue, blended ROAS, decisions |
| Marketing team | What to change | Campaign and creative detail |
| Finance | Spend against plan | Budget, forecast, commitments |

## Be honest about uncertainty
"Leads fell from 12 to 9" isn't a trend. Say "within normal variation" when it is. Report bad results as early and as plainly as good ones, and people will trust you with bigger budgets.`,
    practice: {
      title: "Description or insight?", prompt: "Classify each line from a monthly report.", categories: ["Description", "Insight"],
      items: [
        ["Sessions increased by 12%.", 0, "There's no cause or action."],
        ["Leads fell because the form broke on 9 March. It's fixed, so we expect recovery this week.", 1, "It gives cause, action and expectation."],
        ["Email had the highest ROAS.", 0, "So what? The reader has to guess."],
        ["Move RM2,000 from generic to brand-plus-product terms, which convert at three times the rate.", 1, "It's a clear, evidenced recommendation."],
      ],
    },
    quiz: [
      q("What does an insight need that a description doesn't?", ["A chart", "A reason and a recommended action", "More decimals", "A longer paragraph"], 1, "It should help someone decide."),
      q("Leads moved from 12 to 9 this week. How do you report it?", ["“Leads crashed 25%”", "“Within normal weekly variation, and we're watching it”", "Leave it out", "“Best week ever”"], 1, "Small numbers move a lot by chance."),
      q("What goes first in a report to a founder?", ["Methodology", "The conclusion and the decision needed", "Impressions by day", "Definitions"], 1, "Lead with the answer."),
    ],
    tool: { href: "/analytics/dashboard", label: "Build a report in the workbench" },
  },
  {
    id: "an-data-studio", title: "Looker Studio (now Data Studio)", minutes: 9, level: "Intermediate", skill: "reporting",
    summary: "Plan and build a dashboard that people open twice.",
    objectives: ["Know what the product is called and why it matters", "Plan a dashboard before building", "Avoid common data mistakes"],
    body: `## A name to know
In April 2026 Google brought back the name **Data Studio** for the product that had been called Looker Studio. The free version is Data Studio and the paid one is Data Studio Pro. Looker is a separate enterprise product. Job ads and tutorials still use "Looker Studio", so list both on your CV.

## Plan on paper first
- Who will open it, and how often?
- Which three questions should it answer?
- What will they do differently when a number is red?

If you can't answer the third question, you may not need a dashboard.

## A layout that works
| Row | Content |
| 1 | Date range and channel filters |
| 2 | Three to five scorecards against the previous period or target |
| 3 | One trend over time |
| 4 | One table that explains the trend, sorted by impact |

## Common mistakes
- **Averaging ratios.** Build CTR as a calculated field: {{SUM(clicks) / SUM(impressions)}}, not {{AVG(ctr)}}.
- **Blending without a proper key.** Joining cost and revenue on date alone can duplicate rows and inflate spend. Check totals against the source.
- **Too many charts.** Twenty charts on a page means nobody decided what matters.
- **No definitions.** Add a short note on what each metric counts.`,
    quiz: [
      q("How should CTR be calculated in a dashboard?", ["AVG(ctr)", "SUM(clicks) / SUM(impressions)", "MAX(ctr)", "SUM(ctr)"], 1, "Averaging ratios gives tiny campaigns the same weight as large ones."),
      q("After blending two sources, spend doubles. Why?", ["Currency changed", "The join duplicated rows", "Google raised prices", "The filter is wrong"], 1, "A non-unique join key repeats rows."),
      q("What's the current name of the free product?", ["Looker", "Looker Studio", "Data Studio", "Analytics Studio"], 2, "Google restored the name in April 2026."),
    ],
    tool: { href: "/analytics/dashboard", label: "Practise in the reporting workbench" },
  },
  {
    id: "an-excel-sql", title: "Excel and SQL for marketers", minutes: 14, level: "Intermediate", skill: "reporting",
    summary: "The small set of formulas and queries that covers most marketing questions.",
    objectives: ["Summarise data with SUMIFS and pivot tables", "Write SELECT, WHERE, GROUP BY and HAVING", "Join two tables safely"],
    bridge: "If you've built a segment in Salesforce or HubSpot, you already think in WHERE clauses.",
    body: `## Excel essentials
| Task | Formula |
| Spend for one channel | {{=SUMIFS(D:D, B:B, "Meta")}} |
| Look up a target | {{=XLOOKUP(A2, Targets!A:A, Targets!B:B, "none")}} |
| Avoid divide-by-zero | {{=IFERROR(D2/F2, "")}} |
| Clean text | {{=LOWER(TRIM(A2))}} |

Pivot tables do most reporting without formulas. Add ratios as calculated fields, not averages.

## SQL reads like a sentence
{{SELECT channel, SUM(cost) AS cost, SUM(conversions) AS conversions}}
{{FROM campaigns}}
{{WHERE month = '2026-11'}}
{{GROUP BY channel}}
{{HAVING SUM(conversions) >= 10}}
{{ORDER BY cost DESC;}}

- **WHERE** filters rows before grouping.
- **HAVING** filters groups after.
- Add {{SUM(cost) / SUM(conversions) AS cpa}} to get CPA. Use {{NULLIF(SUM(conversions), 0)}} below the line to avoid dividing by zero.

## Joins
An {{INNER JOIN}} keeps only matches. A {{LEFT JOIN}} keeps every row from the first table. To find customers who never ordered, left join orders and keep rows where the order ID is NULL.

> After any join, check the row count and a known total. If revenue went up, the join duplicated rows.`,
    practice: {
      title: "WHERE or HAVING?", prompt: "Choose the clause for each filter.", categories: ["WHERE", "HAVING"],
      items: [
        ["Only rows from November", 0, "It filters individual rows."],
        ["Only channels with more than 50 total conversions", 1, "The total exists only after grouping."],
        ["Only the Meta channel", 0, "A row-level condition."],
        ["Only campaigns whose total CPA is above RM80", 1, "It depends on aggregated values."],
      ],
    },
    quiz: [
      q("Which clause filters on SUM(cost)?", ["WHERE", "HAVING", "ORDER BY", "LIMIT"], 1, "Aggregates are filtered after grouping."),
      q("You want all customers, including those without orders. Which join?", ["INNER JOIN", "LEFT JOIN from customers", "CROSS JOIN", "No join"], 1, "It keeps every customer row."),
      q("Revenue doubled after a join. What do you suspect?", ["Growth", "Duplicate matches", "Currency", "NULL values"], 1, "One-to-many matches repeat values."),
    ],
    tool: { href: "/analytics/sql", label: "Run real SQL on sample data" },
  },
  {
    id: "an-ab", title: "A/B testing", minutes: 12, level: "Advanced", skill: "cro",
    summary: "Decide sample size first, run once and accept the answer.",
    objectives: ["Write a testable hypothesis", "Estimate sample size", "Interpret a result correctly"],
    bridge: "You've tested subject lines. Website tests follow the same logic with slower traffic, so planning the sample matters more.",
    body: `## A hypothesis has a reason
"Because **recordings show people hesitate at the delivery fee**, we believe that **showing it on the product page** will **increase completed checkouts**. We'll measure **purchases per visitor**."

## Size before you start
Detecting small changes takes a lot of traffic. With a 3% baseline, 95% confidence and 80% power, visitors needed per version are approximately:

| Relative lift to detect | Visitors per version |
| 10% (3.0% → 3.3%) | 53,000 |
| 20% (3.0% → 3.6%) | 14,000 |
| 50% (3.0% → 4.5%) | 2,500 |

With 4,000 visitors a month, don't test button colours. Test big changes, or use research instead.

## Rules that keep you honest
- Choose one primary metric in advance.
- Run full weeks, usually two or more.
- **Don't stop early because it looks good.** Checking daily and stopping at the first "significant" result creates many false winners.
- Check that the split is close to 50/50. A 53/47 split on large traffic signals a technical fault.

## Reading the result
A p-value of 0.03 means: if there were really no difference, a gap this large would appear about 3% of the time. It **doesn't** mean there's a 97% chance that B is better.

"Not significant" means "we couldn't tell", which isn't the same as "no difference". Look at the confidence interval to see what's still possible.`,
    practice: {
      title: "Good testing practice?", prompt: "Judge each decision.", categories: ["Sound", "Flawed"],
      items: [
        ["Calculate sample size before launch", 0, "It sets the stopping point in advance."],
        ["Stop on day 3 because B is significant", 1, "Early peeking inflates false positives."],
        ["Run for two complete weeks", 0, "It covers weekday and weekend behaviour."],
        ["Test 12 metrics and report the one that won", 1, "With 12 tries, one is likely to “win” by chance."],
      ],
    },
    quiz: [
      q("What does p = 0.03 mean?", ["97% chance B is better", "A gap this large would be rare if there were no real difference", "B is 3% better", "The test is invalid"], 1, "It's a statement about the data assuming no difference."),
      q("You have 3,000 visitors a month and a 3% conversion rate. What's a sensible test?", ["Button shade", "A comma in the headline", "A substantially different offer and page", "Ten versions"], 2, "Only large effects can be detected with low traffic."),
      q("The result isn't significant. What do you conclude?", ["No difference exists", "We couldn't detect a difference with this sample", "A is better", "Run it until it wins"], 1, "Absence of evidence isn't evidence of absence."),
    ],
    tool: { href: "/analytics/ab-test", label: "Open the A/B test calculator" },
  },
];
