const t=`Prices are sorted, distinct positive integers. Choose two different products that cost exactly budget together. Return all [lower price, higher price] pairs, ordered by lower price.

**Examples**

\`\`\`text
prices = [1, 2, 3, 4]
budget = 5
Output = [[1, 4], [2, 3]]
\`\`\`

\`\`\`text
prices = [3]
budget = 6
Output = []
\`\`\`

\`\`\`text
prices = [2, 4, 8]
budget = 10
Output = [[2, 8]]
\`\`\``,e=[{title:"A pair for the picnic",intuition:"Buying two different products fixes their relative index order. Sorted prices tell you when a chosen first product can no longer have an affordable partner.",approach:"Fix each first price and test only later partners. Record exact matches and stop the inner search when its prices have become too high.",hints:["After choosing a first product, can a cheaper partner appear after an over-budget one?"],code:`function solve(prices, budget) {
    const pairs = [];
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            const total = prices[i] + prices[j];
            if (total > budget) {
                break;
            }
            if (total === budget) {
                pairs.push([prices[i], prices[j]]);
            }
        }
    }
    return pairs;
}`,pythonCode:`def solve(prices, budget):
    pairs = []
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            total = prices[i] + prices[j]
            if total > budget:
                break
            if total == budget:
                pairs.append([prices[i], prices[j]])
    return pairs`,englishPseudocode:{javascript:`FUNCTION a pair for the picnic
    Start an empty list of pairs
    For each first product:
        Try only later products as its partner
            If the pair is too expensive, stop trying partners for this first product
            If the pair costs exactly the budget, record its prices
    Return the recorded pairs`,python:`FUNCTION a pair for the picnic
    Start an empty list of pairs
    For each first product:
        Try only later products as its partner
            If the pair is too expensive, stop trying partners for this first product
            If the pair costs exactly the budget, record its prices
    Return the recorded pairs`},walkthrough:`For prices [1, 2, 3, 4] and budget 5, pair 1 with 2 and 3 for totals 3 and 4; record [1,4] at total 5.
With 2, record [2,3] at total 5, then stop at 2+4=6.
With 3, stop at 3+4=7. The final product has no later partner.
Return [[1,4], [2,3]].`,pythonWalkthrough:`For prices [1, 2, 3, 4] and budget 5, pair 1 with 2 and 3 for totals 3 and 4; record [1,4] at total 5.
With 2, record [2,3] at total 5, then stop at 2+4=6.
With 3, stop at 3+4=7. The final product has no later partner.
Return [[1,4], [2,3]].`,explanation:"Increasing indices prevent duplicate purchase pairs. A later price can only raise the total, which makes early stopping safe.",timeComplexity:"O(N² + 1)",spaceComplexity:"O(K + 1)",variables:{N:"Number of products.",K:"Number of returned pairs."},example:`prices = [1, 2, 3, 4]
budget = 5
Output = [[1, 4], [2, 3]]`}],r=[{args:[[1,2,3,4],5],want:[[1,4],[2,3]]},{args:[[3],6],want:[]},{args:[[2,4,8],10],want:[[2,8]]}],n={descriptionMarkdown:t,solutions:e,cases:r};export{r as cases,n as default,t as descriptionMarkdown,e as solutions};
