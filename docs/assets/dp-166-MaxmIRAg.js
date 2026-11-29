const e=`Using [1, 3, 2, 5] and a fee of 1 per sale, change only the selling payoff in your repeated-trading solution.

prices lists nonnegative daily prices. Deduct the nonnegative fee for every sale.

**Examples**

\`\`\`text
prices = [1, 3, 2, 5]
fee = 1
Output = 3
\`\`\`

\`\`\`text
prices = [5, 2]
fee = 2
Output = 0
\`\`\``,t=[{title:"Trade with a fee",intuition:"Holding a share gives a choice between selling it today and keeping it for tomorrow. Starting empty gives a choice between buying today and waiting. The fee reduces the proceeds of each sale.",approach:"Use the existing holding and cash choices, deducting the fee upon each sale.",hints:["From the selling price, subtract the fee before you compare selling with waiting."],code:`function solve(prices, fee) {
    if (prices.length === 0) return 0;
    let hold = prices[prices.length - 1] - fee;
    let empty = 0;
    for (let day = prices.length - 2; day >= 0; day--) {
        const price = prices[day];
        const sell = price - fee + empty;
        const buy = hold - price;
        hold = Math.max(hold, sell);
        empty = Math.max(empty, buy);
    }
    return empty;
}`,pythonCode:`def solve(prices, fee):
    if not prices:
        return 0
    hold = prices[-1] - fee
    empty = 0
    for day in range(len(prices) - 2, -1, -1):
        price = prices[day]
        sell = price - fee + empty
        buy = hold - price
        hold = max(hold, sell)
        empty = max(empty, buy)
    return empty`,englishPseudocode:{javascript:`FUNCTION trade with a fee
    If there are no days, return zero
    On the last day a share must be sold; an empty trader finishes with zero
    Work back through the earlier days:
        Calculate the proceeds of selling today after the fee and continuing empty tomorrow
        Calculate the proceeds of buying today and continuing with a share tomorrow
        Keep the better choice for each starting situation, including waiting
    Return the best future profit when starting empty`,python:`FUNCTION trade with a fee
    If there are no days, return zero
    On the last day a share must be sold; an empty trader finishes with zero
    Work back through the earlier days:
        Calculate the proceeds of selling today after the fee and continuing empty tomorrow
        Calculate the proceeds of buying today and continuing with a share tomorrow
        Keep the better choice for each starting situation, including waiting
    Return the best future profit when starting empty`},walkthrough:`Prices are [1, 3, 2, 5], with fee 1. Each pair is [holding, empty].
Day 4: selling at 5 credits 4 after the fee → [4, 0].
Day 3: holding is worth 4; buying at 2 earns 4 − 2 = 2 → [4, 2].
Day 2: selling at 3 credits 2 and leaves future profit 2; waiting while empty earns 2 → [4, 2].
Day 1: holding is worth 4; buying at 1 earns 4 − 1 = 3 → [4, 3].
Return the empty starting profit, 3.`,pythonWalkthrough:`Prices are [1, 3, 2, 5], with fee 1. Each pair is [holding, empty].
Day 4: selling at 5 credits 4 after the fee → [4, 0].
Day 3: holding is worth 4; buying at 2 earns 4 − 2 = 2 → [4, 2].
Day 2: selling at 3 credits 2 and leaves future profit 2; waiting while empty earns 2 → [4, 2].
Day 1: holding is worth 4; buying at 1 earns 4 − 1 = 3 → [4, 3].
Return the empty starting profit, 3.`,explanation:"A trade whose rise only covers the fee adds no profit. Waiting through such a price change remains legal.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of trading days"},example:`prices = [1, 3, 2, 5]
fee = 1
Output = 3`}],n=[{args:[[1,3,2,5],1],want:3},{args:[[5,2],2],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
