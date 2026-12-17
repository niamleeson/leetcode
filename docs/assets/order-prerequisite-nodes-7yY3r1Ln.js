const e="Write `solve(n, edges)`. Nodes are 0 through n − 1. Each distinct directed pair [a, b] means a must finish before b. Return a valid processing order using this tie rule: enqueue initially ready nodes in index order, inspect outgoing edges in input order, and take ready nodes first-in, first-out. If any nodes are trapped in a cycle, return [].\n\n**Examples**\n\n```text\nn = 4\nedges = [[0, 2], [1, 2], [2, 3]]\nOutput = [0, 1, 2, 3]\n```\n\n```text\nn = 3\nedges = [[0, 1], [1, 0]]\nOutput = []\n```",n=[{title:"Release each node when its last prerequisite finishes",intuition:"An incoming edge represents one unfinished prerequisite. The instant a count reaches zero its node becomes eligible.",approach:"Build outgoing lists and incoming counts. Use an array with a moving read index as a queue. Append a dependent when its last incoming prerequisite clears. Check whether the queue eventually includes every node.",hints:["How can you count the work still blocking each node?","What does a nonempty set of unprocessed nodes mean when the ready queue runs dry?"],code:`function solve(n, edges) {
    const outgoing = Array.from({ length: n }, () => []);
    const incoming = Array(n).fill(0);
    for (const [a, b] of edges) {
        outgoing[a].push(b);
        incoming[b]++;
    }
    const order = [];
    for (let i = 0; i < n; i++) {
        if (incoming[i] === 0) order.push(i);
    }
    for (let head = 0; head < order.length; head++) {
        for (const next of outgoing[order[head]]) {
            incoming[next]--;
            if (incoming[next] === 0) order.push(next);
        }
    }
    return order.length === n ? order : [];
}`,pythonCode:`def solve(n, edges):
    outgoing = [[] for _ in range(n)]
    incoming = [0] * n
    for a, b in edges:
        outgoing[a].append(b)
        incoming[b] += 1
    order = [i for i in range(n) if incoming[i] == 0]
    head = 0
    while head < len(order):
        for nxt in outgoing[order[head]]:
            incoming[nxt] -= 1
            if incoming[nxt] == 0:
                order.append(nxt)
        head += 1
    return order if len(order) == n else []`,englishPseudocode:{javascript:`FUNCTION release each node when its last prerequisite finishes
    Record each node’s incoming count and outgoing edges.
    Enqueue every node with zero incoming edges.
    Process the queue from its head, decrementing each dependent count.
        Append each newly unblocked node.
    Return the order if all nodes were reached, or an empty list for a cycle.`,python:`FUNCTION release each node when its last prerequisite finishes
    Record each node’s incoming count and outgoing edges.
    Enqueue every node with zero incoming edges.
    Process the queue from its head, decrementing each dependent count.
        Append each newly unblocked node.
    Return the order if all nodes were reached, or an empty list for a cycle.`},walkthrough:"For n = 4 with 0→2, 1→2, 2→3, the incoming counts start at [0, 0, 2, 1]. The queue starts [0, 1]. Processing 0 leaves node 2 blocked by one edge. Processing 1 releases 2, which then releases 3. Return [0, 1, 2, 3].",pythonWalkthrough:"For n = 4 with 0→2, 1→2, 2→3, the incoming counts start at [0, 0, 2, 1]. The queue starts [0, 1]. Processing 0 leaves node 2 blocked by one edge. Processing 1 releases 2, which then releases 3. Return [0, 1, 2, 3].",explanation:"Every node is queued exactly when its prerequisites have been processed. Among remaining nodes, a cycle prevents the first member from becoming ready.",timeComplexity:"O(n + m)",spaceComplexity:"O(n + m)",variables:{n:"number of nodes",m:"number of directed edges"},example:`n = 4
edges = [[0, 2], [1, 2], [2, 3]]
Output = [0, 1, 2, 3]`}],o=[{args:[4,[[0,2],[1,2],[2,3]]],want:[0,1,2,3]},{args:[3,[[0,1],[1,0]]],want:[]},{args:[0,[]],want:[]},{args:[4,[[3,0]]],want:[1,2,3,0]},{args:[3,[[0,2],[0,1]]],want:[0,2,1]}],i={question:"If 2 depends on both 0 and 1, why is discovering 2 from 0 insufficient to enqueue it?",answer:"Processing 0 removes only one incoming edge. The edge from 1 still represents unfinished work."},t={descriptionMarkdown:e,solutions:n,cases:o,designCheck:i};export{o as cases,t as default,e as descriptionMarkdown,i as designCheck,n as solutions};
