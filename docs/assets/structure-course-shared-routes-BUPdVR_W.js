const e=`In a directed graph, adj[u] lists the IDs reachable by one direct train from station u. Return in increasing order all stations reachable from start that can also reach start. Include start.

**Examples**

\`\`\`text
adj = [[1], [0, 2], []]
start = 0
Output = [0, 1]
\`\`\`

\`\`\`text
adj = [[]]
start = 0
Output = [0]
\`\`\``,n=[{title:"Find the round-trip stations from one start",intuition:"A reverse search from the start discovers exactly the stations that could originally return to it.",hints:["Why is an outward search alone insufficient?"],approach:"Intersect forward reachability with reverse reachability.",explanation:"For any two vertices in the intersection, the path through the start connects them in each direction.",code:`function solve(adj, start) {
    const reverse = adj.map(() => []);
    for (let u = 0; u < adj.length; u++) {
        for (const v of adj[u]) reverse[v].push(u);
    }
    function reach(graph) {
        const seen = new Set([start]), todo = [start];
        while (todo.length) {
            for (const v of graph[todo.pop()]) {
                if (seen.has(v)) continue;
                seen.add(v);
                todo.push(v);
            }
        }
        return seen;
    }
    const out = reach(adj), back = reach(reverse);
    return adj.flatMap((_, u) => out.has(u) && back.has(u) ? [u] : []);
}`,pythonCode:`def solve(adj, start):
    reverse = [[] for _ in adj]
    for u, row in enumerate(adj):
        for v in row:
            reverse[v].append(u)
    def reach(graph):
        seen, todo = {start}, [start]
        while todo:
            for v in graph[todo.pop()]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        return seen
    out, back = reach(adj), reach(reverse)
    return [u for u in range(len(adj)) if u in out and u in back]`,englishPseudocode:{javascript:`FUNCTION find the round-trip stations from one start
    Build a second graph with every arrow reversed
    FUNCTION find reachable stations in one graph:
        Schedule the start and explore all its unseen neighbors
        Return the set of reached stations
    Search once in each direction
    Return station IDs that occur in both sets, in increasing order`,python:`FUNCTION find the round-trip stations from one start
    Build a second graph with every arrow reversed
    FUNCTION find reachable stations in one graph:
        Schedule the start and explore all its unseen neighbors
        Return the set of reached stations
    Search once in each direction
    Return station IDs that occur in both sets, in increasing order`},walkthrough:"For 0→1, 1→0, 1→2, start at 0. Forward search finds 0, 1 and 2. In the reversed graph only 0 and 1 are reachable. Return [0, 1].",pythonWalkthrough:"For 0→1, 1→0, 1→2, start at 0. Forward search finds 0, 1 and 2. In the reversed graph only 0 and 1 are reachable. Return [0, 1].",timeComplexity:"O(V + E)",spaceComplexity:"O(V + E)",variables:{V:"number of vertices",E:"number of adjacency entries"},example:`adj = [[1], [0, 2], []]
start = 0
Output = [0, 1]`}],t=[{args:[[[1],[0,2],[]],0],want:[0,1]},{args:[[[]],0],want:[0]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
