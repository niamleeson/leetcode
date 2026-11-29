const e=`For A→B→D and A→C→D, start with D answered and repeatedly pick a node whose outgoing neighbors all have answers. Return one valid fill order even when both B and C are ready.

roads is a directed acyclic adjacency list. Break ties between ready nodes using the smallest node number.

**Examples**

\`\`\`text
roads = [[1, 2], [3], [3], []]
Output = [3, 1, 2, 0]
\`\`\`

\`\`\`text
roads = [[1], [], []]
Output = [1, 0, 2]
\`\`\``,n=[{title:"Pick the next ready node",intuition:"A node is ready once all of its outgoing neighbors are finished. Every remaining acyclic collection has at least one such node. Choose the smallest numbered ready node for a repeatable answer.",approach:"Repeatedly pick a stop whose outgoing neighbors are all finished.",hints:["Which unfinished stop has no unanswered outgoing neighbor?"],code:`function solve(roads) {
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
    return order;
}`,pythonCode:`def solve(roads):
    done = [False] * len(roads)
    order = []
    while len(order) < len(roads):
        for node, children in enumerate(roads):
            if not done[node] and all(done[child] for child in children):
                done[node] = True
                order.append(node)
                break
    return order`,englishPseudocode:{javascript:`FUNCTION pick the next ready node
    Begin with an empty order and mark every node unfinished
    Until all nodes have been ordered:
        Scan the nodes from the lowest number upward
        Select the first unfinished node whose outgoing neighbors are all finished
        Mark it finished and append it to the order
    Return the constructed order`,python:`FUNCTION pick the next ready node
    Begin with an empty order and mark every node unfinished
    Until all nodes have been ordered:
        Scan the nodes from the lowest number upward
        Select the first unfinished node whose outgoing neighbors are all finished
        Mark it finished and append it to the order
    Return the constructed order`},walkthrough:`For the diamond, only 3 has no unfinished neighbors, so pick 3.
Both 1 and 2 now qualify; choose 1 by the lowest-number rule.
Node 0 still waits for 2.
Pick 2, then 0.
The order is [3,1,2,0].`,pythonWalkthrough:`For the diamond, only 3 has no unfinished neighbors, so pick 3.
Both 1 and 2 now qualify; choose 1 by the lowest-number rule.
Node 0 still waits for 2.
Pick 2, then 0.
The order is [3,1,2,0].`,explanation:"A ready stop needs no unknown counts. Choosing either of two ready stops preserves that property.",timeComplexity:"O(V × (V + E))",spaceComplexity:"O(V)",variables:{V:"number of nodes",E:"number of directed edges"},example:`roads = [[1, 2], [3], [3], []]
Output = [3, 1, 2, 0]`}],o=[{args:[[[1,2],[3],[3],[]]],want:[3,1,2,0]},{args:[[[1],[],[]]],want:[1,0,2]}],r={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,n as solutions};
