const e=`Given a graph adjacency list, current frontier and all visited vertices including that frontier, return the next layer in discovery order.

**Examples**

\`\`\`text
adj = [[1, 2], [0, 3], [0, 3, 4], [], []]
frontier = [1, 2]
visited = [0, 1, 2]
Output = [3, 4]
\`\`\`

\`\`\`text
adj = [[]]
frontier = [0]
visited = [0]
Output = []
\`\`\``,n=[{title:"Expand one BFS layer",intuition:"All new neighbors are exactly one edge farther away when every current vertex is at the same distance.",approach:"Expand just the supplied frontier and mark shared neighbors when first discovered.",hints:["Where should you record a vertex reached from both frontier entries?"],code:`function solve(adj, frontier, visited) {
    const seen = new Set(visited);
    const next = [];
    for (const u of frontier) {
        for (const v of adj[u]) {
            if (seen.has(v)) continue;
            seen.add(v);
            next.push(v);
        }
    }
    return next;
}`,pythonCode:`def solve(adj, frontier, visited):
    seen = set(visited)
    following = []
    for u in frontier:
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                following.append(v)
    return following`,englishPseudocode:{javascript:`FUNCTION expand one BFS layer
    Remember the visited vertices
    For each current vertex:
        Examine its neighbors in order
            Mark each unseen neighbor and append it to the next layer
    Return the new layer`,python:`FUNCTION expand one BFS layer
    Remember the visited vertices
    For each current vertex:
        Examine its neighbors in order
            Mark each unseen neighbor and append it to the next layer
    Return the new layer`},walkthrough:`Adjacency [[1,2],[0,3],[0,3,4],[],[]], frontier [1,2], visited [0,1,2].
Vertex 1 discovers 3.
Vertex 2 skips 0 and 3, then discovers 4.
Return [3,4].`,pythonWalkthrough:`Adjacency [[1,2],[0,3],[0,3,4],[],[]], frontier [1,2], visited [0,1,2].
Vertex 1 discovers 3.
Vertex 2 skips 0 and 3, then discovers 4.
Return [3,4].`,explanation:"Reading only the old frontier keeps newly discovered vertices from advancing twice in one round.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of edges"},example:`adj = [[1, 2], [0, 3], [0, 3, 4], [], []]
frontier = [1, 2]
visited = [0, 1, 2]
Output = [3, 4]`}],t=[{args:[[[1,2],[0,3],[0,3,4],[],[]],[1,2],[0,1,2]],want:[3,4]},{args:[[[]],[0],[0]],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
