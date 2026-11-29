const e=`A vertex can already be reached with cost best. Another route has reached its predecessor with cost prefix and the final edge costs weight. Return its cheapest known cost after considering that edge. Costs are nonnegative.

This track revisits [BFS layers](#/algo-practice/graphs/expand-one-bfs-layer) and the [minimum-heap operations](#/algo-practice/heap-priority-queue/read-the-smallest-heap-value). A weighted path uses a cost priority instead of arrival order.

**Examples**

\`\`\`text
best = 8
prefix = 3
weight = 2
Output = 5
\`\`\`

\`\`\`text
best = 4
prefix = 3
weight = 2
Output = 4
\`\`\``,t=[{title:"Relax one weighted edge",intuition:"The cheapest known route is either the old one or the newly completed candidate.",approach:"Add the edge cost to its predecessor’s distance and compare the result with the recorded distance.",hints:["How much has been spent before the final edge?"],code:`function solve(best, prefix, weight) {
    return Math.min(best, prefix + weight);
}`,pythonCode:`def solve(best, prefix, weight):
    return min(best, prefix + weight)`,englishPseudocode:{javascript:`FUNCTION relax one weighted edge
    Extend the predecessor route by the edge cost
    Return the cheaper of that candidate and the saved route`,python:`FUNCTION relax one weighted edge
    Extend the predecessor route by the edge cost
    Return the cheaper of that candidate and the saved route`},walkthrough:`Saved cost 8, prefix 3, edge 2.
The proposed route costs 5, which improves 8.
Return 5.`,pythonWalkthrough:`Saved cost 8, prefix 3, edge 2.
The proposed route costs 5, which improves 8.
Return 5.`,explanation:"This single update is called relaxation. A successful update can reveal a cheaper route to the next vertex as well.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`best = 8
prefix = 3
weight = 2
Output = 5`}],n=[{args:[8,3,2],want:5},{args:[4,3,2],want:4}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
