const e=`Given a positive vertex count n and undirected edges [a,b,cost] sorted from cheapest to most expensive, return the minimum spanning tree cost, or minus one if no spanning tree exists. Vertices are numbered from zero and costs are nonnegative.

**Examples**

\`\`\`text
n = 4
edges = [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4]]
Output = 7
\`\`\`

\`\`\`text
n = 3
edges = [[0, 2, 1]]
Output = -1
\`\`\`

\`\`\`text
n = 1
edges = []
Output = 0
\`\`\``,n=[{title:"Build a tree from sorted edges",intuition:"In sorted order, the first edge joining two different components is a cheapest safe connection.",approach:"Use the parent-chain technique from Graphs to join separate components. Count accepted edges and their total cost.",hints:["Can an edge inside a connected component help you reach a new component?"],code:`function solve(n, edges) {
    const parent = Array.from({length: n}, (_, i) => i);
    function root(v) {
        while (parent[v] !== v) v = parent[v];
        return v;
    }
    let used = 0;
    let total = 0;
    for (const [a, b, cost] of edges) {
        const x = root(a);
        const y = root(b);
        if (x === y) continue;
        parent[x] = y;
        used++;
        total += cost;
    }
    return used === n - 1 ? total : -1;
}`,pythonCode:`def solve(n, edges):
    parent = list(range(n))
    def root(v):
        while parent[v] != v:
            v = parent[v]
        return v
    used = 0
    total = 0
    for a, b, cost in edges:
        x, y = root(a), root(b)
        if x == y:
            continue
        parent[x] = y
        used += 1
        total += cost
    return total if used == n - 1 else -1`,englishPseudocode:{javascript:`FUNCTION build a tree from sorted edges
    Give each vertex its own group
        To find a group, follow parent links to their root
    For each edge in increasing price order:
        Find both endpoint groups and skip an edge within one group
        Join the two groups, count the edge and add its price
    Return the total if exactly enough edges connected all vertices, otherwise report failure`,python:`FUNCTION build a tree from sorted edges
    Give each vertex its own group
        To find a group, follow parent links to their root
    For each edge in increasing price order:
        Find both endpoint groups and skip an edge within one group
        Join the two groups, count the edge and add its price
    Return the total if exactly enough edges connected all vertices, otherwise report failure`},walkthrough:`For 4 vertices, sorted edges [[0,1,1],[1,2,2],[0,2,3],[2,3,4]].
Take the first two for cost 3.
Skip the third because 0 and 2 are connected.
Take the last for total 7.
Three edges connect all four vertices.`,pythonWalkthrough:`For 4 vertices, sorted edges [[0,1,1],[1,2,2],[0,2,3],[2,3,4]].
Take the first two for cost 3.
Skip the third because 0 and 2 are connected.
Take the last for total 7.
Three edges connect all four vertices.`,explanation:"This is Kruskal’s algorithm. The plain parent chains here can have linear height. The critical-edge problem reruns this construction with one changed edge rule.",timeComplexity:"O(V + E × V)",spaceComplexity:"O(V)",variables:{V:"number of vertices",E:"number of sorted edges"},example:`n = 4
edges = [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4]]
Output = 7`}],t=[{args:[4,[[0,1,1],[1,2,2],[0,2,3],[2,3,4]]],want:7},{args:[3,[[0,2,1]]],want:-1},{args:[1,[]],want:0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
