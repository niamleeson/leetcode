const e=`The cheapest routes covering A, B and C cost 5 when ending at B and 3 when ending at C. The final edges to D cost 1 from B and 6 from C. Return the cheapest cost to include D.

The two nonempty lists align by city.

**Examples**

\`\`\`text
costs = [5, 3]
final_edges = [1, 6]
Output = 6
\`\`\`

\`\`\`text
costs = [0]
final_edges = [7]
Output = 7
\`\`\``,t=[{title:"Extend a known route",intuition:"The old route and the final edge must meet at the same city. Compare complete candidates.",approach:"Pair each route with the outgoing edge at its own endpoint and minimize the total.",hints:["Can the cheapest old route use an edge from a different endpoint?"],code:`function solve(costs, finalEdges) {
    let best = costs[0] + finalEdges[0];
    for (let i = 1; i < costs.length; i++) {
        const total = costs[i] + finalEdges[i];
        best = Math.min(best, total);
    }
    return best;
}`,pythonCode:`def solve(costs, final_edges):
    best = costs[0] + final_edges[0]
    for i in range(1, len(costs)):
        total = costs[i] + final_edges[i]
        best = min(best, total)
    return best`,englishPseudocode:{javascript:`FUNCTION extend the cheapest known routes
    For each endpoint, add its route cost to its own final edge
    Return the lowest combined price`,python:`FUNCTION extend the cheapest known routes
    For each endpoint, add its route cost to its own final edge
    Return the lowest combined price`},walkthrough:`Via B: 5 already paid, then 1, total 6.
Via C: 3 already paid, then 6, total 9.
Return 6.`,pythonWalkthrough:`Via B: 5 already paid, then 1, total 6.
Via C: 3 already paid, then 6, total 9.
Return 6.`,explanation:"Matching each route with its own outgoing edge keeps every candidate physically possible.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of possible previous endpoints."},example:`costs = [5, 3]
final_edges = [1, 6]
Output = 6`}],n=[{args:[[5,3],[1,6]],want:6},{args:[[0],[7]],want:7}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
