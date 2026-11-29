const e=`costs and scheduled are parallel daily lists, with scheduled containing Booleans. Choose exactly k consecutive days that include at least one scheduled inspection. Return their lowest combined cost, or null if no eligible period exists. Assume 1 ≤ k ≤ number of days.

**Examples**

\`\`\`text
costs = [2, 5, 1, 3]
scheduled = [false, true, false, false]
k = 2
Output = 6
\`\`\`

\`\`\`text
costs = [1, 2]
scheduled = [false, false]
k = 1
Output = null
\`\`\`

\`\`\`text
costs = [2]
scheduled = [true]
k = 1
Output = 2
\`\`\``,t=[{title:"Cheapest inspection shift",intuition:"A fixed move changes both summaries at the same two endpoints. A cheap shift is a candidate only if its live inspection count is positive.",approach:"Maintain a sliding sum and a count of inspections, then minimize over qualifying full windows.",hints:["Can you update cost and eligibility without scanning the k days again?"],code:`function solve(costs, scheduled, k) {
    let total = 0;
    let visits = 0;
    let best = null;
    for (let i = 0; i < costs.length; i++) {
        total += costs[i];
        if (scheduled[i]) {
            visits += 1;
        }
        if (i >= k) {
            total -= costs[i - k];
            if (scheduled[i - k]) {
                visits -= 1;
            }
        }
        if (i + 1 >= k && visits > 0) {
            if (best === null || total < best) {
                best = total;
            }
        }
    }
    return best;
}`,pythonCode:`def solve(costs, scheduled, k):
    total = 0
    visits = 0
    best = None
    for i in range(len(costs)):
        total += costs[i]
        if scheduled[i]:
            visits += 1
        if i >= k:
            total -= costs[i-k]
            if scheduled[i-k]:
                visits -= 1
        if i+1 >= k and visits > 0:
            if best is None or total < best:
                best = total
    return best`,englishPseudocode:{javascript:`FUNCTION choose the cheapest eligible shift
    Track both the cost and number of inspections in the current days
    Add the new day and remove the expired day from both summaries
    When a full shift contains an inspection, compare its cost with the cheapest eligible shift
    Return the best cost, or no shift if none qualified`,python:`FUNCTION choose the cheapest eligible shift
    Track both the cost and number of inspections in the current days
    Add the new day and remove the expired day from both summaries
    When a full shift contains an inspection, compare its cost with the cheapest eligible shift
    Return the best cost, or no shift if none qualified`},walkthrough:`1. For costs [2,5,1,3] and inspections [false,true,false,false], k=2 gives three shifts.
2. Days 0–1 cost 7 and include a visit. Days 1–2 also qualify and cost 6.
3. Days 2–3 cost only 4 but have no inspection. Return 6.`,pythonWalkthrough:`1. For costs [2,5,1,3] and inspections [false,true,false,false], k=2 gives three shifts.
2. Days 0–1 cost 7 and include a visit. Days 1–2 also qualify and cost 6.
3. Days 2–3 cost only 4 but have no inspection. Return 6.`,explanation:"Keeping a count handles multiple inspections: when one leaves, another may still make that shift eligible.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of days."},example:`costs = [2, 5, 1, 3]
scheduled = [false, true, false, false]
k = 2
Output = 6`}],s=[{args:[[2,5,1,3],[!1,!0,!1,!1],2],want:6},{args:[[1,2],[!1,!1],1],want:null},{args:[[2],[!0],1],want:2}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
