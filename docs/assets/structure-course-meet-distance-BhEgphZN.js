const e=`An undirected graph is given by adjacency lists of neighbor IDs. Return the fewest edges from start to goal, or −1 if unreachable. Alternate a complete frontier expansion from one end and then the other.

**Examples**

\`\`\`text
adj = [[1], [0, 2], [1, 3], [2]]
start = 0
goal = 3
Output = 3
\`\`\`

\`\`\`text
adj = [[], []]
start = 0
goal = 1
Output = -1
\`\`\``,n=[{title:"Measure a trip by searching from both ends",intuition:"At a shared vertex two routes meet without crossing an extra edge.",hints:["Which distances should you add when a newly reached vertex is already in the opposite map?"],approach:"Alternate complete BFS layers and combine the first two meeting distances.",explanation:"No shorter trip can remain hidden after the two growing distance layers meet. The graph is undirected, so the goal-side route can be reversed.",code:`function solve(adj, start, goal) {
    if (start === goal) return 0;
    let front = [start], back = [goal];
    let here = new Map([[start, 0]]), there = new Map([[goal, 0]]);
    while (front.length && back.length) {
        const next = [];
        for (const u of front) {
            for (const v of adj[u]) {
                if (here.has(v)) continue;
                const distance = here.get(u) + 1;
                if (there.has(v)) return distance + there.get(v);
                here.set(v, distance);
                next.push(v);
            }
        }
        [front, back] = [back, next];
        [here, there] = [there, here];
    }
    return -1;
}`,pythonCode:`def solve(adj, start, goal):
    if start == goal:
        return 0
    front, back = [start], [goal]
    here, there = {start: 0}, {goal: 0}
    while front and back:
        following = []
        for u in front:
            for v in adj[u]:
                if v in here:
                    continue
                distance = here[u] + 1
                if v in there:
                    return distance + there[v]
                here[v] = distance
                following.append(v)
        front, back = back, following
        here, there = there, here
    return -1`,englishPseudocode:{javascript:`FUNCTION measure a trip by searching from both ends
    If the ends coincide, return zero
    Start one frontier and distance map at each end
    Expand all vertices in the current frontier by one edge
        For each new neighbor, check whether the other search has reached it
        On a meeting return the sum of both distances
        Otherwise save the neighbor for this side’s next layer
    Switch sides and repeat; return the missing marker if one side runs out`,python:`FUNCTION measure a trip by searching from both ends
    If the ends coincide, return zero
    Start one frontier and distance map at each end
    Expand all vertices in the current frontier by one edge
        For each new neighbor, check whether the other search has reached it
        On a meeting return the sum of both distances
        Otherwise save the neighbor for this side’s next layer
    Switch sides and repeat; return the missing marker if one side runs out`},walkthrough:"On 0–1–2–3, search from 0 to discover 1 at distance 1. Switch to 3 and discover 2 at distance 1. Back at 1, reach 2 at distance 2 from 0. Add 2 and 1 and return 3.",pythonWalkthrough:"On 0–1–2–3, search from 0 to discover 1 at distance 1. Switch to 3 and discover 2 at distance 1. Back at 1, reach 2 at distance 2 from 0. Add 2 and 1 and return 3.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[1], [0, 2], [1, 3], [2]]
start = 0
goal = 3
Output = 3`}],t=[{args:[[[1],[0,2],[1,3],[2]],0,3],want:3},{args:[[[],[]],0,1],want:-1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
