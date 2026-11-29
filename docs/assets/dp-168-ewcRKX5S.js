const e=`Start trading with no stock and no sale fee. On any short price list, maximize profit with one full waiting day after each sale. Use the fact that the next buying decision after selling is two days ahead.

prices is a list of daily prices. A sale is followed by one full day without a purchase.

**Examples**

\`\`\`text
prices = [1, 3, 1, 3]
Output = 2
\`\`\`

\`\`\`text
prices = [1, 2, 3, 0, 2]
Output = 3
\`\`\`

\`\`\`text
prices = []
Output = 0
\`\`\``,n=[{title:"Trade with a cooldown",intuition:"After selling you receive cash today, wait tomorrow, and can buy again on the following day. The empty-state answer two days ahead already includes all later opportunities.",approach:"When selling, resume decisions after the forced waiting day.",hints:["After a sale today, from which future day may you buy?"],code:`function solve(prices) {
    const n = prices.length;
    const empty = Array(n + 2).fill(0);
    const hold = Array(n + 2).fill(-Infinity);
    for (let day = n - 1; day >= 0; day--) {
        const buy = hold[day + 1] - prices[day];
        const sell = prices[day] + empty[day + 2];
        empty[day] = Math.max(empty[day + 1], buy);
        hold[day] = Math.max(hold[day + 1], sell);
    }
    return empty[0];
}`,pythonCode:`def solve(prices):
    n = len(prices)
    empty = [0] * (n + 2)
    hold = [float('-inf')] * (n + 2)
    for day in range(n - 1, -1, -1):
        buy = hold[day + 1] - prices[day]
        sell = prices[day] + empty[day + 2]
        empty[day] = max(empty[day + 1], buy)
        hold[day] = max(hold[day + 1], sell)
    return empty[0]`,englishPseudocode:{javascript:`FUNCTION trade with a cooldown
    After the last day, finishing empty earns zero and finishing with a share is invalid
    Visit each day from last to first:
        When empty, choose between waiting and buying a share to hold tomorrow
        When holding, choose between waiting and selling before a one-day cooldown
    Return the answer for starting empty on the first day`,python:`FUNCTION trade with a cooldown
    After the last day, finishing empty earns zero and finishing with a share is invalid
    Visit each day from last to first:
        When empty, choose between waiting and buying a share to hold tomorrow
        When holding, choose between waiting and selling before a one-day cooldown
    Return the answer for starting empty on the first day`},walkthrough:`On [1, 3, 1, 3], work backward; each pair gives [holding, empty].
Day 4: sell for 3 or stay empty → [3, 0].
Day 3: keeping is worth 3; buying at 1 earns 2 → [3, 2].
Day 2: selling at 3 forces day 3 off and leaves 0 starting day 4; waiting empty keeps 2 → [3, 2].
Day 1: selling yields 1 + 2 from day 3; buying yields 3 − 1. The pair is [3, 2].
The empty trader returns 2.`,pythonWalkthrough:`On [1, 3, 1, 3], work backward; each pair gives [holding, empty].
Day 4: sell for 3 or stay empty → [3, 0].
Day 3: keeping is worth 3; buying at 1 earns 2 → [3, 2].
Day 2: selling at 3 forces day 3 off and leaves 0 starting day 4; waiting empty keeps 2 → [3, 2].
Day 1: selling yields 1 + 2 from day 3; buying yields 3 − 1. The pair is [3, 2].
The empty trader returns 2.`,explanation:"Jumping over the cooldown prevents the solver from collecting a second profit by buying back too soon.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of trading days"},example:`prices = [1, 3, 1, 3]
Output = 2`}],a=[{args:[[1,3,1,3]],want:2},{args:[[1,2,3,0,2]],want:3},{args:[[]],want:0}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
