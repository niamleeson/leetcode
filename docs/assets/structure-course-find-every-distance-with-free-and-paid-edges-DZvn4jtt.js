const e=`adj[u] lists [destination, cost] pairs, where every cost is either 0 or 1. Return the cheapest cost from start to each vertex, using −1 for unreachable vertices.

**Examples**

\`\`\`text
adj = [[[1, 1], [2, 0]], [], [[1, 0]]]
start = 0
Output = [0, 0, 0]
\`\`\`

\`\`\`text
adj = [[]]
start = 0
Output = [0]
\`\`\``,n=[{title:"Find every distance with free and paid edges",intuition:"A zero-cost extension belongs to the current price level, even if it contains many edges.",approach:"Exhaust every free continuation before advancing to pending paid edges.",hints:["Why do you finalize when processing a group instead of when scheduling a paid edge?"],code:`function solve(adj, start) {
    const distance = Array(adj.length).fill(-1);
    let now = [start], cost = 0;
    while (now.length) {
        const later = [];
        while (now.length) {
            const u = now.pop();
            if (distance[u] !== -1) continue;
            distance[u] = cost;
            for (const [v, price] of adj[u]) {
                if (price === 0) now.push(v);
                else later.push(v);
            }
        }
        now = later;
        cost++;
    }
    return distance;
}`,pythonCode:`def solve(adj, start):
    distance = [-1] * len(adj)
    now, cost = [start], 0
    while now:
        later = []
        while now:
            u = now.pop()
            if distance[u] != -1:
                continue
            distance[u] = cost
            for v, price in adj[u]:
                if price == 0:
                    now.append(v)
                else:
                    later.append(v)
        now = later
        cost += 1
    return distance`,englishPseudocode:{javascript:`FUNCTION find every distance with free and paid edges
    Begin with the start in the zero-cost group
    While a cost group remains:
        Process every vertex in it, skipping finalized vertices
        Finalize its price; schedule free edges now and paid edges in the next price group
        After all free continuations finish, advance one price level
    Return the recorded prices`,python:`FUNCTION find every distance with free and paid edges
    Begin with the start in the zero-cost group
    While a cost group remains:
        Process every vertex in it, skipping finalized vertices
        Finalize its price; schedule free edges now and paid edges in the next price group
        After all free continuations finish, advance one price level
    Return the recorded prices`},walkthrough:"From 0 a paid edge offers 1 at cost 1, while a free edge reaches 2 at cost 0. The free edge 2→1 reaches 1 in the same cost-0 group. The later paid entry for 1 is skipped. Return [0, 0, 0].",pythonWalkthrough:"From 0 a paid edge offers 1 at cost 1, while a free edge reaches 2 at cost 0. The free edge 2→1 reaches 1 in the same cost-0 group. The later paid entry for 1 is skipped. Return [0, 0, 0].",explanation:"Every vertex first processed at a cost level has no cheaper route, because all cheaper levels have already finished.",timeComplexity:"O(V + E)",spaceComplexity:"O(V + E)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[[1, 1], [2, 0]], [], [[1, 0]]]
start = 0
Output = [0, 0, 0]`}],t=[{args:[[[[1,1],[2,0]],[],[[1,0]]],0],want:[0,0,0]},{args:[[[]],0],want:[0]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
