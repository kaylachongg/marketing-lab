import type { Lesson } from "@/lib/types";
import { q } from "./helpers";

export const aiLessons: Lesson[] = [
  {
    id: "ai-workflow", title: "Where AI helps a marketer", minutes: 9, level: "Foundation", skill: "ai-marketing",
    summary: "Choose tasks by how easy the output is to check and what a mistake would cost.",
    objectives: ["Sort tasks by risk and checkability", "Redesign one workflow", "Keep accountability with a person"],
    bridge: "You've automated lifecycle programmes, so you know that automating a bad process only makes it fail faster. The same applies here.",
    body: `## Two questions before you use it
- **How easily can I check the output?** You can judge a headline in seconds. A market size figure might take an hour.
- **What happens if it's wrong?** A weak social caption is a small cost. A false health claim is not.

| | Easy to check | Hard to check |
| Low cost if wrong | Use freely: ideas, variations, summaries of your own notes | Use as a starting point |
| High cost if wrong | Use with human approval | Avoid, or verify every claim |

## Strong uses today
- Turning a long brief into ten distinct ad angles
- Grouping 400 survey comments into themes, then checking a sample by hand
- Adapting one approved message for several channels
- Explaining a formula or drafting a SQL query that you then test
- Challenging your plan: "What would a sceptical CFO ask?"

## Weak uses
- Facts, statistics or quotes without a source
- Final legal, medical or financial claims
- Judging what *your* customers think without giving it customer data

## Redesign the workflow, not the task
Producing ads ten times faster doesn't help if approval still takes a week. Map the process, find the slow step and ask whether AI helps *there*.

> Measure the saving honestly: include the time you spend checking and editing.`,
    practice: {
      title: "How much checking does it need?", prompt: "Sort each AI task.", categories: ["Use freely", "Needs approval", "Verify every claim"],
      items: [
        ["Brainstorm 20 campaign names", 0, "You can judge them instantly."],
        ["Write a claim about a supplement reducing cholesterol", 2, "Health claims are regulated and high risk."],
        ["Draft an email to 40,000 customers", 1, "It's easy to check, but a mistake is public."],
        ["Give the market size of Malaysian e-commerce", 2, "Figures need a real source."],
        ["Summarise your own meeting notes", 0, "You were there and can spot errors."],
      ],
    },
    quiz: [
      q("Which task is best suited to light checking?", ["Quoting market statistics", "Headline variations", "Medical claims", "Contract terms"], 1, "They're quick to judge and cheap if wrong."),
      q("AI writes ads in minutes but approval takes a week. What do you improve?", ["Generate more ads", "The approval step", "The AI model", "The font"], 1, "Speeding up a step that isn't the bottleneck changes nothing."),
    ],
  },
  {
    id: "ai-prompting", title: "Briefing AI like a strategist", minutes: 10, level: "Intermediate", skill: "ai-marketing",
    summary: "A good prompt is a good creative brief: audience, evidence, constraints and what good looks like.",
    objectives: ["Write a structured brief", "Provide evidence and examples", "Iterate with specific feedback"],
    body: `## The six-part brief
| Part | Example |
| Goal | Get Malaysian SME owners to book an e-invoicing demo |
| Audience | Owner of a 5–30 person firm, handles invoicing personally, worried about penalties |
| Evidence | Three customer quotes, product facts, prices |
| Task | Eight search headlines with eight different reasons to click |
| Constraints | 30 characters or fewer, no invented figures, Malaysian English |
| What good looks like | Two past ads that worked, and why |

## Weak and strong
**Weak:** "Write a Facebook ad for our accounting software."
**Strong:** the brief above, plus: "Use only the facts supplied. If you need a fact that isn't there, write [NEEDS FACT] and don't make one up."

The second one gives the model your customers' language. Without it, you get the average of the internet, which is also what your competitors get.

## Iterate with reasons
"Make it better" gives you something different. "Option 3 is closest. Keep the penalty angle, remove the jargon and lead with time saved" gives you something better.

## Reuse what works
Save strong briefs as templates, with your brand voice, banned words and approved claims. That's a team asset. A clever one-off prompt isn't.

> Don't paste personal customer data into an AI tool unless your company has approved the tool for it. Remove names, emails and phone numbers first.`,
    quiz: [
      q("What improves a weak AI ad the most?", ["Adding “be creative”", "Giving customer evidence and constraints", "Using capital letters", "Asking for 100 options"], 1, "Specific inputs create specific outputs."),
      q("How do you reduce invented facts?", ["Ask politely", "Supply facts and ask it to flag gaps", "Use longer prompts", "Ask for confidence"], 1, "It gives the model a permitted alternative to guessing. You still check."),
    ],
    tool: { href: "/ai-marketing#brief", label: "Open the AI brief builder" },
  },
  {
    id: "ai-in-platforms", title: "AI inside ad platforms", minutes: 10, level: "Intermediate", skill: "ai-marketing",
    summary: "The platforms now automate targeting, bidding and creative. Your job moves to inputs and guardrails.",
    objectives: ["Identify what you still control", "Set guardrails", "Evaluate automated features fairly"],
    body: `## What's automated
| Platform feature | Automates | You supply |
| Smart Bidding | The bid in each auction | Accurate conversions and a realistic target |
| AI Max for Search | Search matching, ad text, landing page choice | Good pages, exclusions, text guidelines |
| Performance Max | Channel and audience mix | Assets, product feed, audience signals |
| Advantage+ audience | Who sees the ad | Conversion data, customer lists |

## Your levers now
- **Signal quality.** Send qualified leads or profit instead of raw form fills. Your CRM knowledge matters here.
- **Creative variety.** The system can only choose from what you give it.
- **Guardrails.** Negatives, brand exclusions, URL exclusions, text guidelines.
- **Economics.** Only you know the margins.

## Test a feature fairly
- Use the platform's experiment tool so traffic is split at random.
- Decide the metric and the length in advance.
- Check **quality** as well as cost: cheaper leads can be worse leads.
- Read the search terms or placements afterwards.

> Platforms recommend features that may also raise your spending. A high "optimisation score" isn't a business result. Judge each recommendation on your own numbers.`,
    practice: {
      title: "Yours or the platform's?", prompt: "Who's best placed to handle each?", categories: ["Platform automation", "You"],
      items: [
        ["Adjusting the bid for a 9 pm mobile search in Ipoh", 0, "Millions of small decisions suit automation."],
        ["Deciding that a lead is worth RM144", 1, "It depends on your margin and close rate."],
        ["Banning the phrase “cheapest in Malaysia”", 1, "Brand and legal judgement."],
        ["Choosing which of 12 headlines to show", 0, "It's a high-volume matching task."],
      ],
    },
    quiz: [
      q("What's your most valuable input to Smart Bidding?", ["More keywords", "Accurate, business-relevant conversion data", "A higher optimisation score", "Daily target changes"], 1, "It optimises for exactly what you report."),
      q("How do you test AI Max fairly?", ["Turn it on and compare with last month", "Run a controlled experiment and check lead quality", "Ask support", "Watch optimisation score"], 1, "A before-and-after comparison mixes in seasonality."),
    ],
  },
  {
    id: "ai-governance", title: "Quality, risk and responsible use", minutes: 9, level: "Advanced", skill: "ai-marketing",
    summary: "A review process that catches invented facts, off-brand copy and privacy mistakes before customers do.",
    objectives: ["Review AI output systematically", "Write a one-page team policy", "Handle personal data properly"],
    body: `## A five-check review
- **True?** Every number, quote, name and claim has a source.
- **Allowed?** It meets platform policy, advertising standards, copyright and privacy rules.
- **Us?** It sounds like the brand and couldn't come from any competitor.
- **Fair?** No stereotypes, and it suits a multi-ethnic, multi-religious audience.
- **Useful?** A customer would be glad to have read it.

## Common failures
| Failure | Example | Prevention |
| Invented proof | "Trusted by 10,000 clinics" | Supply approved claims only |
| False urgency | "Only 3 left!" when it isn't true | Ban it in the brief |
| Generic voice | "Unlock your potential in today's fast-paced world" | Examples and a banned list |
| Privacy | A customer export pasted into a chatbot | Approved tools, anonymised data |

## A one-page policy
- Tools approved for company data
- What may never be entered, such as personal data or unreleased results
- What needs human approval before publishing
- When to tell people that content is AI-generated
- Who's responsible when something goes wrong: a named person, never "the AI"

> Malaysia's Personal Data Protection Act applies to customer data whichever tool processes it. Check with whoever owns privacy at your company.`,
    quiz: [
      q("An AI draft says “Trusted by 10,000 clinics”. You have 340. What do you do?", ["Publish, it's marketing", "Correct it to a figure you can prove", "Say “thousands”", "Add an asterisk"], 1, "False claims mislead customers and create legal risk."),
      q("Who's accountable for a wrong AI-generated ad?", ["The AI vendor", "The person who approved it", "Nobody", "The platform"], 1, "Accountability stays with a named person."),
    ],
    tool: { href: "/ai-marketing#review", label: "Practise reviewing AI copy" },
  },
];
