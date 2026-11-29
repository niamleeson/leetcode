const n=`For total 3, first count combinations using only ones, then allow twos. Each multiset should be counted once.

**Examples**

\`\`\`text
coins = [1, 2]
target = 3
Output = [1, 2]
\`\`\`

\`\`\`text
coins = [2, 3]
target = 4
Output = [1, 1]
\`\`\`

\`\`\`text
coins = [2]
target = 0
Output = [1]
\`\`\``,t=[{title:"Count combinations by allowed types",intuition:"After finishing each denomination, the row counts unordered purchases using only the types seen so far. Return the target count at the end of each stage.",approach:"Introduce each denomination once and increase the amount within that denomination’s pass.",hints:["After processing only ones, what kinds of purchases are represented in the row?"],code:`function solve(coins, target) {
    const ways = Array(target + 1).fill(0);
    ways[0] = 1;
    const stages = [];
    for (const coin of coins) {
        for (let amount = coin; amount <= target; amount++) {
            ways[amount] += ways[amount - coin];
        }
        stages.push(ways[target]);
    }
    return stages;
}`,pythonCode:`def solve(coins, target):
    ways = [0] * (target + 1)
    ways[0] = 1
    stages = []
    for coin in coins:
        for amount in range(coin, target + 1):
            ways[amount] += ways[amount - coin]
        stages.append(ways[target])
    return stages`,englishPseudocode:{javascript:`FUNCTION count combinations by allowed types
    Count one empty payment for zero
    For each new coin type:
        Visit amounts upward from its value
        Add purchases formed by attaching this coin to a smaller purchase
        Record the count for the target with the current allowed types
    Return those stage counts`,python:`FUNCTION count combinations by allowed types
    Count one empty payment for zero
    For each new coin type:
        Visit amounts upward from its value
        Add purchases formed by attaching this coin to a smaller purchase
        Record the count for the target with the current allowed types
    Return those stage counts`},walkthrough:`With target 3, start [1, 0, 0, 0].
For coin 1, amounts 1, 2, 3 each gain one way, giving [1, 1, 1, 1]. Record 1.
For coin 2, amount 2 gains one from zero; amount 3 gains one from amount 1. The row becomes [1, 1, 2, 2].
Record 2 and return [1, 2].`,pythonWalkthrough:`With target 3, start [1, 0, 0, 0].
For coin 1, amounts 1, 2, 3 each gain one way, giving [1, 1, 1, 1]. Record 1.
For coin 2, amount 2 gains one from zero; amount 3 gains one from amount 1. The row becomes [1, 1, 2, 2].
Record 2 and return [1, 2].`,explanation:"A combination enters when its latest allowed denomination is used, so permuting the same coins does not create new counts.",timeComplexity:"O((K + 1) × (T + 1))",spaceComplexity:"O(K + T + 1)",variables:{K:"Number of distinct positive coin types.",T:"Target payment total."},example:`coins = [1, 2]
target = 3
Output = [1, 2]`}],e=[{args:[[1,2],3],want:[1,2]},{args:[[2,3],4],want:[1,1]},{args:[[2],0],want:[1]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
