export const AI_LESSONS = ["ai-workflow", "ai-prompting", "ai-in-platforms", "ai-governance", "seo-geo", "seo-ai-access"];

export const USE_CASES: { task: string; risk: "Low" | "Medium" | "High"; how: string; check: string }[] = [
  { task: "Brainstorm ad angles", risk: "Low", how: "Give it customer quotes and ask for 20 angles in different categories.", check: "Keep only angles that a real customer comment supports." },
  { task: "Group keywords by intent", risk: "Low", how: "Paste the list and define each intent. Ask for a table.", check: "Search ten of them and compare with the real results page." },
  { task: "Summarise reviews or survey answers", risk: "Medium", how: "Remove personal details first. Ask for themes with counts and exact quotes.", check: "Find every quote in the source. Count one theme yourself." },
  { task: "Draft lifecycle emails", risk: "Medium", how: "Supply the segment, trigger, offer and voice examples.", check: "Verify every claim, price, date and merge field." },
  { task: "Write SQL or spreadsheet formulas", risk: "Medium", how: "Describe the tables and the expected output.", check: "Test on a few rows where you already know the answer." },
  { task: "Explain campaign performance", risk: "High", how: "Provide the data and ask for hypotheses, not conclusions.", check: "Recalculate the numbers. AI often states causes that the data can't show." },
  { task: "Health, finance or legal claims", risk: "High", how: "Use it for structure only.", check: "A qualified person must approve the final wording." },
  { task: "Upload customer lists to a public tool", risk: "High", how: "Don't.", check: "Check your company policy, contract terms and the PDPA first." },
];

export const REVIEW_DRAFT = {
  brief: "Email to Kopi Harian subscribers who cancelled because they had too much coffee at home. Facts supplied: subscribers can now choose delivery every two months or a 150 g bag at RM35. No discount is available. Voice: warm, short, plain.",
  parts: [
    { id: "p1", text: "Subject: We've made it easier to keep up", issue: false, why: "It's relevant to why they left, and honest." },
    { id: "p2", text: "In today's fast-paced world, coffee is more than just a beverage.", issue: true, why: "Generic filler. It doesn't match the short, plain voice and delays the point." },
    { id: "p3", text: "You told us the bags were piling up. Fair enough.", issue: false, why: "It uses the actual reason, in the brand's voice." },
    { id: "p4", text: "Studies show that 87% of customers prefer flexible subscriptions.", issue: true, why: "An invented statistic. Nothing in the brief supports it." },
    { id: "p5", text: "You can now get coffee every two months, or choose a smaller 150 g bag for RM35.", issue: false, why: "It matches the facts supplied." },
    { id: "p6", text: "Come back this week and enjoy 20% off your first order.", issue: true, why: "The brief says there's no discount. This would create a promise the business can't keep." },
    { id: "p7", text: "Our beans are clinically proven to improve your focus.", issue: true, why: "An unsupported health claim, and a serious compliance risk." },
    { id: "p8", text: "Choose your new plan", issue: false, why: "A clear action that matches the offer." },
  ],
};
