const n=`Try each possible last balloon in an interval and use the two smaller interval answers. For [3, 1, 5], return thirty-five.

Balloon values are nonnegative. Outside neighbors have value one and stay in place.

**Examples**

\`\`\`text
nums = [3, 1, 5]
Output = 35
\`\`\`

\`\`\`text
nums = [3, 1, 5, 8]
Output = 167
\`\`\`

\`\`\`text
nums = [2, 3]
Output = 9
\`\`\``,e=[{title:"Burst Balloons",intuition:"An interval answer covers the balloons strictly between two surviving boundaries. If one balloon is left for last, its neighbors at the last burst are precisely those two boundaries.",approach:"Pad the row with ones, build interval answers by increasing size, and compare all possible final balloons in each interval.",hints:["Choosing the last balloon fixes its neighbors at the exact moment of its burst."],code:`function solve(nums) {
    const values = [1, ...nums, 1];
    const n = values.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let gap = 2; gap < n; gap++) {
        for (let lo = 0; lo + gap < n; lo++) {
            const hi = lo + gap;
            for (let last = lo + 1; last < hi; last++) {
                const final = values[lo] * values[last] * values[hi];
                const total = dp[lo][last] + dp[last][hi] + final;
                dp[lo][hi] = Math.max(dp[lo][hi], total);
            }
        }
    }
    return dp[0][n - 1];
}`,pythonCode:`def solve(nums):
    values = [1] + nums + [1]
    n = len(values)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for lo in range(n - gap):
            hi = lo + gap
            for last in range(lo + 1, hi):
                final = values[lo] * values[last] * values[hi]
                total = dp[lo][last] + dp[last][hi] + final
                dp[lo][hi] = max(dp[lo][hi], total)
    return dp[0][-1]`,englishPseudocode:{javascript:`FUNCTION maximize coins from bursting all balloons
    Add a permanent neighbor worth one at each end
    Give every interval with no interior balloon zero coins
    Visit intervals in increasing size:
        Try each interior balloon as the last to burst
        Combine the best rewards on its two sides and the reward from bursting it between the fixed boundaries
        Keep the greatest total for the interval
    Return the full interval’s reward`,python:`FUNCTION maximize coins from bursting all balloons
    Add a permanent neighbor worth one at each end
    Give every interval with no interior balloon zero coins
    Visit intervals in increasing size:
        Try each interior balloon as the last to burst
        Combine the best rewards on its two sides and the reward from bursting it between the fixed boundaries
        Keep the greatest total for the interval
    Return the full interval’s reward`},walkthrough:`1. Pad [3,1,5] to [1,3,1,5,1]. For a single interior balloon the three interval rewards are 3, 15 and 5.
2. For the first two balloons, leaving 3 last gives 15+15=30 and leaving 1 last gives 3+5=8. Save 30.
3. For the final two balloons, leaving 1 last gives 5+3=8 and leaving 5 last gives 15+15=30. Save 30.
4. Across all three, last 3 gives 30+3=33; last 1 gives 3+5+1=9; last 5 gives 30+5=35.
5. Return 35.`,pythonWalkthrough:`1. Pad [3,1,5] to [1,3,1,5,1]. For a single interior balloon the three interval rewards are 3, 15 and 5.
2. For the first two balloons, leaving 3 last gives 15+15=30 and leaving 1 last gives 3+5=8. Save 30.
3. For the final two balloons, leaving 1 last gives 5+3=8 and leaving 5 last gives 15+15=30. Save 30.
4. Across all three, last 3 gives 30+3=33; last 1 gives 3+5+1=9; last 5 gives 30+5=35.
5. Return 35.`,explanation:"Guessing the last balloon fixes both of its final neighbors. Earlier bursts stay confined to the smaller intervals summed for that choice.",timeComplexity:"O(N³)",spaceComplexity:"O(N²)",variables:{N:"Number of balloons plus the two fixed boundaries."},example:`nums = [3, 1, 5]
Output = 35`}],t=[{args:[[3,1,5]],want:35},{args:[[3,1,5,8]],want:167},{args:[[2,3]],want:9},{args:[[]],want:0}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
