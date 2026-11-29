const t=`Switch to moves worth 1, 3, or 4. For a target of 6, compare the first choices 4 and 3 using your minimum-count solver.

**Examples**

\`\`\`text
target = 6
first_coins = [4, 3]
Output = [3, 2]
\`\`\`

\`\`\`text
target = 2
first_coins = [3, 1]
Output = [null, 2]
\`\`\``,n=[{title:"Find a counterexample to the largest coin first",intuition:"Fix a candidate first coin, then compare the fewest coins required for what remains. The allowed denominations are 1, 3 and 4; first_coins lists candidate first choices from those denominations.",approach:"Find the minimum cost of each smaller amount, then query the remainder for each fixed first coin.",hints:["What can you buy with the amount left after choosing 4 first?"],code:`function solve(target, firstCoins) {
    const coins = [1, 3, 4];
    const best = Array(target + 1).fill(0);
    for (let amount = 1; amount <= target; amount++) {
        best[amount] = amount;
        for (const coin of coins) {
            if (coin <= amount) {
                best[amount] = Math.min(best[amount], 1 + best[amount - coin]);
            }
        }
    }
    const costs = [];
    for (const first of firstCoins) {
        if (first > target) {
            costs.push(null);
        } else {
            costs.push(1 + best[target - first]);
        }
    }
    return costs;
}`,pythonCode:`def solve(target, first_coins):
    coins = [1, 3, 4]
    best = [0] * (target + 1)
    for amount in range(1, target + 1):
        best[amount] = amount
        for coin in coins:
            if coin <= amount:
                best[amount] = min(best[amount], 1 + best[amount - coin])
    costs = []
    for first in first_coins:
        if first > target:
            costs.append(None)
        else:
            costs.append(1 + best[target - first])
    return costs`,englishPseudocode:{javascript:`FUNCTION find a counterexample to the largest coin first
    Give zero amount a cost of zero
    Fill each amount from small to large
        Start with paying in ones
        For each coin that fits, keep the cheapest cost of the remainder plus one
    For each proposed first coin:
        Record no answer if too large, otherwise add one to the best cost left
    Return the costs in proposal order`,python:`FUNCTION find a counterexample to the largest coin first
    Give zero amount a cost of zero
    Fill each amount from small to large
        Start with paying in ones
        For each coin that fits, keep the cheapest cost of the remainder plus one
    For each proposed first coin:
        Record no answer if too large, otherwise add one to the best cost left
    Return the costs in proposal order`},walkthrough:`Amounts 0 through 6 need [0, 1, 2, 1, 1, 2, 2] coins.
Starting with 4 leaves 2. Only two ones fit, making 3 coins total.
Starting with 3 leaves 3. One more 3 fits, making 2 total.
Return [3, 2].`,pythonWalkthrough:`Amounts 0 through 6 need [0, 1, 2, 1, 1, 2, 2] coins.
Starting with 4 leaves 2. Only two ones fit, making 3 coins total.
Starting with 3 leaves 3. One more 3 fits, making 2 total.
Return [3, 2].`,explanation:"The smaller remainder left by a larger coin may be more expensive to finish when its denominations fit poorly.",timeComplexity:"O(A + K)",spaceComplexity:"O(A + K)",variables:{A:"Target amount.",K:"Number of proposed first coins."},example:`target = 6
first_coins = [4, 3]
Output = [3, 2]`}],o=[{args:[6,[4,3]],want:[3,2]},{args:[2,[3,1]],want:[null,2]}],e={descriptionMarkdown:t,solutions:n,cases:o};export{o as cases,e as default,t as descriptionMarkdown,n as solutions};
