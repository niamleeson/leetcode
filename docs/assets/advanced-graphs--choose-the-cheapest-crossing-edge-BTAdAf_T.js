const e=`Given a list of vertices already inside a growing tree and edges [a,b,cost] in input order, return the cheapest edge touching exactly one inside vertex. Break ties by input order. Return an empty list if none crosses.

This exercise teaches Prim’s one-tree rule. The point-connection problem later in this chapter uses Kruskal’s growing forest, where a useful edge can join any two separate groups.

**Examples**

\`\`\`text
inside = [0, 1]
edges = [[0, 1, 1], [0, 2, 6], [1, 2, 3], [2, 3, 1]]
Output = [1, 2, 3]
\`\`\`

\`\`\`text
inside = [0]
edges = [[1, 2, 1]]
Output = []
\`\`\``,t=[{title:"Choose the cheapest crossing edge (Prim alternative)",intuition:"Exactly one endpoint inside means the edge grows the current tree by one vertex without making a cycle.",approach:"Discard internal and external edges, then minimize the cost among the crossing edges.",hints:["Could an edge with both endpoints outside attach anything to the growing tree?"],code:`function solve(inside, edges) {
    const tree = new Set(inside);
    let best = [];
    for (const edge of edges) {
        const [a, b, cost] = edge;
        if (tree.has(a) === tree.has(b)) continue;
        if (!best.length || cost < best[2]) best = edge;
    }
    return best;
}`,pythonCode:`def solve(inside, edges):
    tree = set(inside)
    best = []
    for edge in edges:
        a, b, cost = edge
        if (a in tree) == (b in tree):
            continue
        if not best or cost < best[2]:
            best = edge
    return best`,englishPseudocode:{javascript:`FUNCTION choose the cheapest crossing edge
    Record the vertices in the tree
    For each edge:
        Skip it when both ends are on the same side
        Keep it when it is the cheapest crossing edge seen so far
    Return the chosen edge or an empty list`,python:`FUNCTION choose the cheapest crossing edge
    Record the vertices in the tree
    For each edge:
        Skip it when both ends are on the same side
        Keep it when it is the cheapest crossing edge seen so far
    Return the chosen edge or an empty list`},walkthrough:`Inside [0,1], edges [[0,1,1],[0,2,6],[1,2,3],[2,3,1]].
Skip the internal edge, tentatively choose cost 6, replace it with cost 3, then skip the external edge.
Return [1,2,3].`,pythonWalkthrough:`Inside [0,1], edges [[0,1,1],[0,2,6],[1,2,3],[2,3,1]].
Skip the internal edge, tentatively choose cost 6, replace it with cost 3, then skip the external edge.
Return [1,2,3].`,explanation:"Repeating this choice is Prim’s algorithm. The cut property guarantees that a cheapest crossing edge can be included in a minimum tree.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of tree vertices",E:"number of candidate edges"},example:`inside = [0, 1]
edges = [[0, 1, 1], [0, 2, 6], [1, 2, 3], [2, 3, 1]]
Output = [1, 2, 3]`}],n=[{args:[[0,1],[[0,1,1],[0,2,6],[1,2,3],[2,3,1]]],want:[1,2,3]},{args:[[0],[[1,2,1]]],want:[]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
