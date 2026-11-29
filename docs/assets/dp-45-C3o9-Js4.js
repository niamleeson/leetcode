const e=`Use the same A and B. Branch on buying or skipping A, then do the same for B with the money left.

**Examples**

\`\`\`text
offers = [[2, 3], [3, 5]]
budget = 5
Output = 8
\`\`\`

\`\`\`text
offers = [[2, 3], [3, 5]]
budget = 4
Output = 5
\`\`\`

\`\`\`text
offers = []
budget = 3
Output = 0
\`\`\``,t=[{title:"Generate those selections with DFS",intuition:"Each offer can be bought once. Both choices advance to the next offer, and only the buy choice spends money. Each offer is [price, value].",approach:"At each type advance on both branches, subtracting the price only on the take branch.",hints:["What changes about the budget on each branch?"],code:`function solve(offers, budget) {
    function best(i, left) {
        if (i === offers.length) {
            return 0;
        }
        const skip = best(i + 1, left);
        const [price, value] = offers[i];
        if (price > left) {
            return skip;
        }
        const take = value + best(i + 1, left - price);
        return Math.max(skip, take);
    }
    return best(0, budget);
}`,pythonCode:`def solve(offers, budget):
    def best(i, left):
        if i == len(offers):
            return 0
        skip = best(i + 1, left)
        price, value = offers[i]
        if price > left:
            return skip
        take = value + best(i + 1, left - price)
        return max(skip, take)
    return best(0, budget)`,englishPseudocode:{javascript:`FUNCTION generate those selections with dfs
    FUNCTION choose among remaining offers
        If no offers remain, return zero
        Explore skipping this offer with the same budget
        If its price is too high, return the skip total
        Explore buying it once with the smaller budget
        Return the better total
    Start with all offers and the whole budget`,python:`FUNCTION generate those selections with dfs
    FUNCTION choose among remaining offers
        If no offers remain, return zero
        Explore skipping this offer with the same budget
        If its price is too high, return the skip total
        Explore buying it once with the smaller budget
        Return the better total
    Start with all offers and the whole budget`},walkthrough:`For offers [[2,3],[3,5]] and budget 5, skipping A leaves both choices for B. Skipping B earns 0, buying B earns 5.
Buying A earns 3 and leaves 3. Skipping B keeps 3; buying B brings the total to 8.
The four outcomes are 0, 5, 3, 8. Return 8.`,pythonWalkthrough:`For offers [[2,3],[3,5]] and budget 5, skipping A leaves both choices for B. Skipping B earns 0, buying B earns 5.
Buying A earns 3 and leaves 3. Skipping B keeps 3; buying B brings the total to 8.
The four outcomes are 0, 5, 3, 8. Return 8.`,explanation:"Advancing the offer index gives each subset of purchases a single decision sequence.",timeComplexity:"O(2^N)",spaceComplexity:"O(N + 1)",variables:{N:"Number of one-copy offers."},example:`offers = [[2, 3], [3, 5]]
budget = 5
Output = 8`}],n=[{args:[[[2,3],[3,5]],5],want:8},{args:[[[2,3],[3,5]],4],want:5},{args:[[],3],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
