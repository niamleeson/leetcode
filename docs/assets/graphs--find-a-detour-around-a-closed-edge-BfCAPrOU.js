const e=`A simple undirected graph is given as adjacency lists. An existing edge between distinct vertices a and b is closed. Return whether a can still reach b while that edge is closed.

**Examples**

\`\`\`text
adj = [[1, 2], [0, 2], [0, 1]]
a = 0
b = 1
Output = true
\`\`\`

\`\`\`text
adj = [[1], [0, 2], [1]]
a = 0
b = 1
Output = false
\`\`\``,n=[{title:"Find a detour around a closed edge",intuition:"A removable edge has an alternate path between its two endpoints. Starting at one endpoint makes it enough to skip the direct first hop to the other and stop when the destination is reached.",approach:"Start a visit-once search at one endpoint, suppress the direct hop, and look for the other endpoint along the remaining edges.",hints:["Could a path still connect the two endpoints without the candidate edge?"],code:`function solve(adj, a, b) {
    const seen = Array(adj.length).fill(false);
    seen[a] = true;
    const pending = [a];
    while (pending.length > 0) {
        const u = pending.pop();
        if (u === b) {
            return true;
        }
        for (const v of adj[u]) {
            if (u === a && v === b) {
                continue;
            }
            if (!(seen[v])) {
                seen[v] = true;
                pending.push(v);
            }
        }
    }
    return false;
}`,pythonCode:`def solve(adj, a, b):
    seen = [False] * len(adj)
    seen[a] = True
    pending = [a]
    while len(pending) > 0:
        u = pending.pop()
        if u == b:
            return True
        for v in adj[u]:
            if u == a and v == b:
                continue
            if not seen[v]:
                seen[v] = True
                pending.append(v)
    return False`,englishPseudocode:{javascript:`FUNCTION find a detour around a closed edge
    Mark the starting endpoint and put it on the pending stack
    While work remains:
        Remove one pending vertex
        If it is the other endpoint, return true
        For each neighbor:
            Skip the closed direct hop from the start
            Mark and schedule any unseen neighbor
    Return false if the search runs out of vertices`,python:`FUNCTION find a detour around a closed edge
    Mark the starting endpoint and put it on the pending stack
    While work remains:
        Remove one pending vertex
        If it is the other endpoint, return true
        For each neighbor:
            Skip the closed direct hop from the start
            Mark and schedule any unseen neighbor
    Return false if the search runs out of vertices`},walkthrough:`In the triangle 0–1–2–0, close 0–1. Start at 0.
Skip neighbor 1 at the closed edge and schedule 2.
At 2, skip seen 0 and schedule 1. Pop 1 and reach the destination.
Return true.`,pythonWalkthrough:`In the triangle 0–1–2–0, close 0–1. Start at 0.
Skip neighbor 1 at the closed edge and schedule 2.
At 2, skip seen 0 and schedule 1. Pop 1 and reach the destination.
Return true.`,explanation:"The primary Redundant Connection solution tests candidate edges from the end of the input. An alternate path proves the first successful candidate in that order can be removed.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"Number of vertices.",E:"Number of undirected edges."},example:`adj = [[1, 2], [0, 2], [0, 1]]
a = 0
b = 1
Output = true`}],t=[{args:[[[1,2],[0,2],[0,1]],0,1],want:!0},{args:[[[1],[0,2],[1]],0,1],want:!1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
