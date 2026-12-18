const e="You need to buy n items in order. Starting at index i, buy one item for `single[i]` or the next two items together for `pair[i]`. Each purchase starts where the previous one ended. You must cover the remaining items exactly once.\n\nWrite `solve(single, pair)` to return a table of n + 1 entries. `dp[i]` is the minimum price to buy the items from index i through the last index. `dp[n]` is the price of buying nothing. Both price arrays have length n and contain nonnegative integers. The final `pair` entry is unused because there is no second item to buy. For empty input return `[0]`.\n\n**Examples**\n\n```text\nsingle = [2, 12, 2]\npair = [3, 10, 0]\nOutput = [5, 10, 2, 0]\n```\n\n```text\nsingle = [4, 9, 12]\npair = [2, 3, 0]\nOutput = [7, 3, 12, 0]\n```",t={question:"In the first example the first item alone costs 2 and the first pair costs 3. What other prices do you need to compare those choices? Which end of the table can you fill first?",answer:"A single leaves the suffix starting at 1, while a pair leaves the suffix starting at 2. Add the cheapest total for the appropriate suffix to each immediate price. The empty suffix costs zero, so start there and work toward index 0."},i=[{title:"Find the cheapest way to finish each suffix",intuition:"Each purchase leaves a smaller version of the same problem. If you already know the cheapest way to finish from every later index, there are at most two complete prices to compare at the current index.",approach:"Create an extra slot for the empty suffix. Visit start indices from right to left. First price the single item plus the saved cost at the next index. If a second item exists, also price the pair plus the saved cost two indices ahead. Save the smaller total at the current index.",hints:["Which index marks the first unbought item after a single? Which one marks it after a pair?","At the final item, why would even a zero price in the pair array be ineligible?","Why is buying nothing a valid base case only at index n?"],code:`function solve(single, pair) {
    const n = single.length;
    const dp = Array(n + 1).fill(0);
    for (let start = n - 1; start >= 0; start--) {
        dp[start] = single[start] + dp[start + 1];
        if (start + 1 < n) {
            const withPair = pair[start] + dp[start + 2];
            dp[start] = Math.min(dp[start], withPair);
        }
    }
    return dp;
}`,pythonCode:`def solve(single, pair):
    n = len(single)
    dp = [0] * (n + 1)
    for start in range(n - 1, -1, -1):
        dp[start] = single[start] + dp[start + 1]
        if start + 1 < n:
            with_pair = pair[start] + dp[start + 2]
            dp[start] = min(dp[start], with_pair)
    return dp`,englishPseudocode:{javascript:`FUNCTION find the minimum price of every suffix
    Set the empty suffix price to zero
    For each starting index from last to first
        Price a single item and the suffix one position ahead
        If two items remain, also price a pair and the suffix two positions ahead
        Store the smaller eligible total
    Return the full table, including the empty suffix`,python:`FUNCTION find the minimum price of every suffix
    Give the empty suffix a final slot with value zero
    Walk backward through every real starting index
        Store the cost of a single item plus the next suffix price
        If a pair fits, compare with the pair price plus the suffix after both items
    Return the list of suffix prices`},walkthrough:`1. For single = [2, 12, 2] and pair = [3, 10, 0], set dp[3] = 0. At index 2 only a single fits, so dp[2] = 2.
2. At index 1 a single and its remainder cost 12 + 2 = 14. A pair finishes the purchase for 10 + 0 = 10. Store 10.
3. At index 0 a single and its remainder cost 2 + 10 = 12. A pair and the last item cost 3 + 2 = 5. Return [5, 10, 2, 0].`,pythonWalkthrough:`1. Begin with four list entries. Index 3 represents the empty suffix. Start the backward loop at index 2 and store the only legal total, 2.
2. At index 1, min(12 + dp[2], 10 + dp[3]) gives 10. At index 0, min(2 + dp[1], 3 + dp[2]) gives 5.
3. Read the finished list in original index order to return [5, 10, 2, 0].`,explanation:"Every legal plan starts with exactly one of the purchases being considered. Once that purchase ends, its price is fixed and the remaining items start at a known index. Replacing any more expensive remainder with the cheapest remainder can only improve the plan. This explains why comparing the two complete totals finds the optimum for each suffix.",timeComplexity:"O(n)",spaceComplexity:"O(n) for the returned table and O(1) additional space",variables:{n:"number of items"},example:`single = [2, 12, 2]
pair = [3, 10, 0]
Output = [5, 10, 2, 0]`}],n=[{args:[[2,12,2],[3,10,0]],want:[5,10,2,0]},{args:[[4,9,12],[2,3,0]],want:[7,3,12,0]},{args:[[],[]],want:[0]},{args:[[7],[0]],want:[7,0]},{args:[[2,3],[5,1]],want:[5,3,0]},{args:[[1,2,5,7],[0,9,0,0]],want:[0,2,0,7,0]}],a={descriptionMarkdown:e,designCheck:t,solutions:i,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as designCheck,i as solutions};
