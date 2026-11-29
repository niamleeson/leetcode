const n=`For each reachable amount up to 6, store a first coin that led to its minimum count. At 6, a winning first coin is 3.

**Examples**

\`\`\`text
coins = [1, 3, 4]
amount = 6
Output = [null, 1, 1, 3, 4, 1, 3]
\`\`\`

\`\`\`text
coins = [2]
amount = 3
Output = [null, null, 2, null]
\`\`\``,e=[{title:"Remember one winning coin",intuition:"When a first coin improves the minimum, record both its count and its identity. Ties keep the earliest supplied denomination. Index zero and unreachable amounts have no first coin.",approach:"Whenever a coin improves an amount’s minimum, save that coin alongside the count.",hints:["Which extra fact would tell you how the minimum was obtained?"],code:`function solve(coins, amount) {
    const best = Array(amount + 1).fill(null);
    const first = Array(amount + 1).fill(null);
    best[0] = 0;
    for (let value = 1; value <= amount; value++) {
        for (const coin of coins) {
            if (coin <= value) {
                const rest = best[value - coin];
                if (rest !== null) {
                    if (best[value] === null || rest + 1 < best[value]) {
                        best[value] = rest + 1;
                        first[value] = coin;
                    }
                }
            }
        }
    }
    return first;
}`,pythonCode:`def solve(coins, amount):
    best = [None] * (amount + 1)
    first = [None] * (amount + 1)
    best[0] = 0
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                rest = best[value - coin]
                if rest is not None:
                    if best[value] is None or rest + 1 < best[value]:
                        best[value] = rest + 1
                        first[value] = coin
    return first`,englishPseudocode:{javascript:`FUNCTION remember one winning coin
    Give zero a cost of zero and leave other answers unknown
    For each larger amount:
        Try each coin that fits and has a reachable remainder
        If it improves the cost, save both its count and that coin
    Return the first-coin choices for every amount`,python:`FUNCTION remember one winning coin
    Give zero a cost of zero and leave other answers unknown
    For each larger amount:
        Try each coin that fits and has a reachable remainder
        If it improves the cost, save both its count and that coin
    Return the first-coin choices for every amount`},walkthrough:`With coins [1, 3, 4], amount 0 needs no coin.
At amounts 1 and 2 the only winning first coin is 1. At 3 and 4 a single matching coin wins.
At 5, 1 followed by 4 uses two coins. A tied later choice leaves 1 recorded.
At 6, two 3s beat 1 followed by the best for 5. Record 3.
Return [null, 1, 1, 3, 4, 1, 3].`,pythonWalkthrough:`With coins [1, 3, 4], amount 0 needs no coin.
At amounts 1 and 2 the only winning first coin is 1. At 3 and 4 a single matching coin wins.
At 5, 1 followed by 4 uses two coins. A tied later choice leaves 1 recorded.
At 6, two 3s beat 1 followed by the best for 5. Record 3.
Return [null, 1, 1, 3, 4, 1, 3].`,explanation:"The saved denomination names an actual first move on a shortest payment.",timeComplexity:"O(A × K + A)",spaceComplexity:"O(A + 1)",variables:{A:"Target amount.",K:"Number of positive coin denominations."},example:`coins = [1, 3, 4]
amount = 6
Output = [null, 1, 1, 3, 4, 1, 3]`}],t=[{args:[[1,3,4],6],want:[null,1,1,3,4,1,3]},{args:[[2],3],want:[null,null,2,null]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
