const t=`Start at A, visit B, C and D once, then return to A. Reuse the visited set and last city to find the cheapest full tour.

Supply a complete cost matrix of 1 to 15 cities with zero diagonal costs. Start and finish in city 0.

**Examples**

\`\`\`text
cost = [[0, 2, 4], [2, 0, 3], [4, 3, 0]]
Output = 9
\`\`\`

\`\`\`text
cost = [[0, 2, 9, 3], [2, 0, 2, 9], [9, 2, 0, 2], [3, 9, 2, 0]]
Output = 9
\`\`\``,e=[{title:"Finish a small tour",intuition:"After choosing a city, the remaining price depends only on where you are and which cities still need visiting.",approach:"Choose one new city per move and memoize the cheapest way to complete the tour and return home.",hints:["What information would let another traveler finish the same tour?"],code:`function solve(cost) {
    let n = cost.length;
    const finishMemo = new Map();
    function finish(visited, last) {
        const key = JSON.stringify([visited, last]);
        if (finishMemo.has(key)) return finishMemo.get(key);
        if (visited === ((1 << n) - 1)) {
            const answer = cost[last][0];
            finishMemo.set(key, answer);
            return answer;
        }
        let best = Infinity;
        for (let city = 1; city < n; city++) {
            let bit = 1 << city;
            if (!(visited & bit)) {
                best = Math.min(best, cost[last][city] + finish(visited | bit, city));
            }
        }
        const answer = best;
        finishMemo.set(key, answer);
        return answer;
    }
    return finish(1, 0);
}`,pythonCode:`from functools import cache

def solve(cost):
    n = len(cost)
    @cache
    def finish(visited, last):
        if visited == (1 << n) - 1:
            return cost[last][0]
        best = float("inf")
        for city in range(1, n):
            bit = 1 << city
            if not (visited & bit):
                best = min(best, cost[last][city] + finish(visited | bit, city))
        return best
    return finish(1, 0)`,englishPseudocode:{javascript:`FUNCTION price a tour starting at city zero
    Remember answers by visited cities and current endpoint
        Once all are visited, pay the edge home
        For every unvisited city, add the next edge to the cheapest way to finish there
        Save and return the cheapest candidate
    Begin at city zero with just that city marked`,python:`FUNCTION price a tour starting at city zero
    Remember answers by visited cities and current endpoint
        Once all are visited, pay the edge home
        For every unvisited city, add the next edge to the cheapest way to finish there
        Save and return the cheapest candidate
    Begin at city zero with just that city marked`},walkthrough:`From A take B: cost 2, then B→C costs 3 and C→A costs 4. Total 9.
From A take C: 4 + 3 + 2 gives 9.
Return 9.`,pythonWalkthrough:`From A take B: cost 2, then B→C costs 3 and C→A costs 4. Total 9.
From A take C: 4 + 3 + 2 gives 9.
Return 9.`,explanation:"Visiting a new city grows the mask, so the recursion reaches the homeward edge after every city has been included.",timeComplexity:"O(N² × 2^N)",spaceComplexity:"O(N × 2^N)",variables:{N:"Number of cities."},example:`cost = [[0, 2, 4], [2, 0, 3], [4, 3, 0]]
Output = 9`}],n=[{args:[[[0,2,4],[2,0,3],[4,3,0]]],want:9},{args:[[[0,2,9,3],[2,0,2,9],[9,2,0,2],[3,9,2,0]]],want:9}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
