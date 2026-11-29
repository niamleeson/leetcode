const n="Three complete delivery plans already have known nonnegative costs. Each unavailable plan is marked null. Return the smallest available cost, or null if none can run.\n\n**Examples**\n\n```text\ncosts = [null, 8, 3]\nOutput = 3\n```\n\n```text\ncosts = [null, null, null]\nOutput = null\n```",e=[{title:"Choose the cheapest available plan",intuition:"With only three candidates, checking them directly is enough. An unavailable plan must never win the comparison.",approach:"Begin without a winning plan. For each of the three candidates: If it is available and cheaper than every available plan so far, make it the winner. Return its cost, or a missing result when no plan is available.",hints:["Cost zero is a valid plan."],code:`function solve(costs) {
    let best = null;
    for (const cost of costs) {
        if (cost !== null && (best === null || cost < best)) best = cost;
    }
    return best;
}`,pythonCode:`def solve(costs):
    best = None
    for cost in costs:
        if cost is not None and (best is None or cost < best):
            best = cost
    return best`,englishPseudocode:{javascript:`FUNCTION Choose the cheapest available plan with costs
    Begin without a winning plan.
    For each of the three candidates:
        If it is available and cheaper than every available plan so far, make it the winner.
    Return its cost, or a missing result when no plan is available.`,python:`FUNCTION Choose the cheapest available plan with costs
    Begin without a winning plan.
    For each of the three candidates:
        If it is available and cheaper than every available plan so far, make it the winner.
    Return its cost, or a missing result when no plan is available.`},walkthrough:`1. The first plan is unavailable.
2. The second plan costs 8, so it temporarily wins.
3. The third costs 3 and replaces it. Return 3.`,pythonWalkthrough:`1. The first plan is unavailable.
2. The second plan costs 8, so it temporarily wins.
3. The third costs 3 and replaces it. Return 3.`,explanation:"The candidate count is fixed at three, regardless of the magnitudes of the costs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`costs = [null, 8, 3]
Output = 3`}],a=[{args:[[null,8,3]],want:3},{args:[[null,null,null]],want:null},{args:[[0,9,null]],want:0}],t={descriptionMarkdown:n,solutions:e,cases:a};export{a as cases,t as default,n as descriptionMarkdown,e as solutions};
