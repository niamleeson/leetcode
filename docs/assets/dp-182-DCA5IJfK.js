const t=`In the diamond A→B, A→C, B→D, C→D, list every route from A to D. Identify the repeated question in a recursive count.

roads is a directed acyclic adjacency list indexed from zero. Visit neighbors in their listed order and return the paths as lists of node numbers.

**Examples**

\`\`\`text
roads = [[1, 2], [3], [3], []]
start = 0
end = 3
Output = [[0, 1, 3], [0, 2, 3]]
\`\`\`

\`\`\`text
roads = [[1], [], []]
start = 0
end = 2
Output = []
\`\`\``,n=[{title:"Find the shared stop",intuition:"A path is fixed by its first road and its continuation. Restoring the working path after each visit lets the next road start from the same branching point.",approach:"List each path through the diamond and compare their last stops.",hints:["Restore the path to its old length before taking the next road."],code:`function solve(roads, start, end) {
    const routes = [];
    const path = [start];
    function visit(node) {
        if (node === end) {
            routes.push([...path]);
            return;
        }
        for (const child of roads[node]) {
            path.push(child);
            visit(child);
            path.pop();
        }
    }
    visit(start);
    return routes;
}`,pythonCode:`def solve(roads, start, end):
    routes = []
    path = [start]
    def visit(node):
        if node == end:
            routes.append(path.copy())
            return
        for child in roads[node]:
            path.append(child)
            visit(child)
            path.pop()
    visit(start)
    return routes`,englishPseudocode:{javascript:`FUNCTION find the shared stop
    Begin a path at the starting stop
    FUNCTION visit a stop:
        If it is the destination, save a copy of the whole path and finish this call
        For each outgoing road in the listed order:
            Extend the path to that neighbor and visit it
            Remove the neighbor to restore the path for the next road
    Visit the start and return all completed paths`,python:`FUNCTION find the shared stop
    Begin a path at the starting stop
    FUNCTION visit a stop:
        If it is the destination, save a copy of the whole path and finish this call
        For each outgoing road in the listed order:
            Extend the path to that neighbor and visit it
            Remove the neighbor to restore the path for the next road
    Visit the start and return all completed paths`},walkthrough:`Number A, B, C, D as 0, 1, 2, 3.
Follow 0→1→3 and save [0,1,3].
Remove 3 and 1.
Follow 0→2→3 and save [0,2,3].
Both visits to 3 would ask the same remaining-count question.
Return the two saved paths in that order.`,pythonWalkthrough:`Number A, B, C, D as 0, 1, 2, 3.
Follow 0→1→3 and save [0,1,3].
Remove 3 and 1.
Follow 0→2→3 and save [0,2,3].
Both visits to 3 would ask the same remaining-count question.
Return the two saved paths in that order.`,explanation:"Two different prefixes can reach a common stop with identical choices still to make.",timeComplexity:"O(P + L)",spaceComplexity:"O(H + L)",variables:{P:"number of path prefixes visited, including unsuccessful ones",L:"total number of node entries in all returned routes",H:"maximum number of nodes in a path from the start"},example:`roads = [[1, 2], [3], [3], []]
start = 0
end = 3
Output = [[0, 1, 3], [0, 2, 3]]`}],e=[{args:[[[1,2],[3],[3],[]],0,3],want:[[0,1,3],[0,2,3]]},{args:[[[1],[],[]],0,2],want:[]}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
