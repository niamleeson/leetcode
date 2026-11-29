const t=`Sort the cut locations with both endpoints. Apply the same split choice to intervals in increasing size. For length seven and cuts at one and four, return eleven.

Cuts are distinct interior positions. Every requested cut must be made exactly once.

**Examples**

\`\`\`text
length = 7
cuts = [1, 4]
Output = 11
\`\`\`

\`\`\`text
length = 7
cuts = [4, 2]
Output = 11
\`\`\`

\`\`\`text
length = 4
cuts = []
Output = 0
\`\`\``,n=[{title:"Minimum cost to cut a stick",intuition:"Adjacent boundary positions enclose no requested cuts and cost zero to finish. Trying each interior first cut reuses the two smaller intervals, already priced by increasing gap.",approach:"Sort boundary points and fill the minimum cost for every open interval between two boundaries.",hints:["Try the first cut inside the interval, with both outer boundaries fixed."],code:`function solve(length, cuts) {
    const points = [0, ...cuts, length].sort((a, b) => a - b);
    const n = points.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let gap = 2; gap < n; gap++) {
        for (let lo = 0; lo + gap < n; lo++) {
            const hi = lo + gap;
            let best = Infinity;
            for (let cut = lo + 1; cut < hi; cut++) {
                const price = points[hi] - points[lo];
                const total = price + dp[lo][cut] + dp[cut][hi];
                best = Math.min(best, total);
            }
            dp[lo][hi] = best;
        }
    }
    return dp[0][n - 1];
}`,pythonCode:`def solve(length, cuts):
    points = sorted([0] + cuts + [length])
    n = len(points)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for lo in range(n - gap):
            hi = lo + gap
            best = float("inf")
            for cut in range(lo + 1, hi):
                total = points[hi] - points[lo] + dp[lo][cut] + dp[cut][hi]
                best = min(best, total)
            dp[lo][hi] = best
    return dp[0][-1]`,englishPseudocode:{javascript:`FUNCTION find the minimum cost to finish all required stick cuts
    Sort the distinct interior cuts together with both stick ends
    Give a piece with no interior cuts zero finishing cost
    Consider pieces in increasing number of enclosed boundaries:
        For each possible first cut, add this piece’s length and the best finishing costs on both sides
        Keep the cheapest complete plan for this piece
    Return the cost for the whole stick`,python:`FUNCTION find the minimum cost to finish all required stick cuts
    Sort the distinct interior cuts together with both stick ends
    Give a piece with no interior cuts zero finishing cost
    Consider pieces in increasing number of enclosed boundaries:
        For each possible first cut, add this piece’s length and the best finishing costs on both sides
        Keep the cheapest complete plan for this piece
    Return the cost for the whole stick`},walkthrough:`1. Use boundaries [0,1,4,7]. Adjacent boundary pairs cost zero.
2. For [0,4], the only cut is 1, costing 4. For [1,7], the only cut is 4, costing 6.
3. For [0,7], cutting first at 1 costs 7+0+6=13. Cutting first at 4 costs 7+4+0=11.
4. Return 11.`,pythonWalkthrough:`1. Use boundaries [0,1,4,7]. Adjacent boundary pairs cost zero.
2. For [0,4], the only cut is 1, costing 4. For [1,7], the only cut is 4, costing 6.
3. For [0,7], cutting first at 1 costs 7+0+6=13. Cutting first at 4 costs 7+4+0=11.
4. Return 11.`,explanation:"Trying a first cut produces two smaller independent intervals. Once these are known, the only new cost is the length of the current piece.",timeComplexity:"O(K³)",spaceComplexity:"O(K²)",variables:{K:"Number of boundary positions including both stick ends."},example:`length = 7
cuts = [1, 4]
Output = 11`}],e=[{args:[7,[1,4]],want:11},{args:[7,[4,2]],want:11},{args:[4,[]],want:0}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
