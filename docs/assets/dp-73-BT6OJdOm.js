const e=`Write the two small tables for total 4 and coins [1, 2]. Processing totals first gives five sequences. Processing types first gives three combinations.

**Examples**

\`\`\`text
coins = [1, 2]
target = 4
Output = [[1, 1, 2, 3, 5], [1, 1, 2, 2, 3]]
\`\`\`

\`\`\`text
coins = [2]
target = 3
Output = [[1, 0, 1, 0], [1, 0, 1, 0]]
\`\`\``,n=[{title:"Choose the loop order",intuition:"The amount-first table separates sequences by the final coin. The coin-first table introduces types in a fixed order, counting each multiset once. Return both full tables for comparison.",approach:"Build one table in each loop order and compare the answers at the same targets.",hints:["Does the outside loop fix the target amount or the latest legal coin type?"],code:`function solve(coins, target) {
    const ordered = Array(target + 1).fill(0);
    const grouped = Array(target + 1).fill(0);
    ordered[0] = 1;
    grouped[0] = 1;
    for (let amount = 1; amount <= target; amount++) {
        for (const coin of coins) {
            if (coin <= amount) {
                ordered[amount] += ordered[amount - coin];
            }
        }
    }
    for (const coin of coins) {
        for (let amount = coin; amount <= target; amount++) {
            grouped[amount] += grouped[amount - coin];
        }
    }
    return [ordered, grouped];
}`,pythonCode:`def solve(coins, target):
    ordered = [0] * (target + 1)
    grouped = [0] * (target + 1)
    ordered[0] = 1
    grouped[0] = 1
    for amount in range(1, target + 1):
        for coin in coins:
            if coin <= amount:
                ordered[amount] += ordered[amount - coin]
    for coin in coins:
        for amount in range(coin, target + 1):
            grouped[amount] += grouped[amount - coin]
    return [ordered, grouped]`,englishPseudocode:{javascript:`FUNCTION choose the loop order
    Give both tables one empty payment for zero
    For each positive amount:
        Add earlier sequence counts for each possible final coin
    For each denomination:
        Visit affordable amounts upward and add the combinations using this type
    Return the ordered table followed by the unordered table`,python:`FUNCTION choose the loop order
    Give both tables one empty payment for zero
    For each positive amount:
        Add earlier sequence counts for each possible final coin
    For each denomination:
        Visit affordable amounts upward and add the combinations using this type
    Return the ordered table followed by the unordered table`},walkthrough:`For target 4, ordered counts start at 1. Amount 1 gets 1; amount 2 gets 1+1=2; amount 3 gets 2+1=3; amount 4 gets 3+2=5.
For unordered counts, coin 1 produces [1, 1, 1, 1, 1]. Coin 2 raises amounts 2, 3 and 4 to 2, 2 and 3.
Return [[1, 1, 2, 3, 5], [1, 1, 2, 2, 3]].`,pythonWalkthrough:`For target 4, ordered counts start at 1. Amount 1 gets 1; amount 2 gets 1+1=2; amount 3 gets 2+1=3; amount 4 gets 3+2=5.
For unordered counts, coin 1 produces [1, 1, 1, 1, 1]. Coin 2 raises amounts 2, 3 and 4 to 2, 2 and 3.
Return [[1, 1, 2, 3, 5], [1, 1, 2, 2, 3]].`,explanation:"The numerical difference measures which orderings were merged when coins were introduced one denomination at a time.",timeComplexity:"O((K + 1) × (T + 1))",spaceComplexity:"O(T + 1)",variables:{K:"Number of distinct positive denominations.",T:"Target amount."},example:`coins = [1, 2]
target = 4
Output = [[1, 1, 2, 3, 5], [1, 1, 2, 2, 3]]`}],o=[{args:[[1,2],4],want:[[1,1,2,3,5],[1,1,2,2,3]]},{args:[[2],3],want:[[1,0,1,0],[1,0,1,0]]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
