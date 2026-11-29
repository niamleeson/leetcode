const i=`Return the zero-based position of the first price strictly above limit. Return −1 if no price qualifies.

**Examples**

\`\`\`text
prices = [4, 7, 2]
limit = 5
Output = 1
\`\`\`

\`\`\`text
prices = [5]
limit = 5
Output = -1
\`\`\``,t=[{title:"Find the first label above the limit",intuition:"Keeping the position with each label lets you return the slot instead of its price.",approach:"Scan left to right with each position and return on the first price strictly above the limit.",hints:["Once one label qualifies, can a later label be the first?"],code:`function solve(prices, limit) {
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] > limit) return i;
    }
    return -1;
}`,pythonCode:`def solve(prices, limit):
    for i, price in enumerate(prices):
        if price > limit:
            return i
    return -1`,englishPseudocode:{javascript:`FUNCTION find the first label above the limit
    Visit prices from left to right with their positions
        When the current price exceeds the limit, return its position immediately
    If the strip ends first, report that no price qualified`,python:`FUNCTION find the first label above the limit
    Visit prices from left to right with their positions
        When the current price exceeds the limit, return its position immediately
    If the strip ends first, report that no price qualified`},walkthrough:`For [4, 7, 2] and limit 5, position 0 has 4, which is too small.
Position 1 has 7 and qualifies. Return 1.`,pythonWalkthrough:`For [4, 7, 2] and limit 5, position 0 has 4, which is too small.
Position 1 has 7 and qualifies. Return 1.`,explanation:"Stopping at the first success guarantees that every earlier price was at or below the limit.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of price labels"},example:`prices = [4, 7, 2]
limit = 5
Output = 1`}],e=[{args:[[4,7,2],5],want:1},{args:[[5],5],want:-1},{args:[[],0],want:-1}],n={descriptionMarkdown:i,solutions:t,cases:e};export{e as cases,n as default,i as descriptionMarkdown,t as solutions};
