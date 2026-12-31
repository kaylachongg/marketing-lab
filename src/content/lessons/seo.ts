import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

export const seoLessons: Lesson[] = [
  {
    id: "seo-fundamentals",
    title: "Search engine fundamentals",
    minutes: 10,
    level: "Foundation",
    skill: "onpage-seo",
    summary: "Crawl, index, rank, serve: four steps, and a different fix when each one fails.",
    objectives: ["Describe the four stages of search", "Locate which stage a problem belongs to", "Set realistic timelines for SEO work"],
    bridge: "It works like an email send. Crawling is delivery, indexing is reaching the inbox, ranking is getting noticed. There's no point rewriting copy for a message that was never delivered.",
    body: `## Four stages
- **Crawl:** Googlebot finds a URL through links or a sitemap and fetches it.
- **Index:** Google processes the page, picks a canonical version and decides whether to store it.
- **Rank:** For each search, systems order the indexed pages by relevance and quality.
- **Serve:** The result appears as a link, a map listing, a video, a product or part of an AI-generated answer.

Every SEO problem belongs to one of these stages. Work left to right. Better content can't help a page that isn't indexed.

## Diagnose by stage
| What you see | Stage | Look at |
| Page isn't in Search Console at all | Crawl | Internal links, sitemap, robots.txt |
| "Crawled – currently not indexed" | Index | Thin or duplicate content |
| Indexed, average position 45 | Rank | Intent match, depth, links |
| Position 3 but few clicks | Serve | Title, snippet, other features on the page |

## What SEO can and can't promise
Nobody can guarantee a position, and changes take days to months to show. Plan in quarters. For a new site, expect the first months to produce impressions before clicks, and clicks before revenue.

> Paid search rents attention and stops when you stop paying. SEO builds an asset slowly. A sensible plan often uses ads to learn which keywords convert, then invests in organic content for the winners.`,
    practice: {
      title: "Which stage is broken?",
      prompt: "Place each symptom in the stage that needs attention.",
      categories: ["Crawl", "Index", "Rank", "Serve"],
      items: [
        ["A product page has no internal links and isn't in the sitemap", 0, "Google has no path to discover it."],
        ["The page is live, but contains a noindex tag", 1, "Google can fetch it but is told not to store it."],
        ["Indexed for “corporate gifts malaysia” at position 38", 2, "It's eligible but isn't competitive yet."],
        ["Position 2 with a 1% click-through rate", 3, "It's visible, but the snippet doesn't earn the click."],
      ],
    },
    quiz: [
      q("What happens between crawling and ranking?", ["Bidding", "Indexing", "Serving", "Caching"], 1, "A page has to be indexed before it can rank."),
      q("A page isn't indexed. What's the least useful next step?", ["Check for noindex", "Inspect the URL in Search Console", "Rewrite the meta description", "Check the canonical"], 2, "The meta description only affects the snippet once the page appears."),
      q("Which is a realistic promise to a manager?", ["Position 1 in 30 days", "Guaranteed traffic growth", "Early impressions within months, with revenue later", "Instant results after publishing"], 2, "SEO results are gradual and never guaranteed."),
    ],
  },
  {
    id: "seo-keywords",
    title: "Keyword research",
    minutes: 13,
    level: "Foundation",
    skill: "keyword-research",
    summary: "Build a list from customer language, then prioritise with business value in the lead.",
    objectives: ["Generate ideas from several sources", "Judge volume, difficulty and value together", "Cluster keywords into pages"],
    bridge: "You already have an unfair source of keywords: support tickets, sales notes and survey replies in your CRM. Customers describe problems in the exact words they search.",
    body: `## Step 1: Collect
- CRM notes, support tickets and live chat
- Google autocomplete, "People also ask" and related searches
- Search Console queries you already appear for
- Google Ads search terms that converted
- Competitors' category and blog pages

In Malaysia, check **English, Malay and Chinese**, and mixed phrases. "Servis aircond" and "aircon servicing" are the same need with different competition.

## Step 2: Judge
| Factor | Question | Warning |
| Business value | Would a ranking bring customers? | High volume with no value is a vanity metric |
| Intent | Can we make the type of page people want? | A product page won't rank for a "how to" search |
| Difficulty | Who ranks now? | Scores differ between tools. Look at the results page |
| Volume | Is it worth a page? | Tools estimate. Treat numbers as ranges |

Score business value from 0 to 3 first. Drop the zeros, however big they are.

## Step 3: Cluster
Group keywords that the **same page** could satisfy. Search two terms, and if the top results largely overlap, they belong together.

| Cluster | Keywords | Page |
| E-invoicing guide | what is e-invoice malaysia, e-invoice requirements | Guide |
| E-invoicing software | e-invoice software, best e-invoicing system | Product page |

One page per cluster. Several pages chasing the same keyword compete with each other, which is called cannibalisation.

> A keyword with 90 searches a month and strong buying intent can be worth more than one with 9,000 that never leads to a sale.`,
    quiz: [
      q("Which should you evaluate first?", ["Volume", "Business value", "Difficulty score", "CPC"], 1, "No amount of traffic matters if it can't become customers."),
      q("Two keywords show nearly the same top 10 results. What does that suggest?", ["Make two pages", "Target both with one page", "Avoid both", "Use ads only"], 1, "Google treats them as the same need."),
      q("Why check Malay and Chinese terms as well?", ["Google requires translations", "The same need can have separate demand and competition in each language", "They're always cheaper", "They improve page speed"], 1, "You could miss real demand by researching in English only."),
    ],
    tool: { href: "/seo-lab/keywords", label: "Open the keyword prioritisation exercise" },
  },
  {
    id: "seo-intent",
    title: "Search intent",
    minutes: 9,
    level: "Foundation",
    skill: "keyword-research",
    summary: "The results page tells you what Google believes people want. Read it before you write.",
    objectives: ["Classify intent", "Read a results page for format clues", "Match page type to intent"],
    body: `## Four intents
| Intent | The person wants to | Example | Page to build |
| Informational | Learn | how to calculate EPF contribution | Guide or tool |
| Commercial | Compare | best payroll software malaysia | Comparison |
| Transactional | Act | buy ergonomic chair kl | Product or service page |
| Navigational | Reach a specific site | maybank2u login | Leave it, unless it's your brand |

## Let the results page decide
Words can mislead, so search the term and look:
- **What ranks?** Mostly guides, product pages, or lists?
- **Which features appear?** A map means local intent. Shopping results mean product intent.
- **What angle repeats?** Prices, current year, "for small business"?

If nine of the ten results are comparison articles, your product page is unlikely to break in. Build a comparison, or choose another keyword.

## Mixed intent
"Standing desk" could mean research or purchase. When the results are mixed, a strong category page with buying advice can serve both.

> Intent mismatch is a common reason for a "good" page not ranking. The page may be excellent, but it answers a different question.`,
    quiz: [
      q("“best crm for clinics” is mainly…", ["Navigational", "Transactional", "Commercial", "Informational"], 2, "The person is comparing options before choosing."),
      q("The results show a map with three businesses. What does that indicate?", ["Local intent", "Informational intent", "A penalty", "Low volume"], 0, "Google expects people to want somewhere nearby."),
      q("All top results are guides, and you have a product page. What do you do?", ["Add more keywords to the product page", "Create a guide that leads to the product", "Buy links", "Change the URL"], 1, "Match the format that satisfies the search, then connect it to your product."),
    ],
    tool: { href: "/seo-lab/intent", label: "Open the intent sorting exercise" },
  },
  {
    id: "seo-onpage",
    title: "On-page SEO",
    minutes: 11,
    level: "Foundation",
    skill: "onpage-seo",
    summary: "Make the topic obvious to a reader in five seconds, and search engines will follow.",
    objectives: ["Write titles and descriptions that earn clicks", "Structure headings logically", "Avoid keyword stuffing"],
    bridge: "Title and meta description are the subject line and preview text of search.",
    body: `## The elements that matter
| Element | Good practice |
| Title tag | Unique, describes the page, main term early, about 50–60 characters before it may be cut off |
| Meta description | Not a ranking factor. Sells the click in about 150 characters. Google may rewrite it |
| H1 | One clear headline that matches the promise in the title |
| H2 and H3 | The questions a reader would ask, in order |
| URL | Short and readable: /aircon-servicing-kl |
| Images | Descriptive alt text, compressed files |

## Before and after
**Before:** Home | CoolBreeze Sdn Bhd
**After:** Aircon Servicing in KL & PJ from RM99 | CoolBreeze

The second one names the service, area and price. A person can decide to click.

## Write for the task
- Answer the main question near the top.
- Add something competitors don't have: your prices, photos of your work, first-hand experience, original data.
- Cover follow-up questions naturally. There's no ideal keyword density and no ideal word count.

> If a sentence exists only to contain a keyword, delete it.`,
    quiz: [
      q("What does the meta description do?", ["Directly raises rankings", "Helps earn the click", "Controls indexing", "Sets the canonical"], 1, "It's advertising copy for your result."),
      q("Which title is strongest for a dental clinic's scaling page?", ["Services", "Dental dental scaling dentist KL dental", "Dental Scaling in Bangsar from RM120 | Senyum Clinic", "Welcome to our website"], 2, "It's specific, readable and gives a reason to click."),
      q("What's the ideal keyword density?", ["2%", "5%", "There isn't one", "10%"], 2, "Write naturally and cover the topic properly."),
    ],
    tool: { href: "/seo-lab/snippet", label: "Open the snippet editor" },
  },
  {
    id: "seo-technical",
    title: "Technical SEO",
    minutes: 13,
    level: "Intermediate",
    skill: "technical-seo",
    summary: "What a marketer needs to spot, explain and prioritise for a developer.",
    objectives: ["Recognise the main technical issues", "Know the Core Web Vitals thresholds", "Write a ticket a developer can act on"],
    body: `## What to check
| Area | What goes wrong | Why it matters |
| Status codes | Important pages return 404 or 5xx | They drop out of the index |
| Redirects | Chains such as A → B → C | Slow, and signals can get lost |
| Canonicals | Every page points to the homepage | Google may ignore your pages |
| Mobile | Content missing on mobile | Google indexes the mobile version |
| JavaScript | Content appears only after a click or script | It may not be seen |
| Structured data | Markup doesn't match the page | Not eligible for rich results |

## Core Web Vitals
| Metric | Measures | Good |
| LCP | Loading of the main content | 2.5 seconds or less |
| INP | Response to taps and clicks | 200 milliseconds or less |
| CLS | Unexpected layout movement | 0.1 or less |

These are measured on real visits at the 75th percentile. They matter, but relevance and quality matter more. Moving from "poor" to "good" is worth effort. Moving from 2.1 to 1.9 seconds rarely is.

## Structured data
Schema markup can make a page eligible for rich results, such as product price or reviews. Check what's still supported before you ask for work: Google **stopped showing FAQ rich results in May 2026**, so FAQ markup no longer earns extra space there.

## A ticket developers will thank you for
- **Problem:** 214 product URLs return 404 after the June migration.
- **Impact:** They had 3,900 clicks a month in Search Console.
- **Request:** 301 redirect each old URL to its matching new URL (mapping attached).
- **Done when:** A re-crawl shows 0 of the 214 returning 404.`,
    practice: {
      title: "Prioritise the technical backlog",
      prompt: "An online furniture store has one developer for a week. Sort these issues.",
      categories: ["Fix now", "Schedule", "Ignore for now"],
      items: [
        ["noindex left on all category pages after a redesign", 0, "The main commercial pages can't appear in search."],
        ["LCP is 4.8 seconds on mobile product pages", 1, "It's poor and worth fixing, but the pages still work."],
        ["12 images on old blog posts have no alt text", 2, "Good for accessibility, but low impact this week."],
        ["Checkout returns a 500 error on Safari", 0, "It directly loses revenue."],
        ["Two redirect chains with one extra hop", 1, "Tidy up when convenient."],
      ],
    },
    quiz: [
      q("What's a “good” INP?", ["200 ms or less", "2.5 s or less", "0.1 or less", "1 s or less"], 0, "INP measures responsiveness in milliseconds."),
      q("All product pages have a canonical pointing to the homepage. What's the risk?", ["Slower loading", "Google may treat them as duplicates and not index them", "Higher CPC", "None"], 1, "You're telling Google the homepage is the real version."),
      q("What should a good SEO ticket include?", ["Only the tool's error name", "Problem, impact, request and how to verify", "A list of keywords", "A deadline only"], 1, "It lets a developer act and lets you check the result."),
    ],
    tool: { href: "/seo-lab/audit", label: "Open the SEO audit exercise" },
  },
  {
    id: "seo-crawling",
    title: "Crawling and indexing",
    minutes: 11,
    level: "Intermediate",
    skill: "technical-seo",
    summary: "robots.txt, noindex, canonicals and sitemaps do different jobs. Mixing them up is costly.",
    objectives: ["Choose the right control for each job", "Read index status in Search Console", "Avoid the blocked-noindex trap"],
    body: `## Four controls, four jobs
| Control | What it does | What it doesn't do |
| robots.txt | Asks crawlers not to fetch URLs | Doesn't reliably keep a URL out of the index |
| noindex | Keeps a page out of the index | Only works if the page can be crawled |
| Canonical | Suggests the main version among duplicates | It's a hint, not a command |
| XML sitemap | Helps discovery | Doesn't guarantee indexing |

## The classic trap
You want a page removed from Google, so you add noindex *and* block it in robots.txt. Now Google can't crawl the page, so it never sees the noindex. The URL can stay in results without a description. Remove the block, let Google see the noindex, and wait.

## Example robots.txt
{{User-agent: *}}
{{Disallow: /cart}}
{{Disallow: /*?sort=}}
{{Sitemap: https://www.example.com.my/sitemap.xml}}

This keeps crawlers out of the cart and endless sort-order URLs, and points to the sitemap.

## What the statuses mean
- **Discovered – currently not indexed:** Google knows the URL but hasn't fetched it. Common on large or weakly linked sites.
- **Crawled – currently not indexed:** Google fetched it and chose not to store it. Usually a quality or duplication question.
- **Duplicate, Google chose a different canonical:** Your hints conflict.
- **Excluded by noindex:** Fine if you meant it.

> Not every page should be indexed. Thank-you pages, internal search results and filtered lists are often better left out.`,
    quiz: [
      q("You want a thank-you page out of Google. What's the best control?", ["robots.txt disallow", "noindex, with crawling allowed", "Remove it from the sitemap only", "A canonical to the homepage"], 1, "Google has to crawl the page to see the noindex."),
      q("“Crawled – currently not indexed” usually points to…", ["A server error", "Quality or duplication", "A missing sitemap", "A slow page"], 1, "Google saw the page and decided not to store it."),
      q("Is a canonical tag a command?", ["Yes, always followed", "No, it's a strong hint", "Only on mobile", "Only for images"], 1, "Google can choose another version if the signals conflict."),
    ],
    tool: { href: "/seo-lab/crawl", label: "Open the crawl and index exercise" },
  },
  {
    id: "seo-backlinks",
    title: "Backlinks and digital PR",
    minutes: 10,
    level: "Intermediate",
    skill: "onpage-seo",
    summary: "Earn links by being worth citing, and recognise the offers that put a site at risk.",
    objectives: ["Judge the quality of a link", "Plan link-worthy assets", "Identify link spam"],
    bridge: "It's partnership and community outreach. Your association experience with Higher Logic and iMIS is useful here: member directories, chapters and industry bodies are natural link partners.",
    body: `## What makes a link valuable
- **Relevance:** the site and page relate to your topic.
- **Editorial choice:** someone chose to cite you.
- **Trust:** a real publication, association or university with its own audience.
- **Placement:** in the main content, not a footer on 4,000 pages.

One link from a national business newspaper can matter more than 500 directory entries.

## Assets that earn links
| Asset | Example |
| Original data | Survey of 300 Malaysian SMEs on e-invoicing readiness |
| Free tool | EPF and SOCSO contribution calculator |
| Expert comment | A quote for a journalist's Budget coverage |
| Definitive guide | Step-by-step guide with real screenshots |

## What to refuse
- "200 DA50+ links for RM300"
- Private networks of blogs built to sell links
- Large-scale link swaps
- Paid links without {{rel="sponsored"}}

These break Google's spam policies. Best case, they're ignored and you've wasted the money.

> "Domain Authority" and similar scores are third-party estimates. They help with comparison, but Google doesn't use them.`,
    practice: {
      title: "Accept or decline?",
      prompt: "You do SEO for an accounting software company. Judge each link opportunity.",
      categories: ["Pursue", "Decline"],
      items: [
        ["A professional accounting body lists you as a member benefit", 0, "Relevant, trusted and useful to its members."],
        ["An email offers 100 guest posts for RM500", 1, "Bulk paid links are link spam."],
        ["A journalist wants SME survey data for an article", 0, "Editorial coverage of original data."],
        ["A travel blog will add a keyword-rich footer link on every page", 1, "Irrelevant, sitewide and clearly placed for ranking."],
      ],
    },
    quiz: [
      q("Which link is likely the most valuable?", ["500 directory listings", "A citation in a national business newspaper", "A footer link on a friend's blog", "A forum signature"], 1, "It's relevant, trusted and editorial."),
      q("How should a paid placement link be marked?", ['rel="sponsored"', 'rel="canonical"', "noindex", "It doesn't need marking"], 0, "Google asks for paid links to be qualified."),
      q("What's Domain Authority?", ["Google's ranking score", "A third-party estimate", "A Search Console metric", "A legal certification"], 1, "It's a tool vendor's metric, useful only for comparison."),
    ],
  },
  {
    id: "seo-content",
    title: "SEO content strategy",
    minutes: 11,
    level: "Intermediate",
    skill: "content-strategy",
    summary: "Decide which topics to own, which pages to improve and which to remove.",
    objectives: ["Plan topic clusters", "Run a keep, improve, merge or remove audit", "Set a realistic publishing plan"],
    body: `## Topics, not isolated posts
Choose a few topics close to what you sell and cover each one properly: one main page, plus supporting pages that answer specific questions and link back.

**Topic: E-invoicing for SMEs**
- Main page: E-invoicing in Malaysia, a complete guide
- Supporting: who needs to comply, how to register, common errors, software comparison
- Commercial: e-invoicing software product page

## Start with what you have
Improving an existing page at position 8 to 20 is usually faster than starting from zero.

| Decision | When |
| Keep | It performs and is accurate |
| Improve | It has impressions but ranks on page two, or it's outdated |
| Merge | Several pages answer the same question |
| Remove or redirect | No traffic, no links, no purpose |

## Make it worth publishing
Before writing, finish this sentence: "Unlike the current top results, this page will…" If you can't, don't publish it. Good endings include real prices, original data, local rules, an expert's process or a tool.

## A plan you can keep
For a one-person team, two strong pages a month plus two improvements beats a promise of twelve thin posts.

> Producing large volumes of pages mainly to manipulate rankings breaks Google's scaled content abuse policy, whether a person or AI wrote them.`,
    practice: {
      title: "Content audit decisions",
      prompt: "Decide what to do with each page on an accounting blog.",
      categories: ["Improve", "Merge", "Remove or redirect"],
      items: [
        ["“SST guide 2019”: 4,000 impressions a month, position 14, outdated rates", 0, "Demand exists. The page needs updating."],
        ["Three posts all titled roughly “What is payroll?”", 1, "They compete with each other. Build one strong page."],
        ["“Our 2017 office party”: 0 clicks, 0 links", 2, "It has no search or customer purpose."],
        ["“Invoice template” at position 9 with 2,000 impressions", 0, "It's close to better positions, so it's a good candidate."],
      ],
    },
    quiz: [
      q("What's usually the fastest SEO win?", ["A new blog from scratch", "Improving pages already ranking 8 to 20", "Changing the domain", "More tags"], 1, "Google already sees those pages as relevant."),
      q("Three posts answer the same question. What do you do?", ["Keep all three", "Merge into one and redirect the others", "Add noindex to all", "Translate them"], 1, "It concentrates signals and removes internal competition."),
      q("What makes a new page worth publishing?", ["It's longer than competitors", "It adds something the current results don't", "It repeats the keyword more", "It was quick to produce"], 1, "Original value is what earns rankings and links."),
    ],
  },
  {
    id: "seo-internal",
    title: "Internal linking",
    minutes: 8,
    level: "Intermediate",
    skill: "onpage-seo",
    summary: "The most neglected lever in SEO, and one that you fully control.",
    objectives: ["Find orphan and buried pages", "Write useful anchor text", "Send authority to commercial pages"],
    body: `## Why it works
Internal links help Google discover pages, understand how they relate and see which ones you consider important. They also move readers toward a next step.

## Practical rules
- Important pages should be reachable in about three clicks from the homepage.
- Every indexable page needs at least one internal link. A page with none is an **orphan**.
- Anchor text should describe the destination: "aircon chemical wash prices" and not "click here".
- Link where a reader would naturally want more.

## Find opportunities in ten minutes
- Pick a commercial page at position 5 to 15.
- Search {{site:yourdomain.com "aircon chemical wash"}} to find pages that mention the topic.
- Add a natural link from the five strongest pages.
- Note the date and check its position after four to six weeks.

## Example
| Page | Internal links in | Clicks from home | Action |
| Chemical wash service | 2 | 4 | Link from the homepage and three guides |
| Blog: Why aircon leaks | 31 | 2 | Add a link to the chemical wash page |
| Commercial aircon contracts | 0 | – | Orphan: add to the menu |

The blog post is popular and links nowhere useful. One sentence can connect it to a page that makes money.`,
    practice: {
      title: "Judge the anchor text",
      prompt: "Each link points to a page about commercial aircon maintenance contracts.",
      categories: ["Good anchor", "Weak anchor"],
      items: [
        ["commercial aircon maintenance contracts", 0, "It says exactly what's on the page."],
        ["click here", 1, "It gives no information to readers or Google."],
        ["our service plans for offices", 0, "Natural and still descriptive."],
        ["aircon aircond kl pj best cheap aircon contract", 1, "Stuffed and unpleasant to read."],
      ],
    },
    quiz: [
      q("What's an orphan page?", ["A page with no backlinks", "A page with no internal links pointing to it", "A deleted page", "A page without images"], 1, "Neither visitors nor crawlers can reach it by following links on your site."),
      q("Where's the best place to add a link to a commercial page?", ["The privacy policy", "A popular, related guide", "A hidden footer", "Every page, 20 times"], 1, "It's relevant and passes attention and authority."),
      q("Which anchor is best?", ["Read more", "This page", "Invisalign prices in KL", "https://example.com/p?id=9"], 2, "It describes the destination."),
    ],
  },
  {
    id: "seo-local",
    title: "Local SEO",
    minutes: 10,
    level: "Intermediate",
    skill: "onpage-seo",
    summary: "Win the map results for a business with a location or service area.",
    objectives: ["Optimise a Google Business Profile", "Build a compliant review process", "Create useful location pages"],
    bridge: "Review requests are a lifecycle automation. Trigger one two days after a completed visit, and you'll beat most local competitors.",
    body: `## Three local factors
Google describes local results as based on **relevance** (does the business match the search?), **distance** (how near is it?) and **prominence** (how well known is it?). You can't move the shop, so work on relevance and prominence.

## Google Business Profile checklist
- The most specific primary category, such as "Dental clinic" and not "Medical centre"
- Real business name, without added keywords
- Accurate hours, including public holidays
- Services with descriptions and prices
- Recent photos of the premises, team and work
- Replies to every review
- A website link with UTM tags, so GA4 can separate it from other organic traffic

## Reviews
Ask every customer, soon after the service, with a direct link. Don't offer rewards for reviews and don't ask only happy customers. Both break Google's rules. Reply calmly to criticism, because future customers read the reply.

## Location pages
A page for each branch is useful when it has unique content: address, team, parking, hours, services and photos. Twenty pages with only the town name changed are doorway pages and can be treated as spam.

> Keep name, address and phone number consistent across your site and main directories.`,
    practice: {
      title: "Good local practice?",
      prompt: "A dental clinic in Bangsar asks which ideas are OK.",
      categories: ["Do it", "Don't do it"],
      items: [
        ["Rename the profile “Best Cheap Dentist Bangsar KL”", 1, "The name must match the real business name."],
        ["Send every patient a review link two days after a visit", 0, "Consistent, neutral and well timed."],
        ["Give RM20 off for five-star reviews", 1, "Incentivised reviews break the rules."],
        ["Add photos of the real treatment rooms each quarter", 0, "Useful and trustworthy."],
        ["Publish 30 copies of the same page with different suburb names", 1, "These are doorway pages."],
      ],
    },
    quiz: [
      q("Which local factor can't you improve with marketing?", ["Prominence", "Relevance", "Distance", "Review count"], 2, "The searcher's distance from the business is fixed."),
      q("Why add UTM tags to the profile link?", ["To rank higher", "To separate profile visits in GA4", "Google requires them", "To speed up the page"], 1, "Otherwise those visits blend into organic traffic."),
      q("What makes a location page legitimate?", ["The town name in the title", "Genuinely unique, useful branch information", "At least 2,000 words", "Many links"], 1, "It must help someone who's visiting that branch."),
    ],
  },
  {
    id: "seo-gsc",
    title: "Google Search Console",
    minutes: 12,
    level: "Intermediate",
    skill: "technical-seo",
    summary: "Your best free source of SEO truth, and how to turn it into a to-do list.",
    objectives: ["Interpret clicks, impressions, CTR and position", "Find quick wins", "Investigate a drop"],
    bridge: "It's your campaign report for organic search. Impressions are delivered, CTR is click rate, and the query is the segment.",
    body: `## Reports to know
| Report | Use it for |
| Performance | Queries, pages, countries and devices, up to 16 months |
| Page indexing | Which URLs are indexed and why others aren't |
| URL inspection | The status of one page, and requesting indexing |
| Core Web Vitals | Groups of slow URLs |
| Links | Internal and external links that Google knows about |
| Generative AI performance | How your pages appear in AI Overviews and AI Mode |

## Average position is slippery
It averages every appearance. If a page starts ranking 60th for 200 new queries, average position gets *worse* while clicks go *up*. Filter to one query or page before you draw a conclusion.

## Three searches for opportunity
- **Weak snippet:** position 1–5 with low CTR for that position. Rewrite the title.
- **Almost there:** position 8–20 with high impressions. Improve the page and add internal links.
- **Wrong page:** two URLs appear for the same query. Merge them or make their purposes different.

## When traffic drops
- Compare with the same period last year to allow for seasonality.
- Split into branded and non-branded queries.
- Check whether it's one page, one device or the whole site.
- Did impressions fall (visibility) or only CTR (the results page changed)?
- Check the indexing report and any recent site changes.

> Impressions steady, position steady and CTR down often means new features on the results page, such as an AI Overview. That calls for a different response from a ranking loss.`,
    quiz: [
      q("Average position worsened from 12 to 19 while clicks rose 30%. What's likely?", ["A penalty", "The site now appears for many new, lower-ranking queries", "Tracking failed", "Bots"], 1, "New low rankings pull down the average."),
      q("Position 3, 9,000 impressions, 1.2% CTR. What do you try first?", ["Get more backlinks", "Rewrite the title and description", "Block the page", "Add noindex"], 1, "Visibility is good. The click isn't being earned."),
      q("What's the first step when organic traffic falls 25% in December for a B2B site?", ["Disavow links", "Compare year on year", "Rewrite every page", "Change domain"], 1, "Rule out seasonality first."),
    ],
    tool: { href: "/seo-lab/search-console", label: "Open the Search Console exercise" },
  },
  {
    id: "seo-audits",
    title: "Running an SEO audit",
    minutes: 12,
    level: "Advanced",
    skill: "technical-seo",
    summary: "An audit is a ranked list of decisions, not a 90-page export from a tool.",
    objectives: ["Follow a repeatable audit order", "Prioritise by impact and effort", "Present findings to a business owner"],
    body: `## Work in this order
- **Access:** can Google crawl and index the pages that matter?
- **Demand:** which queries and pages bring traffic and revenue today?
- **Content:** do key pages match intent and offer something better?
- **Structure:** do internal links support the commercial pages?
- **Authority:** who links to you, and who links to competitors?
- **Experience:** mobile usability and Core Web Vitals

A crawler flags hundreds of "errors". Most don't matter. Your value is in judgement.

## Score each finding
| Finding | Pages affected | Business impact | Effort | Priority |
| noindex on service pages | 6 | High | Low | 1 |
| Duplicate titles on services | 6 | Medium | Low | 2 |
| Slow mobile LCP (5.1 s) | All | Medium | High | 3 |
| Missing alt text on old posts | 40 | Low | Medium | 4 |

## Write findings people act on
**Weak:** "Canonical issues detected."
**Better:** "Your six service pages tell Google to ignore them. They're the pages that bring bookings. A developer can fix the setting in about an hour. We'll confirm in Search Console within two weeks."

## A one-page summary
- What's working
- The three things that matter most, in order
- What each needs, who does it and how you'll know it worked
- What you deliberately left out, and why

> Say what you couldn't check. An audit without Search Console access is an opinion about a website, not about its performance.`,
    practice: {
      title: "Order the audit",
      prompt: "Which part of the audit covers each question?",
      categories: ["Access", "Content", "Structure", "Authority"],
      items: [
        ["Is the services folder blocked in robots.txt?", 0, "This is about whether Google can reach the pages."],
        ["Does the pricing page answer what people compare?", 1, "This is about matching intent."],
        ["How many clicks from the homepage to the booking page?", 2, "This is about site architecture."],
        ["Do industry associations link to competitors but not us?", 3, "This is about external recognition."],
      ],
    },
    quiz: [
      q("What should come first in an audit?", ["Alt text", "Whether key pages can be crawled and indexed", "Backlink count", "Word count"], 1, "Nothing else matters if the pages can't appear."),
      q("A tool reports 1,240 warnings. What do you give the owner?", ["The full export", "The few issues with the most business impact, ranked", "Nothing", "Only the site health score"], 1, "Prioritisation is the deliverable."),
      q("Which finding is best written?", ["“LCP poor.”", "“Main image takes 5 seconds on mobile; compressing it should speed up all 40 product pages.”", "“Site has errors.”", "“Improve SEO.”"], 1, "It has a cause, an effect and a clear action."),
    ],
    tool: { href: "/seo-lab/audit", label: "Audit a sample website" },
  },
  {
    id: "sem-paid-search",
    title: "SEM: paid and organic search together",
    minutes: 10,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Use paid search for speed and certainty, organic for compounding returns, and each to improve the other.",
    objectives: ["Decide when to use paid, organic or both", "Share data between the channels", "Judge whether brand bidding is worthwhile"],
    body: `## Different strengths
| | Paid search | Organic search |
| Speed | Same day | Months |
| Cost | Every click | Time and content |
| Control | Exact message, page and timing | Limited |
| When you stop | Traffic stops | Traffic fades slowly |
| Best for | Launches, tests, high-intent terms | Education, comparison, long-term demand |

## Use each to teach the other
- **Paid → organic:** put converting search terms into your content plan. You know they sell before you spend months on them.
- **Paid → organic:** use winning headlines as title tags.
- **Organic → paid:** Search Console queries with good intent and weak rankings are candidates for ads.

## Should you bid on your own brand?
Reasons to: competitors bid on it, you want to control the message, or you're running a promotion. Reasons not to: you may be paying for clicks you'd have got free.

Test it. Pause brand ads in one region for three weeks and compare **total** brand clicks, paid plus organic. If the total barely changes, the ads weren't adding much.

## A sensible split for a new business
- Months 1–3: mostly paid, on a few high-intent terms. Learn what converts.
- Months 3–9: build organic pages for the proven terms.
- After that: move paid budget toward terms where organic is weak or competition is strong.`,
    practice: {
      title: "Paid, organic or both?",
      prompt: "Pick the main approach for each case.",
      categories: ["Paid first", "Organic first", "Both"],
      items: [
        ["A two-week Merdeka promotion starting Friday", 0, "Organic can't move that fast."],
        ["“How does e-invoicing work?”, with no buying intent yet", 1, "Paying for early research clicks is hard to justify."],
        ["“payroll software malaysia”, your best-converting term", 2, "It's valuable enough to hold as much of the page as you can."],
      ],
    },
    quiz: [
      q("What's a good use of paid data for SEO?", ["Raising Quality Score to rank higher", "Prioritising content for terms that already convert", "Buying backlinks", "Avoiding keyword research"], 1, "It's evidence of commercial value."),
      q("Do Google Ads improve organic rankings directly?", ["Yes", "No", "Only with a large budget", "Only on mobile"], 1, "Ad spend doesn't affect organic ranking."),
      q("Brand ads are paused and total brand clicks fall 2%. What does it suggest?", ["Brand ads were adding very little", "Double the brand budget", "SEO is failing", "Tracking is broken"], 0, "Organic picked up nearly all of those clicks."),
    ],
    tool: { href: "/ads-lab/google", label: "Open the Google Ads simulator" },
  },
  {
    id: "sem-keyword-strategy",
    title: "Google Ads keyword strategy",
    minutes: 12,
    level: "Intermediate",
    skill: "google-ads",
    summary: "Turn a keyword list into a budgeted plan before you spend anything.",
    objectives: ["Tier keywords by intent", "Forecast clicks, leads and CPA", "Choose where to start with a small budget"],
    body: `## Tier by closeness to money
| Tier | Example | Role |
| 1. High intent | payroll software malaysia, payroll system price | Fund first |
| 2. Problem aware | how to automate payroll | Test when tier 1 is fully funded |
| 3. Competitor | [competitor] alternative | Small, separate test |
| 4. Informational | what is payroll | Leave to SEO |

## Forecast before you launch
Budget is RM3,000 a month and tier 1 CPC is about RM4.
- Clicks: 3,000 ÷ 4 = **750**
- At a 4% conversion rate: **30 leads**
- CPA: **RM100**
- If 20% become customers: 6 customers at RM500 each

Is a customer worth more than RM500 of gross profit? If not, change the plan *before* launch: a better page, a better offer or a different channel.

## Concentrate
RM100 a day at RM4 a click buys 25 clicks. Spread over 60 keywords, each gets less than one click every two days and you learn nothing. Spread over 8, you get answers in weeks.

## Competitor terms
You can usually target a competitor's name as a keyword, but trademark rules can restrict using it in ad text. Expect low relevance and higher CPCs. Send people to an honest comparison page.

> Planner volumes and CPCs are estimates based on others' auctions. Replace them with your own data after two weeks.`,
    practice: {
      title: "Fund it, test it or leave it to SEO",
      prompt: "You have RM3,000 a month for an accounting software company.",
      categories: ["Fund first", "Small test", "Leave to SEO"],
      items: [
        ["accounting software for sme malaysia", 0, "A product search with clear buying intent."],
        ["what is double entry accounting", 2, "Students and learners. Pay with content, not clicks."],
        ["e-invoice software price", 0, "The price modifier signals a purchase decision."],
        ["[competitor] alternative", 1, "Real intent but expensive and unpredictable."],
      ],
    },
    quiz: [
      q("RM2,000 budget, RM5 CPC, 5% conversion rate. How many leads?", ["20", "40", "100", "8"], 0, "400 clicks × 5% = 20 leads."),
      q("Why limit the number of keywords on a small budget?", ["Google charges per keyword", "Each one needs enough clicks to learn from", "It improves CPM", "Broad match requires it"], 1, "Thin data across many keywords leads to guesses."),
      q("The forecast shows RM500 to win a customer worth RM350 gross profit. What do you do?", ["Launch and hope", "Change the page, offer, price or channel first", "Add more keywords", "Double the budget"], 1, "The economics fail before you start."),
    ],
    tool: { href: "/ads-lab/google", label: "Build this in the simulator" },
  },
  {
    id: "seo-geo",
    title: "GEO and AI search",
    minutes: 16,
    level: "Advanced",
    skill: "ai-marketing",
    summary: "Being cited in AI-generated answers: what's established, what's unproven and what's being sold to you.",
    objectives: ["Explain how AI answers use search", "Separate evidence from hype", "Plan pages and off-site work that can be cited"],
    body: `## What changed
People now get answers from Google's AI Overviews and AI Mode, and from assistants such as ChatGPT, Gemini, Claude and Perplexity. Some answers cite sources, and some searches end without a click. The terms **GEO** (generative engine optimisation) and **AEO** (answer engine optimisation) describe trying to be mentioned or cited there.

## What Google says
Google's guidance is that its AI features rely on its core ranking and quality systems, so optimising for them **is still SEO**. A page has to be indexed and eligible to show with a snippet. Google says you **don't** need:
- an llms.txt file or special markup
- content split into small chunks
- pages rewritten "for AI"
- campaigns to collect inauthentic mentions

Other assistants use their own systems and share less about them, so treat firm claims about "ranking in ChatGPT" with caution.

## What's sensible to do
| Action | Why |
| Publish first-hand data, tests, prices, opinions | Commodity content is easily summarised without you |
| State facts clearly, with sources and dates | Easier to verify and quote |
| Keep brand facts consistent everywhere | Assistants repeat what's published about you |
| Earn coverage on respected sites | It shapes how you're described |
| Keep the site crawlable | If it can't be read, it can't be cited |

## One question becomes several searches
An AI feature may break a question into related searches and combine what it finds. Google calls this **query fan-out**. "Best e-invoice software for a small restaurant" could trigger searches about prices, restaurant features, compliance and reviews.

**Do:** answer the main question near the top of a strong page, then cover the follow-ups a buyer would really ask, such as price, limits, alternatives and who it suits. A table helps when people are comparing options.
**Don't:** publish a page for every variation. Google says that doing this mainly to manipulate rankings or AI answers breaks its scaled content abuse policy.

If several thin pages already answer the same question, merge them into one and 301 redirect the rest.

## What others say about you
Assistants also draw on sites you don't own. A mention can shape an answer even without a link.

- **Coverage and reviews:** original research, expert comment and real customer reviews.
- **Forums such as Reddit:** studies often find them cited, but the share varies a lot. One early 2026 study put Reddit at 24% of Perplexity's citations and 0.1% of Gemini's. Join in as yourself, say who you work for and be useful. Fake accounts and planted praise are spam.
- **YouTube:** often cited too, again depending on the assistant. Clear titles, chapters and corrected captions help viewers find the answer, and give systems accurate text to work with.
- **Consistent facts:** your About page, product pages, directory profiles and schema markup should give the same name, audience and price. Schema isn't required for Google's AI features, but it must match what's on the page.

Check which sources are cited for **your** buyers' questions before you choose where to spend time.

## Measure it
- Search Console's Generative AI performance report
- GA4's AI Assistant channel, plus referrals it misses
- A fixed set of 20 buyer questions, checked monthly by hand. Record whether you're mentioned, how and which sources are cited
- "How did you hear about us?" with an AI assistant option

> Answers vary between people, dates and even repeated prompts. One screenshot is an anecdote. Track a set over time.`,
    practice: {
      title: "Evidence or hype?",
      prompt: "An agency pitches these GEO services. Sort them.",
      categories: ["Worth doing", "Be sceptical"],
      items: [
        ["Publish original survey data on Malaysian SMEs", 0, "Unique information gives others a reason to cite you."],
        ["“Our llms.txt file will get you into AI Overviews”", 1, "Google says it doesn't use llms.txt for Search."],
        ["Track 20 buyer questions every month", 0, "A consistent sample shows a trend."],
        ["“Guaranteed first position in ChatGPT”", 1, "Nobody can guarantee this, and answers vary."],
        ["“We'll publish 200 pages, one for each way of asking”", 1, "This risks breaking Google's scaled content abuse policy."],
        ["Correct an outdated price on a directory that assistants cite", 0, "You fix the source of a wrong answer."],
        ["“We'll post 50 recommendations on Reddit from different accounts”", 1, "Fake mentions are spam, and they can damage trust in the brand."],
        ["Fix pages that can't be crawled", 0, "Being readable is a requirement for being cited."],
      ],
    },
    quiz: [
      q("According to Google, what does a page need to appear in its AI features?", ["An llms.txt file", "Special AI schema", "To be indexed and eligible for a snippet", "At least 3,000 words"], 2, "There's no separate technical requirement or special markup."),
      q("Which content is hardest for an AI answer to replace?", ["A generic definition", "Your own test results and pricing data", "A list of common tips", "A rewritten Wikipedia article"], 1, "It exists only because you did the work."),
      q("What's a fair way to track visibility in assistants?", ["One screenshot", "A fixed question set checked regularly", "Domain Authority", "Total sessions"], 1, "Repeating the same questions makes changes visible."),
      q("What's a good response to query fan-out?", ["A page for every wording", "One strong page that also answers the real follow-up questions", "Hidden text listing all the questions", "Shorter pages"], 1, "Google can understand several topics on one page, and mass-produced variations risk breaking its spam policy."),
    ],
    tool: { href: "/seo-lab/ai-visibility", label: "Open the AI visibility audit" },
  },
  {
    id: "seo-ai-access",
    title: "AI search access and measurement",
    minutes: 14,
    level: "Advanced",
    skill: "ai-marketing",
    summary: "Check that AI crawlers can reach your pages, then measure what assistants say and send.",
    objectives: ["Tell search, training and user-triggered bots apart", "Find blocks that robots.txt doesn't show", "Run a monthly prompt check and read AI traffic in GA4"],
    bridge: "Think of it as deliverability for AI search. A blocked crawler is like a blocked sending domain: the content may be excellent, but it never arrives.",
    body: `## Different bots do different jobs
| Bot | Job | If you block it in robots.txt |
| Googlebot | Google Search, including AI Overviews and AI Mode | You disappear from Google Search |
| OAI-SearchBot | Finds pages for ChatGPT search | You won't appear in ChatGPT search answers, except as a plain navigational link |
| GPTBot | Collects content that may train OpenAI's models | No effect on ChatGPT search |
| ChatGPT-User | Opens a page because a person asked | robots.txt may not apply |
| PerplexityBot | Finds pages for Perplexity search | Your pages may not be surfaced or linked there |

Search and training are separate choices. A company can allow OAI-SearchBot and block GPTBot:

{{User-agent: OAI-SearchBot}}
{{Allow: /}}
{{User-agent: GPTBot}}
{{Disallow: /}}

Names and rules change, so check each company's own documentation before you send a request to a developer.

## Three places a page gets blocked
- **robots.txt:** easy to check. Open yourdomain.com/robots.txt.
- **Firewall or CDN:** robots.txt can say yes while the firewall says no. In July 2025 Cloudflare began blocking AI crawlers by default for new domains, so ask how yours is set.
- **Scripts:** Google can run JavaScript. A December 2024 study by Vercel found that the main OpenAI, Anthropic and Perplexity crawlers didn't. Put prices, specifications and key answers in the HTML that the server sends.

Server logs settle the argument. They show which bot asked for which page and whether it got a 200 (served) or a 403 (refused). Bot names can be faked, so developers should confirm them against the published IP ranges.

## Run a monthly prompt check
Write 20 questions that real buyers ask, and keep the wording fixed. Include **branded** questions ("How much does BukuPro cost?") and **non-branded** ones ("best e-invoice software for small business").

| Record | Why |
| Assistant and date | Answers differ and change |
| Absent, mentioned or cited | A mention has no link. A citation does |
| Tone and accuracy | A wrong price does more harm than no mention |
| Sources cited | Shows which page to correct or which site to approach |
| Competitors named, and their sources | Shows where you're missing |

Report branded and non-branded results separately. Being found by people who already know your name is the easy part.

When an answer is wrong, find the source it cites. Correct your own pages first, then ask the other site for an update.

## Read AI traffic in GA4
In May 2026 GA4 added an **AI Assistant** channel. It's useful, but it doesn't show everything:

| Visit | Where it usually lands |
| A recognised assistant with a referrer | AI Assistant |
| An assistant GA4 doesn't recognise, such as Perplexity when this was checked | Referral |
| Many visits from mobile apps | Direct, because no referrer is passed |
| Clicks from AI Overviews and AI Mode | Organic Search |

A custom channel group can move known referrers into one row. It can't recover visits that arrived without a referrer. Treat the total as a minimum, and look at leads as well as sessions.

## Search Console
- The **Generative AI performance** report shows how often you appear in Google's AI features.
- **Platform properties** let you add your YouTube, Instagram, TikTok or X account and see how its content performs in Google Search. They don't measure views on the platforms themselves.

> Fix access first, then wrong facts, then gaps in content. Reporting improvements come last, because they don't change what a buyer sees.`,
    practice: {
      title: "Where's the problem?",
      prompt: "Each clue comes from an AI visibility check. Decide what kind of problem it is.",
      categories: ["Access", "Wrong facts", "Missing content or mentions", "Measurement"],
      items: [
        ["Server logs show a 403 for every PerplexityBot request", 0, "The firewall is refusing it, whatever robots.txt says."],
        ["An assistant quotes last year's price and cites a directory", 1, "Correct the listing it's using as a source."],
        ["Competitors are cited from a comparison article that doesn't include you", 2, "You're absent from a source that shapes the answer."],
        ["Perplexity visits are listed under Referral", 3, "The visits are real, but they're grouped in a different channel."],
        ["robots.txt disallows OAI-SearchBot", 0, "That keeps your pages out of ChatGPT search answers."],
        ["No page explains how you differ from the best-known alternative", 2, "Buyers ask, and you've given nothing to cite."],
        ["The About page describes a different audience from the product page", 1, "Conflicting facts lead to conflicting answers."],
      ],
    },
    quiz: [
      q("You want to appear in ChatGPT search but not be used for training. What do you do?", ["Block both bots", "Allow OAI-SearchBot and block GPTBot", "Allow GPTBot and block OAI-SearchBot", "Add noindex"], 1, "OpenAI treats the two settings independently."),
      q("robots.txt allows a crawler, but it never gets a page. Where do you look next?", ["The meta description", "The firewall or CDN settings and the server logs", "The keyword list", "Domain Authority"], 1, "Firewalls can refuse a bot that robots.txt allows."),
      q("Where does GA4 count a click from an AI Overview?", ["AI Assistant", "Referral", "Organic Search", "Unassigned"], 2, "It's still a visit from Google Search."),
      q("An assistant gives the wrong price. What's the best first step?", ["Publish ten new articles", "Find the cited source and correct it", "Block the assistant", "Take a screenshot and wait"], 1, "Fixing the source removes the reason for the error."),
    ],
    tool: { href: "/seo-lab/ai-visibility", label: "Practise the AI visibility audit" },
  },
];
