const e=`Vertices are numbered from zero. adj[u] lists the neighbors reachable in one move from u. Return the fewest moves from start to each vertex, using −1 for unreachable vertices. start is a valid vertex.

**Examples**

\`\`\`text
adj = [[1, 2], [3], [3], [], []]
start = 0
Output = [0, 1, 1, 2, -1]
\`\`\`

\`\`\`text
adj = [[]]
start = 0
Output = [0]
\`\`\``,t=[{title:"Measure every unweighted distance",intuition:"FIFO order processes all vertices at one distance before any farther vertex.",approach:"Save the first distance assigned as each new neighbor enters the queue.",hints:["When is a vertex first known to have the fewest possible moves?"],code:`function solve(adj, start) {
    const distance = Array(adj.length).fill(-1);
    const queue = [start];
    distance[start] = 0;
    for (let head = 0; head < queue.length; head++) {
        const u = queue[head];
        for (const v of adj[u]) {
            if (distance[v] !== -1) continue;
            distance[v] = distance[u] + 1;
            queue.push(v);
        }
    }
    return distance;
}`,pythonCode:`def solve(adj, start):
    from collections import deque
    distance = [-1] * len(adj)
    queue = deque([start])
    distance[start] = 0
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if distance[v] != -1:
                continue
            distance[v] = distance[u] + 1
            queue.append(v)
    return distance`,englishPseudocode:{javascript:`FUNCTION measure every unweighted distance
    Give the start distance zero and enqueue it
    While a vertex is waiting:
        Take the oldest vertex
        For each undiscovered neighbor, record one more move and enqueue it
    Return the distances, leaving undiscovered vertices marked missing`,python:`FUNCTION measure every unweighted distance
    Give the start distance zero and enqueue it
    While a vertex is waiting:
        Take the oldest vertex
        For each undiscovered neighbor, record one more move and enqueue it
    Return the distances, leaving undiscovered vertices marked missing`},walkthrough:"Start at 0. Its neighbors 1 and 2 both get distance 1. Vertex 1 discovers 3 at distance 2. Vertex 2 also reaches 3, whose first distance is retained. Vertex 4 is unseen. Return [0, 1, 1, 2, −1].",pythonWalkthrough:"Start at 0. Its neighbors 1 and 2 both get distance 1. Vertex 1 discovers 3 at distance 2. Vertex 2 also reaches 3, whose first distance is retained. Vertex 4 is unseen. Return [0, 1, 1, 2, −1].",explanation:"The first discovery extends a shortest route to the preceding vertex by exactly one edge.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[1, 2], [3], [3], [], []]
start = 0
Output = [0, 1, 1, 2, -1]`}],n=[{args:[[[1,2],[3],[3],[],[]],0],want:[0,1,1,2,-1]},{args:[[[]],0],want:[0]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
