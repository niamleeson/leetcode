const e=`Begin empty and finish empty, with at most one share and one action per day. Apply your one-day decision from the end of [1, 3, 2, 5] to the start. The maximum profit is 5.

prices lists nonnegative daily prices. Hold at most one share, with one action per day.

**Examples**

\`\`\`text
prices = [1, 3, 2, 5]
Output = 5
\`\`\`

\`\`\`text
prices = [5, 2]
Output = 0
\`\`\``,t=[{title:"Trade repeatedly",intuition:"Holding a share gives a choice between selling it today and keeping it for tomorrow. Starting empty gives a choice between buying today and waiting.",approach:"Carry the two best future cash amounts backward through the prices.",hints:["Why must both choices for today read the old pair of values?"],code:`function solve(prices) {
    if (prices.length === 0) return 0;
    let hold = prices[prices.length - 1];
    let empty = 0;
    for (let day = prices.length - 2; day >= 0; day--) {
        const price = prices[day];
        const sell = price + empty;
        const buy = hold - price;
        hold = Math.max(hold, sell);
        empty = Math.max(empty, buy);
    }
    return empty;
}`,pythonCode:`def solve(prices):
    if not prices:
        return 0
    hold = prices[-1]
    empty = 0
    for day in range(len(prices) - 2, -1, -1):
        price = prices[day]
        sell = price + empty
        buy = hold - price
        hold = max(hold, sell)
        empty = max(empty, buy)
    return empty`,englishPseudocode:{javascript:`FUNCTION trade repeatedly
    If there are no days, return zero
    On the last day a share must be sold; an empty trader finishes with zero
    Work back through the earlier days:
        Calculate the proceeds of selling today and continuing empty tomorrow
        Calculate the proceeds of buying today and continuing with a share tomorrow
        Keep the better choice for each starting situation, including waiting
    Return the best future profit when starting empty`,python:`FUNCTION trade repeatedly
    If there are no days, return zero
    On the last day a share must be sold; an empty trader finishes with zero
    Work back through the earlier days:
        Calculate the proceeds of selling today and continuing empty tomorrow
        Calculate the proceeds of buying today and continuing with a share tomorrow
        Keep the better choice for each starting situation, including waiting
    Return the best future profit when starting empty`},walkthrough:`Prices are [1, 3, 2, 5]. Each pair below is [starting with a share, starting empty].
Day 4, price 5: sell for 5 or finish empty for 0 → [5, 0].
Day 3, price 2: keep the share for 5; buying now earns 5 − 2 = 3 → [5, 3].
Day 2, price 3: selling earns 3 + 3 = 6; staying empty earns 3 → [6, 3].
Day 1, price 1: keeping earns 6; buying earns 6 − 1 = 5 → [6, 5].
Start empty, so return 5.`,pythonWalkthrough:`Prices are [1, 3, 2, 5]. Each pair below is [starting with a share, starting empty].
Day 4, price 5: sell for 5 or finish empty for 0 → [5, 0].
Day 3, price 2: keep the share for 5; buying now earns 5 − 2 = 3 → [5, 3].
Day 2, price 3: selling earns 3 + 3 = 6; staying empty earns 3 → [6, 3].
Day 1, price 1: keeping earns 6; buying earns 6 − 1 = 5 → [6, 5].
Start empty, so return 5.`,explanation:"A day’s choices depend on tomorrow’s state, so both answers for tomorrow must be available before pricing today.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of trading days"},example:`prices = [1, 3, 2, 5]
Output = 5`}],n=[{args:[[1,3,2,5]],want:5},{args:[[5,2]],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
