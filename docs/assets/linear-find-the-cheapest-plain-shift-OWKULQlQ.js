const t=`Choose exactly width consecutive days. Return the smallest total cost. The positive width fits the nonempty list.

**Examples**

\`\`\`text
costs = [4, 2, 3, 1]
width = 2
Output = 4
\`\`\`

\`\`\`text
costs = [5]
width = 1
Output = 5
\`\`\``,e=[{title:"Find the cheapest plain shift",intuition:"Each new shift shares all but one day with the preceding shift.",approach:"Total the first shift, then slide across once while remembering the cheapest sum so far.",hints:["What changes in the total when the shift moves forward one day?"],code:`function solve(costs, width) {
    let sum = 0;
    for (let i = 0; i < width; i++) sum += costs[i];
    let best = sum;
    for (let i = width; i < costs.length; i++) {
        sum += costs[i] - costs[i - width];
        best = Math.min(best, sum);
    }
    return best;
}`,pythonCode:`def solve(costs, width):
    total = sum(costs[i] for i in range(width))
    best = total
    for i in range(width, len(costs)):
        total += costs[i] - costs[i - width]
        best = min(best, total)
    return best`,englishPseudocode:{javascript:`FUNCTION find the cheapest plain shift
    Total the costs of the first complete shift
    Record it as the cheapest shift seen
    For each later day:
        Remove the departing day's cost and include the new day
        Keep the cheaper of this shift and the previous best
    Return the cheapest total`,python:`FUNCTION find the cheapest plain shift
    Total the costs of the first complete shift
    Record it as the cheapest shift seen
    For each later day:
        Remove the departing day's cost and include the new day
        Keep the cheaper of this shift and the previous best
    Return the cheapest total`},walkthrough:`1. For [4, 2, 3, 1] and width 2, the first two days cost 6.
2. Slide from [4, 2] to [2, 3] by removing 4 and adding 3, giving 5.
3. Slide again by removing 2 and adding 1, giving 4.
4. Return 4.`,pythonWalkthrough:`1. For [4, 2, 3, 1] and width 2, the first two days cost 6.
2. Slide from [4, 2] to [2, 3] by removing 4 and adding 3, giving 5.
3. Slide again by removing 2 and adding 1, giving 4.
4. Return 4.`,explanation:"The old total pays for the overlapping days exactly once. Checking each complete shift finds the minimum.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of days"},example:`costs = [4, 2, 3, 1]
width = 2
Output = 4`}],n=[{args:[[4,2,3,1],2],want:4},{args:[[5],1],want:5},{args:[[-1,-3,2],2],want:-4}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
