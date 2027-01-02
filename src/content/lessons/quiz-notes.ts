/**
 * Why each wrong option is wrong. One list for each quiz question, in the order the wrong options appear
 * (skip the right answer). The quiz shows the note for the option that was picked.
 */
export const QUIZ_NOTES: Record<string, string[][]> = {
  "gads-auction": [
    ["Positions aren't shared out in turns. Every search is scored again, and the best score wins.", "Budget decides how often you can enter auctions, not who wins one.", "A low bid is never an advantage in itself. It only works here because quality makes up for it."],
    ["RM6 is the most you've allowed, not a fixed price.", "Tax can appear on your invoice, but it isn't part of the auction price.", "Google doesn't average bids. Your price depends on your own quality and the advertisers just below you."],
    ["More budget buys more clicks at the same high price. It doesn't make any of them cheaper.", "Search partners show your ad in more places, but the ad would still be a poor match.", "The hour isn't the problem. A 3 out of 10 means the ad or page doesn't fit the search at any time of day."],
  ],
  "gads-structure": [
    ["Headlines belong to an ad, and ads sit inside an ad group.", "Keywords sit inside an ad group, so each group can match one need.", "The final URL is the page an ad sends people to, so it's set on the ad or keyword."],
    ["Google lets you mix them. Separating them is for your own clarity.", "You pay for brand clicks too, although they're usually cheaper.", "How you organise campaigns doesn't change how many people search."],
    ["RM3,000 split 12 ways is RM250 each, too little for any of them to learn from.", "One ad can't fit every keyword, so relevance and quality drop.", "The split gives each state very little data. You can target all of Malaysia in one campaign."],
  ],
  "gads-keywords": [
    ["That's true of normal keywords, which match close variants. Negatives are stricter: only the word you typed, plus misspellings.", "Negatives behave the same way on every device.", "Changing the match type doesn't help. No negative match type covers plurals."],
    ["More headlines make a better ad, but they don't tell Google which searches lead to sales.", "Search partners add more places to show. They don't make broad match any more accurate.", "A high budget without good tracking lets broad match waste more money, faster."],
    ["You'd block a search that may be good. Four clicks is far too few to know.", "Pausing the group stops every keyword in it because of one unproven term.", "There's no evidence yet that it works, so paying more is a guess."],
  ],
  "gads-rsa": [
    ["You can go up to 30. Stopping at 25 is fine, but it isn't the limit.", "60 is roughly the length of an SEO page title, not an ad headline.", "90 is the limit for descriptions."],
    ["Ad strength never looks at sales. An Excellent ad can still fail to convert.", "It could be, but the rating can't tell you that. Check tracking separately.", "Budget isn't given out by ad strength. You set it."],
    ["Pinning everything stops Google from testing combinations, which is the main benefit of this format.", "Pinning doesn't lower CPC. Fewer combinations can even make the ad less relevant.", "There are good reasons, such as wording the law says must always show."],
  ],
  "gads-quality": [
    ["Page speed belongs to landing page experience, and that part is already fine. You'd be fixing something that isn't broken.", "A higher bid can win more auctions, but the ad would still not match the search. You'd pay more for the same weak ad.", "Negatives stop unwanted searches. Here the searches are fine. It's the ad that doesn't answer them."],
    ["The score is lower, but only RM8 is at stake. Even a perfect fix would save a few ringgit.", "This is where you spend the most, but 9 out of 10 is already excellent, so there's almost nothing left to improve.", "No impressions means nobody saw the ad and nothing was spent. There's no money to save yet."],
    ["You'd switch off something that brings customers at half the price you were willing to pay.", "Broad match reaches less related searches. That risks a result that's already good.", "A bid of zero stops the ad, and you'd lose those cheap customers."],
  ],
  "gads-bidding": [
    ["2.5x is break-even for a 40% margin. With a smaller margin you need a higher return.", "This is the margin itself. You have to divide 1 by it.", "That's the percentage with an x after it. The sum is 1 ÷ 0.25."],
    ["A target is an instruction, not a discount. It can't create RM40 leads where they don't exist.", "A low target makes Google bid less, not more.", "It changes quickly, because Google starts skipping auctions it expects to cost too much."],
    ["That's 1% of RM900. The close rate is 10%.", "RM900 is what one customer is worth. You need 10 leads to get one, so each lead is worth a tenth.", "That's the close rate read as ringgit."],
  ],
  "gads-tracking": [
    ["The ID only identifies an order. It plays no part in the price of a click.", "Quality Score looks at your ad and page, not your tracking setup.", "Broad match works without it, although clean data does help bidding."],
    ["RM30 is the cost of any lead. Only 1 in 10 of them is any good.", "RM300 is right for A (RM30 ÷ 10%), but B is cheaper at RM120.", "They'd be equal only if the same share of leads qualified. Here it's 10% against 50%."],
    ["A primary conversion is what bidding works towards, so a lot changes.", "Google reviews the ad and page, not your choice of conversion.", "Your budget stays where you set it. What changes is who it's spent on."],
  ],
  "gads-optimise": [
    ["40 is the number of conversions, not the cost of one.", "RM96,000 is what you get by multiplying. CPA needs spend divided by conversions.", "Check the division: 2,400 ÷ 100 is 24, but there were 40 conversions."],
    ["Lower bids would win fewer of the auctions that are making you money.", "Improving weak ads is useful, but it isn't what limits you. The budget runs out while results are good.", "Exact match narrows your reach. You want more of this traffic, not less."],
    ["You can make as many edits as you like. The problem is what you learn from them.", "Editing doesn't raise the price by itself.", "Changing settings doesn't wipe Quality Score."],
  ],
  "meta-delivery": [
    ["Bid is one of the three parts: how much you'd pay for the result.", "This is a main part: how likely this person is to do what you want.", "Ad quality counts. It includes feedback from people who hide or report the ad."],
    ["That divides by 100 clicks. 1% of 1,000 impressions is 10 clicks.", "RM20 is the price of 1,000 impressions, not one click.", "RM5 would mean 4 clicks. 1% of 1,000 is 10."],
    ["Price isn't the reason. It depends on the audience and competition.", "Search ads are almost entirely text.", "Meta usually charges per impression, which is another reason a weak ad costs more."],
  ],
  "meta-objectives": [
    ["Cheap clicks come from people who like clicking. Meta won't look for buyers unless you ask it to.", "Awareness finds people who may remember the ad, not people likely to buy.", "Engagement finds people who like, comment or message. That isn't a sale."],
    ["Awareness drops the purchase goal completely. Stay as close to buying as the data allows.", "Two purchases a week split across ten ad sets gives each one almost nothing to learn from.", "You still need to count purchases. You're only changing what Meta optimises for."],
    ["Cheaper per lead, but only 1 in 20 is good. Say RM20 a lead: RM20 ÷ 5% = RM400 for a good one.", "Half the price doesn't balance a fifth of the quality.", "You have what you need: compare cost ÷ share that qualifies."],
  ],
  "meta-audiences": [
    ["This mixes great customers with people who never bought. Meta would copy the mix.", "Most visitors leave without buying, so this pattern is mostly non-buyers.", "They like free prizes. You'd get more people who enter competitions."],
    ["The objective changes who Meta looks for, not how often the same people see the ad.", "CPM is a price. Cheap impressions don't explain why the same people see them.", "More placements usually spread the ad out. The cause is too few people."],
    ["A value rule lowers your bid, but your ad can still appear there.", "You'd spend less everywhere, and some would still go to Audience Network.", "Video can run on Audience Network too."],
  ],
  "meta-creative": [
    ["A high hook rate means the opening is already working.", "People are watching and clicking, so you're reaching people who are interested.", "CPM is what you pay to be seen. It can't explain people leaving after the click."],
    ["Fatigue comes from people seeing the ad more often, so frequency rises.", "A rising CTR means people respond better, the opposite of fatigue.", "Falling CPM only means cheaper impressions. Fatigue shows in how people respond."],
    ["Button colour changes very little, so you'd need a huge amount of data to see a difference.", "The message is the same each time. You learn about length, not what persuades.", "Fonts rarely change why someone buys."],
  ],
  "meta-budget-learning": [
    ["RM100 buys about 5 leads. Learning needs about 50 in a week.", "RM5,000 would buy about 250 leads, far more than you need to leave learning.", "RM200 buys about 10 leads, still well short of 50."],
    ["Three would need about RM2,250 a week, and each would get only RM200.", "Six ad sets would get RM100 each, or about 7 leads.", "Ten would get RM60 each, or 4 leads. Nothing could learn."],
    ["You'd stop something that's hitting its target because of a label.", "Five copies split the same budget and data, so each learns more slowly.", "Each big change restarts learning, which makes the problem worse."],
  ],
  "meta-measurement": [
    ["This happens with perfect tracking too. Each platform counts any sale it touched.", "Nothing here suggests cancellations. 60 + 55 − 80 = 35 is the overlap.", "GA4's timing doesn't affect what Google and Meta each claim."],
    ["That would need RM36,000 of spend.", "This is upside down: spend ÷ revenue. ROAS is revenue ÷ spend.", "Check the division: 9 × 22,500 is 202,500."],
    ["Click-through needs a click on the link. Saving isn't one.", "Saving is an interaction, and Meta counts it for a day.", "Meta claims this sale, even though your other reports may show it as direct or organic."],
  ],
  "seo-fundamentals": [
    ["Bidding belongs to ads. You can't bid for an unpaid position.", "Serving comes last: it's the moment the results are shown.", "Caching is storing a copy to load faster. It isn't a step towards ranking."],
    ["This is useful. A noindex tag is a direct instruction to keep the page out.", "This is useful. It shows what Google knows about that exact page.", "This is useful. The canonical may be pointing Google to another page."],
    ["Nobody controls Google's order, so nobody can promise a position or a date.", "Growth is likely with good work, but demand and competitors can change it.", "New pages need time to be crawled, indexed and trusted."],
  ],
  "seo-keywords": [
    ["A big number is tempting, but 10,000 visitors who'll never buy are worth nothing.", "It tells you how hard it is, not whether it's worth doing. Check value first.", "CPC hints at commercial value, but it's what advertisers pay, not what it's worth to you."],
    ["Two pages would compete with each other for the same search.", "Similar results don't make a topic bad. They only show it's one topic.", "You could use ads too, but the overlap tells you about pages, not channels."],
    ["Google doesn't require it. It's about reaching people who search that way.", "Some are less competitive, but not always. Check each one.", "Language has no effect on page speed."],
  ],
  "seo-intent": [
    ["Navigational means looking for a specific site, such as “hubspot login”.", "Transactional means ready to act now, such as “buy” or “book”. “Best” shows they're still choosing.", "Informational means learning, such as “what is a crm”. This person already knows they want one."],
    ["For information, Google usually shows guides and definitions, not a map.", "A penalty affects a site's ranking. It doesn't add a map.", "The map tells you about location, not how many people search."],
    ["The words aren't the problem. People want a guide, and this is a product page.", "Links can't fix the wrong type of page, and buying them breaks Google's rules.", "A new URL leaves the same page that doesn't fit."],
  ],
  "seo-onpage": [
    ["It isn't a direct ranking factor. It helps by getting more people to click.", "Indexing is controlled by noindex, not the description.", "That's a separate canonical tag."],
    ["It could belong to any business. It doesn't say what service, where or why.", "Repeating words reads like spam and gives nobody a reason to click.", "It wastes the most visible line on a greeting."],
    ["No percentage is right. Counting words makes the writing worse.", "At 5% most text sounds repetitive, and Google has no target number.", "One word in ten would read like spam."],
  ],
  "seo-technical": [
    ["2.5 seconds is the limit for LCP, which measures loading.", "0.1 is the limit for CLS, which measures how much the layout jumps.", "One second feels slow after a tap. Good is 200 milliseconds."],
    ["A canonical is one line of code, so it doesn't affect speed.", "CPC belongs to ads.", "The risk is serious: your product pages could disappear from Google."],
    ["An error name doesn't tell a developer what to change or why it matters.", "Keywords help writers. A developer needs to know what's broken.", "A date without an explanation leaves them guessing."],
  ],
  "seo-crawling": [
    ["This stops Google from reading the page, so it never sees a noindex. The URL can still be listed if other sites link to it.", "A sitemap is a list of suggestions. Google can find and index the page without it.", "It tells Google the pages are the same, which isn't true, and it's only a hint."],
    ["A server error would stop the crawl. Here Google reached the page.", "Google already found the page, so the sitemap isn't the problem.", "Speed rarely decides this. Google read the page and didn't think it was worth storing."],
    ["Google often follows it, but it can choose another page if other signals disagree.", "It works the same on every device.", "It applies to pages."],
  ],
  "seo-backlinks": [
    ["Anyone can get a directory listing, so 500 of them prove very little.", "Footer links aren't chosen by an editor, and readers ignore them.", "You placed it yourself, so it isn't a recommendation."],
    ["Canonical tells Google which version of a page is the main one. It isn't for paid links.", "noindex hides a whole page from Google. It doesn't mark a link.", "An unmarked paid link breaks Google's rules and risks a penalty."],
    ["Google has said it doesn't use this score.", "Search Console shows your links and clicks, but it has no such score.", "It's a number from an SEO tool, with no official standing."],
  ],
  "seo-content": [
    ["A new blog starts with no trust or history, so it's usually the slowest way.", "Changing domain risks losing the rankings you already have.", "Tags often create thin pages that help nobody."],
    ["They compete with each other, and Google may not know which to show.", "You'd remove all three and lose the traffic.", "Translation makes three overlapping posts in another language."],
    ["Longer isn't better if it says the same things.", "Repetition doesn't add anything for the reader.", "Quick is good for you, but it gives readers no reason to choose your page."],
  ],
  "seo-internal": [
    ["Backlinks come from other sites. An orphan has no links from your own site.", "A deleted page shows a 404 error. An orphan still exists.", "Images have nothing to do with it."],
    ["Few people read it, and it has nothing to do with the topic.", "Links that visitors can't see break Google's spam policy.", "Repeating it everywhere makes it meaningless and annoys readers."],
    ["It doesn't say what you'd read more about.", "“This page” could be anything.", "A raw address tells nobody what's on the page."],
  ],
  "seo-local": [
    ["You can build prominence with reviews, links and local coverage.", "You can improve relevance with the right category, services and details.", "You can ask customers for honest reviews."],
    ["UTM tags are for your reports. They don't change ranking.", "They're optional.", "They don't affect speed."],
    ["Swapping the town name into the same text is exactly what makes these pages low quality.", "Length doesn't help if the content is the same for every branch.", "Links can't make an unhelpful page useful."],
  ],
  "seo-gsc": [
    ["A penalty would bring fewer clicks. Clicks rose.", "The pattern has a normal explanation, so don't assume an error.", "Bots don't explain more clicks along with a lower average."],
    ["You're already third. Links help you climb, but people see you and don't click.", "You'd lose the clicks you have.", "noindex would remove the page from Google."],
    ["Nothing suggests bad links. Disavowing by mistake can do harm.", "That's a huge job before you know there's a problem.", "It's risky and permanent, and it may only be the holidays."],
  ],
  "seo-audits": [
    ["Alt text helps, but it's a small fix compared with pages that can't appear at all.", "Links don't matter yet if Google can't index the page.", "Word count isn't a goal at any stage."],
    ["1,240 lines hide the three that matter.", "The owner is paying for an answer. Some of those warnings could be costing sales.", "A score doesn't tell anyone what to do."],
    ["It uses jargon, and gives no cause, size or action.", "Which errors, on which pages?", "It's a wish, not a finding."],
  ],
  "sem-paid-search": [
    ["Quality Score is for ads. It has no effect on unpaid rankings.", "Ads data doesn't help you buy links, and bought links break Google's rules.", "It adds to keyword research. It doesn't replace it."],
    ["Google keeps the two systems separate, so you can't buy a ranking.", "The amount you spend makes no difference.", "It's the same on every device."],
    ["The opposite: you nearly kept every click without paying.", "Organic results picked up most of the clicks, so SEO is doing its job.", "A small drop like this is a believable result."],
  ],
  "sem-keyword-strategy": [
    ["That would need a 10% conversion rate.", "That's a quarter of the 400 clicks. Only 5% convert.", "That would be 2% of the clicks."],
    ["Keywords are free to add. Clicks cost money.", "CPM is the price of impressions. The number of keywords doesn't improve it.", "Broad match has no limit on keywords."],
    ["You'd lose about RM150 on every customer.", "More keywords won't fix a product that costs more to sell than it earns.", "Twice the budget means twice the loss."],
  ],
  "seo-geo": [
    ["Google says you don't need one for its AI features.", "There's no special markup for this. Normal structured data is fine.", "There's no minimum length."],
    ["An AI can write a definition without you.", "Common tips are everywhere, so it has no need to cite yours.", "It repeats what's already available."],
    ["Answers change from one day to the next, so one picture proves little.", "It's a tool's estimate about links. It says nothing about assistants.", "Total sessions mix every channel together."],
    ["Mass-produced variations risk breaking Google's scaled content abuse policy.", "Hidden text breaks Google's spam policies.", "Shorter doesn't help if the follow-up questions go unanswered."],
  ],
  "seo-ai-access": [
    ["Blocking the search bot also keeps you out of ChatGPT search.", "This is the wrong way round: you'd allow training and block search.", "noindex takes you out of Google as well, and it isn't how you separate these bots."],
    ["The description doesn't decide whether a bot gets in.", "Keywords don't matter if the page can't be reached.", "It's an estimate about links and has nothing to do with access."],
    ["That channel is for visits from separate assistants, such as ChatGPT.", "Referral is for links on other websites. Google counts as search.", "GA4 recognises Google, so it isn't unassigned."],
    ["New articles don't remove the wrong price it's reading.", "Blocking stops it reading your correct page too.", "A record is useful, but waiting leaves the wrong price in place."],
  ],
  "an-ga4": [
    ["Email was the source of the later visit. “First user source” never changes after the first visit.", "Direct means GA4 had no source. Here it knows Instagram.", "This field holds one value: the first."],
    ["Ten seconds is only one of three ways to qualify. A key event is another.", "The device makes no difference.", "Two page views is another way to qualify, but one is enough."],
    ["Bots can add noise, but they don't cause this label.", "Slow pages lose visitors. They don't change the channel.", "Blockers stop visits from being recorded at all."],
  ],
  "an-gtm": [
    ["Any speed difference is tiny. Accuracy is the reason.", "It usually does need a developer to set it up. It's worth it.", "Consent rules apply to both."],
    ["Order value is fine. It's what you need for revenue.", "A form's name doesn't identify a person.", "Currency is needed for correct revenue."],
    ["Old versions are your way back if something breaks. Keep them.", "More tags mean more to check.", "Consent must stay on. Turning it off could break privacy rules."],
  ],
  "an-events": [
    ["It works for one form only. Every new form would need a new event name.", "Nobody will know what click1 means in six months.", "Putting the place and year in the name creates a new event each year."],
    ["Both can be working properly and still differ.", "GA4 does include visits from ads.", "Ads counts conversions, not impressions, in that column."],
    ["With 30, the important ones get lost.", "If everything is key, the word means nothing.", "Without any, you can't see what's working."],
  ],
  "an-utm": [
    ["GA4 doesn't know “eblast”, so the visit lands in Unassigned.", "That looks like a campaign name. Put it in utm_campaign.", "EDM is common in Malaysia, but GA4's rules don't recognise it."],
    ["It does harm: GA4 treats it as a new source.", "UTMs don't remove pages from Google.", "You'd lose the real source. Use an event to track banner clicks."],
    ["The tool is fine. It's reporting exactly what was typed.", "More campaigns with mixed names would add to the mess.", "Cookies have nothing to do with spelling."],
  ],
  "an-attribution": [
    ["GA4 removed Linear in November 2023.", "GA4 removed Time decay in November 2023.", "GA4 removed Position-based in November 2023."],
    ["Brand clicks are often cheap, but that isn't why they get the credit.", "Attribution follows clicks, not impressions.", "The model follows a simple rule: the last click gets everything."],
    ["It shows what came last, not what made the difference.", "It shares credit more cleverly, but it only studies people who were reached.", "It splits credit equally. That's a rule, not evidence."],
  ],
  "an-metrics": [
    ["That would mean only 2 clicks. 2% of 1,000 is 20.", "You may have multiplied 20 by 2%. Divide the cost by the number of clicks.", "That would be 5 clicks. 2% of 1,000 is 20."],
    ["That's 2 × 4. At 4%, you need 25 clicks for one conversion, and 25 × RM2 = RM50.", "That's 40 clicks. You need 1 ÷ 0.04 = 25.", "That multiplies. Divide CPC by the conversion rate."],
    ["RM2.20 of sales leaves RM0.88 after costs, but the ad cost RM1.", "Break-even is 2.5x. 2.2x is below it.", "Margin and ROAS are all you need for this one."],
  ],
  "an-cvr": [
    ["That would be about 103 purchases out of 540.", "Half would be 270 purchases. There were 190.", "That would be about 151 purchases."],
    ["Errors are possible, but this happens naturally when the mix of visitors changes.", "Higher prices would lower the rate on each device.", "It surprises everyone, but it's normal when two groups convert differently."],
    ["A big drop early on is often normal, because many visitors are only browsing.", "Early visitors have shown the least interest, so fixes there usually earn less.", "Easy isn't the same as valuable."],
  ],
  "an-reporting": [
    ["A chart can still only describe what happened.", "27.43% says no more than 27%.", "Longer isn't clearer."],
    ["Three leads is a small change. This would cause panic over chance.", "Hiding it costs trust when someone notices.", "It isn't true."],
    ["Founders want the answer first. Put the method at the end.", "Daily detail hides the point.", "Add short definitions later, if they're needed."],
  ],
  "an-data-studio": [
    ["This gives a campaign with 100 impressions the same say as one with 100,000.", "That shows only your best campaign.", "Adding rates can give over 100%."],
    ["A currency change wouldn't exactly double it.", "The source data would show that too. This only happened after blending.", "A filter usually removes rows. It doesn't double them."],
    ["Looker is Google's separate paid product.", "That was the name until April 2026.", "No product has this name."],
  ],
  "an-excel-sql": [
    ["WHERE runs before grouping, so the total doesn't exist yet.", "ORDER BY only sorts.", "LIMIT only sets how many rows you see."],
    ["INNER JOIN keeps only customers who have an order.", "CROSS JOIN pairs every customer with every order.", "Without a join you can't see who has orders."],
    ["Revenue doesn't double at the moment you run a join.", "Joining tables doesn't convert money.", "NULLs usually make totals smaller, not double."],
  ],
  "an-ab": [
    ["This is the most common mistake. The p-value doesn't give the chance that B is better.", "It says nothing about how much better.", "A low p-value is a clear result, not a broken test."],
    ["The effect is tiny. You'd need tens of thousands of visitors to see it.", "Too small to notice with 3,000 visitors.", "300 visitors each is far too few."],
    ["You may simply not have had enough visitors to see one.", "The result doesn't favour either version.", "Stopping when you like the answer makes false wins likely."],
  ],
  "ai-workflow": [
    ["AI can invent numbers. Every statistic needs its source checked.", "A mistake can hurt someone and break the law, so an expert must check.", "One wrong word can cost money. A lawyer should read it."],
    ["You'd only make the queue for approval longer.", "A better model still waits a week.", "It has nothing to do with the delay."],
  ],
  "ai-prompting": [
    ["The model can't tell what “creative” means for your customer.", "Capitals add emphasis, not information.", "You get 100 versions of the same generic idea."],
    ["Politeness doesn't give it the missing facts.", "Length doesn't help unless the extra words are facts.", "It can sound sure and still be wrong."],
  ],
  "ai-in-platforms": [
    ["More keywords widen your reach, but bidding still learns from conversions.", "The score measures how many suggestions you accepted, not profit.", "Constant changes stop it from settling."],
    ["Last month may have had a sale or a holiday. You can't separate that from the feature.", "Support can explain it, but can't tell you how it performs for you.", "That score can rise while results fall."],
  ],
  "ai-governance": [
    ["Marketing claims still have to be true.", "340 isn't “thousands”. It's still false.", "Small print doesn't make a false claim true."],
    ["Vendors don't take responsibility for what you publish.", "Someone always approved it, even if only by pressing publish.", "The platform can reject the ad, but it's still yours."],
  ],
  "strat-positioning": [
    ["A sentence can inspire people and still fit any competitor.", "Short is nice, but it can still be vague.", "Easy agreement often means it's too safe to guide a choice."],
    ["They aren't choosing between you and the leader yet. They already have something that works well enough.", "Doing nothing new is a real choice, and it's free.", "Possible, but they aren't using one today."],
  ],
  "strat-planning": [
    ["250 is the number of calls. Only half of leads become a call, so double it.", "That's double 50. You still need the 20% close rate.", "Each step is counted once: 50 ÷ 0.2 ÷ 0.5."],
    ["It should save work, not add to the page.", "Finance cares about the budget. The list is for focus.", "It's about choices, not people."],
  ],
  "strat-research": [
    ["People say yes to be kind. It doesn't cost them anything.", "It asks about your ads, not their problem.", "A score for the future is a guess."],
    ["They like you, so they'll tell you what you want to hear.", "You'd never learn what stops people or makes them leave.", "You'd miss why people do buy."],
  ],
  "brand-platform": [
    ["“Friendly” means something different to each writer.", "Long guides don't get read.", "It shows a look, not how to write."],
    ["Every change makes people learn you again.", "The team isn't the audience.", "More colours make each one less recognisable."],
  ],
  "brand-measure": [
    ["One post's likes depend on the post, not on how well people know you.", "That's what you did, not what people remember.", "Size isn't a measure of anything."],
    ["The profit is real, but part of it is borrowed from later.", "Rankings don't depend on brand spend that directly.", "Email still reaches the people you already have."],
  ],
  "content-brief": [
    ["It says how long, not why.", "It says when.", "It's a design detail."],
    ["By then it may be the wrong format for the channel.", "That's a rescue, not a plan.", "Each piece needs its own plan before it's made."],
  ],
  "content-copy": [
    ["A discount means nothing until they want the product.", "They don't know you yet, so they don't care about your history.", "Features only matter once they see the problem."],
    ["Everyone says “amazing”. It adds nothing to believe.", "Extra words hide the point.", "Shouting doesn't convince anyone."],
  ],
  "crm-lifecycle-map": [
    ["Opens show that a subject line worked, not that a user got value. Apple's privacy features inflate them too.", "That's effort, not a result.", "Useful as a warning sign, but it doesn't show growth."],
    ["Newsletters don't tell Google which leads were good.", "A template changes your emails, not bidding.", "Size doesn't help if Google can't tell good leads from bad."],
  ],
  "crm-retention-math": [
    ["That's revenue. Only 40% of it is profit.", "That's the profit from one order. There are three.", "The sum is 3 × 100 × 0.4."],
    ["A row follows one cohort over time. It doesn't compare it with newer ones.", "A total mixes old and new customers.", "An average hides whether things are getting better."],
  ],
  "crm-incrementality": [
    ["That's all the revenue (RM5 × 20,000). Most would have come anyway.", "That's what you'd have earned without the emails (RM4.50 × 20,000).", "The gap is RM0.50, and RM0.50 × 20,000 is RM10,000."],
    ["They chose to leave, so they already behave differently.", "They buy less anyway, so your emails would look better than they are.", "New people behave differently from your usual audience."],
  ],
  "growth-model": [
    ["Ads can feed a loop, but plenty of loops have none.", "The number of steps doesn't matter.", "Going viral is one rare kind of loop."],
    ["You'd pay for more people who leave.", "An icon helps installs, and those are already high.", "PR brings more installs, not more active users."],
  ],
  "growth-cro": [
    ["Without research, a redesign is an expensive guess.", "It's a small detail, not a reason people leave.", "More visitors would leave for the same reason."],
    ["Leads aren't the goal. The sales team now has more calls and no more sales.", "The test worked. It showed you something useful.", "You'd pay for more leads who don't buy."],
  ],
  "growth-ecom": [
    ["That takes 20% off the RM27. The discount comes off the whole RM120 price.", "RM24 is the discount itself. Take it away from RM27.", "27 − 24 = 3."],
    ["Marketplaces often deliver quickly.", "More traffic is usually the benefit.", "It's a small practical detail."],
  ],
  "mt-stack": [
    ["It can save time, but the reason is correct data.", "Email speed isn't affected.", "Vendors don't ask for this."],
    ["The licence is on the quote, so everyone sees it.", "Tax is on the invoice.", "A logo isn't a cost."],
  ],
  "mt-data": [
    ["Hashing hides personal details. It doesn't tell the platform that two events are the same.", "The banner asks for permission. It doesn't remove duplicates.", "A second pixel would add a third copy."],
    ["A hashed email still points to a person, so you still need their permission.", "The same applies to every platform.", "There's no minimum number."],
  ],
  "com-unit-economics": [
    ["That's 4,000 ÷ 100. There are 10 new customers.", "That's the total extra spend, not the cost of one customer.", "That would take 40 new customers."],
    ["It leaves out the people and tools that made the ads work.", "Other channels helped win customers too.", "One month can be unusually good or bad."],
  ],
  "com-budget": [
    ["Looking thorough isn't the goal. A better decision is.", "There's no such rule.", "It should make the risk easier to see."],
    ["By then you've spent the money and want to defend it.", "A whole year of losses is a long wait.", "Without one, weak campaigns keep running."],
  ],
  "lead-stakeholders": [
    ["Reach doesn't tell finance when the money comes back.", "They don't judge the idea. They judge the return.", "Followers don't pay invoices."],
    ["You'd spend money without knowing what it's for.", "A flat no ends the conversation. There may be a real need behind it.", "The agency would have the same question."],
  ],
  "lead-team": [
    ["If you leave them, your data and history stay with them.", "The platform only hosts the account.", "The same risk as an agency, with one person."],
    ["It counts work. All four could fail.", "Nobody can tell when it's done.", "It tells them what to do, not what it should achieve."],
  ],
};
