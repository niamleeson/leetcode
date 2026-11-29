const e=`Cache the preceding three-offer DFS by both the next offer and the money left. Demonstrate one successful lookup.

**Examples**

\`\`\`text
offers = [[2, 3], [2, 4], [2, 1]]
budget = 4
Output = 7
\`\`\`

\`\`\`text
offers = [[2, 3]]
budget = 1
Output = 0
\`\`\`

\`\`\`text
offers = []
budget = 7
Output = 0
\`\`\``,t=[{title:"Memoize a purchase decision",intuition:"The next offer index and remaining budget determine every future legal purchase. Cache the best future value, independent of money already earned. Each [price, value] offer can be bought once.",approach:"Associate each pair of next offer and budget with its best future value.",hints:["What information must agree for a shopping cache hit?"],code:`function solve(offers, budget) {
    const memo = {};
    function best(i, left) {
        if (i === offers.length) {
            return 0;
        }
        const key = \`\${i},\${left}\`;
        if (Object.hasOwn(memo, key)) {
            return memo[key];
        }
        let score = best(i + 1, left);
        const [price, value] = offers[i];
        if (price <= left) {
            score = Math.max(score, value + best(i + 1, left - price));
        }
        memo[key] = score;
        return score;
    }
    return best(0, budget);
}`,pythonCode:`def solve(offers, budget):
    memo = {}
    def best(i, left):
        if i == len(offers):
            return 0
        key = f"{i},{left}"
        if key in memo:
            return memo[key]
        score = best(i + 1, left)
        price, value = offers[i]
        if price <= left:
            score = max(score, value + best(i + 1, left - price))
        memo[key] = score
        return score
    return best(0, budget)`,englishPseudocode:{javascript:`FUNCTION memoize a purchase decision
    Start with no saved shopping answers
    FUNCTION choose from the current offer and budget
        Return zero after the last offer
        Return a matching saved answer if present
        Try skipping, and try buying once if affordable
        Save and return the better value for this offer and budget
    Solve from the first offer at the full budget`,python:`FUNCTION memoize a purchase decision
    Start with no saved shopping answers
    FUNCTION choose from the current offer and budget
        Return zero after the last offer
        Return a matching saved answer if present
        Try skipping, and try buying once if affordable
        Save and return the better value for this offer and budget
    Solve from the first offer at the full budget`},walkthrough:`At budget 4 with [[2,3],[2,4],[2,1]], skipping both first offers leaves the third, worth 1. Buying only the second before the third earns 4 + 1 = 5; save the third-offer answer of 1 at budget 2.
Buy the first for 3. Skipping the second reaches that same third-offer state and reuses 1.
Buying the second instead earns 4 and leaves zero for the third. Its suffix value 4 beats 1.
Compare skipping the first for 5 with buying it for 3 + 4. Return 7.`,pythonWalkthrough:`At budget 4 with [[2,3],[2,4],[2,1]], skipping both first offers leaves the third, worth 1. Buying only the second before the third earns 4 + 1 = 5; save the third-offer answer of 1 at budget 2.
Buy the first for 3. Skipping the second reaches that same third-offer state and reuses 1.
Buying the second instead earns 4 and leaves zero for the third. Its suffix value 4 beats 1.
Compare skipping the first for 5 with buying it for 3 + 4. Return 7.`,explanation:"Distinct early choices can now share later work without confusing their already-earned items.",timeComplexity:"O((N + 1) × (B + 1))",spaceComplexity:"O((N + 1) × (B + 1))",variables:{N:"Number of offers.",B:"Whole-dollar budget. Cache operations use the pair of bounded integer coordinates."},example:`offers = [[2, 3], [2, 4], [2, 1]]
budget = 4
Output = 7`}],n=[{args:[[[2,3],[2,4],[2,1]],4],want:7},{args:[[[2,3]],1],want:0},{args:[[],7],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
