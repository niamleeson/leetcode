const n=`Given a directed graph with no cycles and one destination, return each node's route count using memoized DFS. An unrelated dead end has zero routes.

roads is a directed acyclic adjacency list. Stop a route immediately upon reaching end. Return counts indexed by node number.

**Examples**

\`\`\`text
roads = [[1, 2], [3], [3], []]
end = 3
Output = [2, 1, 1, 1]
\`\`\`

\`\`\`text
roads = [[1], [], []]
end = 1
Output = [1, 1, 0]
\`\`\``,e=[{title:"Count routes from every stop",intuition:"Once a traveler reaches a given node, the number of ways to finish depends only on that node. A saved zero for a dead end is a valid answer too.",approach:"Save each stop’s route count after exploring its outgoing neighbors.",hints:["Store zero as an answer for an unrelated dead end."],code:`function solve(roads, end) {
    const count = Array(roads.length).fill(null);
    function visit(node) {
        if (count[node] !== null) return count[node];
        let total = 0;
        if (node === end) {
            total = 1;
        } else {
            for (const child of roads[node]) total += visit(child);
        }
        count[node] = total;
        return total;
    }
    for (let node = 0; node < roads.length; node++) visit(node);
    return count;
}`,pythonCode:`def solve(roads, end):
    count = [None] * len(roads)
    def visit(node):
        if count[node] is not None:
            return count[node]
        if node == end:
            total = 1
        else:
            total = sum(visit(child) for child in roads[node])
        count[node] = total
        return total
    for node in range(len(roads)):
        visit(node)
    return count`,englishPseudocode:{javascript:`FUNCTION count routes from every stop
    Begin with every node’s answer unknown
    FUNCTION count routes from one node:
        If an answer is saved here, reuse it
        At the destination count the empty route once
        Else sum the counts of every outgoing neighbor, starting from zero
        Save and return the count
    Request the count for each node and return the answers in node order`,python:`FUNCTION count routes from every stop
    Begin with every node’s answer unknown
    FUNCTION count routes from one node:
        If an answer is saved here, reuse it
        At the destination count the empty route once
        Else sum the counts of every outgoing neighbor, starting from zero
        Save and return the count
    Request the count for each node and return the answers in node order`},walkthrough:`For the diamond, ask for 0.
Follow 1 to 3: save 3→1 route, then 1→1.
Follow 2 to 3: reuse 3’s count of 1 and save 2→1.
Save 0→2.
All remaining node requests read saved answers.
Return [2,1,1,1].`,pythonWalkthrough:`For the diamond, ask for 0.
Follow 1 to 3: save 3→1 route, then 1→1.
Follow 2 to 3: reuse 3’s count of 1 and save 2→1.
Save 0→2.
All remaining node requests read saved answers.
Return [2,1,1,1].`,explanation:"Shared suffix routes contribute to every incoming route even though their count is computed only once.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of nodes",E:"number of directed edges"},example:`roads = [[1, 2], [3], [3], []]
end = 3
Output = [2, 1, 1, 1]`}],o=[{args:[[[1,2],[3],[3],[]],3],want:[2,1,1,1]},{args:[[[1],[],[]],1],want:[1,1,0]}],t={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,t as default,n as descriptionMarkdown,e as solutions};
