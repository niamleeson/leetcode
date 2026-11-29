const e=`adj[u] lists [destination, price] for directed edges with nonnegative integer prices. Return the least price from start to goal using at most legs edges, or −1 if no such trip exists. A trip from a vertex to itself may use zero legs.

**Examples**

\`\`\`text
adj = [[[1, 2], [2, 9]], [[2, 2]], []]
start = 0
goal = 2
legs = 2
Output = 4
\`\`\`

\`\`\`text
adj = [[]]
start = 0
goal = 0
legs = 0
Output = 0
\`\`\``,t=[{title:"Find the cheapest trip within a leg limit",intuition:"Reading the previous round makes it impossible to buy two new tickets in the same round.",approach:"Use a fresh price table for each possible extra leg.",hints:["What could go wrong if you read a price just written in the current round?"],code:`function solve(adj, start, goal, legs) {
    let best = Array(adj.length).fill(Infinity);
    best[start] = 0;
    for (let step = 0; step < legs; step++) {
        const next = best.slice();
        for (let u = 0; u < adj.length; u++) {
            for (const [v, price] of adj[u]) {
                next[v] = Math.min(next[v], best[u] + price);
            }
        }
        best = next;
    }
    return best[goal] === Infinity ? -1 : best[goal];
}`,pythonCode:`def solve(adj, start, goal, legs):
    best = [float("inf")] * len(adj)
    best[start] = 0
    for _ in range(legs):
        following = best.copy()
        for u, edges in enumerate(adj):
            for v, price in edges:
                following[v] = min(following[v], best[u] + price)
        best = following
    return -1 if best[goal] == float("inf") else best[goal]`,englishPseudocode:{javascript:`FUNCTION find the cheapest trip within a leg limit
    Start with only the zero-leg trip
    For each additional allowed leg:
        Carry over the previous prices
        Try each ticket using only prices from the previous round
        Save the new round
    Return the goal price if reachable, otherwise return the missing marker`,python:`FUNCTION find the cheapest trip within a leg limit
    Start with only the zero-leg trip
    For each additional allowed leg:
        Carry over the previous prices
        Try each ticket using only prices from the previous round
        Save the new round
    Return the goal price if reachable, otherwise return the missing marker`},walkthrough:"With edges 0→1 costing 2, 1→2 costing 2, and 0→2 costing 9, start at 0. After one leg the prices are [0, 2, 9]. After two, the 1→2 edge improves 2 to 4. Return 4.",pythonWalkthrough:"With edges 0→1 costing 2, 1→2 costing 2, and 0→2 costing 9, start at 0. After one leg the prices are [0, 2, 9]. After two, the 1→2 edge improves 2 to 4. Return 4.",explanation:"Carrying the old prices also preserves optimal trips that end before the limit.",timeComplexity:"O(V + K * (V + E))",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of adjacency entries",K:"maximum number of flight legs"},example:`adj = [[[1, 2], [2, 9]], [[2, 2]], []]
start = 0
goal = 2
legs = 2
Output = 4`}],n=[{args:[[[[1,2],[2,9]],[[2,2]],[]],0,2,2],want:4},{args:[[[]],0,0,0],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
