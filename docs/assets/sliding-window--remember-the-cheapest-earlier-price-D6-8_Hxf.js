const e=`Given the cheapest price on a strictly earlier day and the price today, return [profit if selling today or skipping, cheapest price to remember for tomorrow]. Prices are nonnegative.

**Examples**

\`\`\`text
earlier_low = 7
today = 3
Output = [0, 3]
\`\`\`

\`\`\`text
earlier_low = 2
today = 8
Output = [6, 2]
\`\`\``,t=[{title:"Remember the cheapest earlier price",intuition:"A sale today only needs the cheapest legal earlier purchase. The current price may in turn become the cheapest one for a future sale.",approach:"Find the gain from selling today after the cheapest earlier buy. Return both results.",hints:["Which price can be used only by a future sale?"],code:`function solve(earlierLow, today) {
    const profit = Math.max(0, today - earlierLow);
    const nextLow = Math.min(earlierLow, today);
    return [profit, nextLow];
}`,pythonCode:`def solve(earlier_low, today):
    profit = max(0, today - earlier_low)
    next_low = min(earlier_low, today)
    return [profit, next_low]`,englishPseudocode:{javascript:`FUNCTION remember the cheapest earlier price
    Find the gain from selling today after the cheapest earlier buy
    Allow zero gain from skipping
    Remember the lower of the old and current prices for tomorrow
    Return both results`,python:`FUNCTION remember the cheapest earlier price
    Find the gain from selling today after the cheapest earlier buy
    Allow zero gain from skipping
    Remember the lower of the old and current prices for tomorrow
    Return both results`},walkthrough:`The earlier minimum is 7 and today costs 3.
Selling after that buy would lose 4, so choose profit 0.
Today becomes the new minimum. Return [0, 3].`,pythonWalkthrough:`The earlier minimum is 7 and today costs 3.
Selling after that buy would lose 4, so choose profit 0.
Today becomes the new minimum. Return [0, 3].`,explanation:"Taking the best daily sale gain over the scan handles all legal buy-before-sell pairs without enumerating them.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`earlier_low = 7
today = 3
Output = [0, 3]`}],r=[{args:[7,3],want:[0,3]},{args:[2,8],want:[6,2]}],o={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,o as default,e as descriptionMarkdown,t as solutions};
