const e=`Generate a valid order for any small acyclic graph by repeatedly selecting ready nodes. Fill the route counts in the generated order.

roads is a directed acyclic adjacency list. Return [fill order, counts by node]. Break ties between ready nodes using the smallest number.

**Examples**

\`\`\`text
roads = [[1, 2], [3], [3], []]
end = 3
Output = [[3, 1, 2, 0], [2, 1, 1, 1]]
\`\`\`

\`\`\`text
roads = [[1], [], []]
end = 1
Output = [[1, 0, 2], [1, 1, 0]]
\`\`\``,n=[{title:"Build and use a dependency order",intuition:"First resolve which answers must come earlier. In that order each route count can be computed from its finished neighbors.",approach:"Construct a successor-first order, then fill the counts in that order.",hints:["First make every dependency available, then add its route count."],code:`function solve(roads, end) {
    const done = Array(roads.length).fill(false);
    const order = [];
    while (order.length < roads.length) {
        for (let node = 0; node < roads.length; node++) {
            if (!done[node] && roads[node].every(child => done[child])) {
                done[node] = true;
                order.push(node);
                break;
            }
        }
    }
    const count = Array(roads.length).fill(0);
    for (const node of order) {
        if (node === end) count[node] = 1;
        else for (const child of roads[node]) count[node] += count[child];
    }
    return [order, count];
}`,pythonCode:`def solve(roads, end):
    done = [False] * len(roads)
    order = []
    while len(order) < len(roads):
        for node, children in enumerate(roads):
            if not done[node] and all(done[child] for child in children):
                done[node] = True
                order.append(node)
                break
    count = [0] * len(roads)
    for node in order:
        if node == end:
            count[node] = 1
        else:
            count[node] = sum(count[child] for child in roads[node])
    return [order, count]`,englishPseudocode:{javascript:`FUNCTION build and use a dependency order
    Begin with an empty order and mark every node unfinished
    Until all nodes have been ordered:
        Scan the nodes from the lowest number upward
        Select the first unfinished node whose outgoing neighbors are all finished
        Mark it finished and append it to the order
    Visit nodes in the order you built:
        Count one route at the destination
        Else add the route counts on every outgoing road
    Return both the fill order and the counts by node`,python:`FUNCTION build and use a dependency order
    Begin with an empty order and mark every node unfinished
    Until all nodes have been ordered:
        Scan the nodes from the lowest number upward
        Select the first unfinished node whose outgoing neighbors are all finished
        Mark it finished and append it to the order
    Visit nodes in the order you built:
        Count one route at the destination
        Else add the route counts on every outgoing road
    Return both the fill order and the counts by node`},walkthrough:`For the diamond, only 3 has no unfinished neighbors, so pick 3.
Both 1 and 2 now qualify; choose 1 by the lowest-number rule.
Node 0 still waits for 2.
Pick 2, then 0.
The order is [3,1,2,0].
Read that order: 3 gets 1; 1 and 2 each read 1; 0 gets their sum 2.
Return [[3,1,2,0],[2,1,1,1]].`,pythonWalkthrough:`For the diamond, only 3 has no unfinished neighbors, so pick 3.
Both 1 and 2 now qualify; choose 1 by the lowest-number rule.
Node 0 still waits for 2.
Pick 2, then 0.
The order is [3,1,2,0].
Read that order: 3 gets 1; 1 and 2 each read 1; 0 gets their sum 2.
Return [[3,1,2,0],[2,1,1,1]].`,explanation:"A finite acyclic graph always has a remaining stop with no unfinished successor.",timeComplexity:"O(V × (V + E))",spaceComplexity:"O(V)",variables:{V:"number of nodes",E:"number of directed edges"},example:`roads = [[1, 2], [3], [3], []]
end = 3
Output = [[3, 1, 2, 0], [2, 1, 1, 1]]`}],o=[{args:[[[1,2],[3],[3],[]],3],want:[[3,1,2,0],[2,1,1,1]]},{args:[[[1],[],[]],1],want:[[1,0,2],[1,1,0]]}],d={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,d as default,e as descriptionMarkdown,n as solutions};
