const e=`On [3, 1, 4], list the legal buy and later sell pairs. Return the best profit.

prices lists the nonnegative price on each day. An unused trade earns zero.

**Examples**

\`\`\`text
prices = [3, 1, 4]
Output = 3
\`\`\`

\`\`\`text
prices = [3, 2, 1]
Output = 0
\`\`\``,n=[{title:"Choose the buying day",intuition:"Buying must happen before selling. Every legal pair appears exactly once if the selling day always starts after the buying day.",approach:"Try each earlier buying day with each later selling day.",hints:["When buying today, which selling days are still legal?"],code:`function solve(prices) {
    let best = 0;
    for (let buy = 0; buy < prices.length; buy++) {
        for (let sell = buy + 1; sell < prices.length; sell++) {
            best = Math.max(best, prices[sell] - prices[buy]);
        }
    }
    return best;
}`,pythonCode:`def solve(prices):
    best = 0
    for buy in range(len(prices)):
        for sell in range(buy + 1, len(prices)):
            best = max(best, prices[sell] - prices[buy])
    return best`,englishPseudocode:{javascript:`FUNCTION choose the buying day
    Begin with the profit of skipping the trade
    For each possible buying day:
        For every later selling day:
            Compute the profit of this pair and retain it if it improves the best
    Return the best profit`,python:`FUNCTION choose the buying day
    Begin with the profit of skipping the trade
    For each possible buying day:
        For every later selling day:
            Compute the profit of this pair and retain it if it improves the best
    Return the best profit`},walkthrough:`Prices [3, 1, 4] give three pairs.
Days 1 and 2 lose 2.
Days 1 and 3 earn 1.
Days 2 and 3 earn 3.
The best moves from 0 to 1 to 3.
Return 3.`,pythonWalkthrough:`Prices [3, 1, 4] give three pairs.
Days 1 and 2 lose 2.
Days 1 and 3 earn 1.
Days 2 and 3 earn 3.
The best moves from 0 to 1 to 3.
Return 3.`,explanation:"The sale must come after the buy. Trying only chronological pairs excludes trades you could never make.",timeComplexity:"O(N²)",spaceComplexity:"O(1)",variables:{N:"number of trading days"},example:`prices = [3, 1, 4]
Output = 3`}],t=[{args:[[3,1,4]],want:3},{args:[[3,2,1]],want:0}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
