const e=`For the diamond, fill the same counts in the supplied order D, B, C, A. Record which already-known values each node reads.

roads is a directed acyclic adjacency list. order lists each node once, after every outgoing neighbor.

**Examples**

\`\`\`text
roads = [[1, 2], [3], [3], []]
end = 3
order = [3, 1, 2, 0]
Output = [2, 1, 1, 1]
\`\`\`

\`\`\`text
roads = [[1], [], []]
end = 1
order = [2, 1, 0]
Output = [1, 1, 0]
\`\`\``,n=[{title:"Use a supplied order",intuition:"The supplied order places every successor before its predecessor. Each outgoing road can read the successor’s completed count directly.",approach:"Follow the supplied fill order and add outgoing neighbors whose counts are already known.",hints:["Which neighbors have counts before you process A?"],code:`function solve(roads, end, order) {
    const count = Array(roads.length).fill(0);
    for (const node of order) {
        if (node === end) {
            count[node] = 1;
        } else {
            for (const child of roads[node]) count[node] += count[child];
        }
    }
    return count;
}`,pythonCode:`def solve(roads, end, order):
    count = [0] * len(roads)
    for node in order:
        if node == end:
            count[node] = 1
        else:
            count[node] = sum(count[child] for child in roads[node])
    return count`,englishPseudocode:{javascript:`FUNCTION use a supplied order
    Start a count for every node
    Read nodes in the supplied dependency order:
        Give the destination one completed route
        For every other node, add the saved counts for its outgoing roads
    Return the counts in node order`,python:`FUNCTION use a supplied order
    Start a count for every node
    Read nodes in the supplied dependency order:
        Give the destination one completed route
        For every other node, add the saved counts for its outgoing roads
    Return the counts in node order`},walkthrough:`Order [3,1,2,0]: node 3, the destination, gets 1.
Node 1 reads 3 and gets 1.
Node 2 also reads 3 and gets 1.
Node 0 reads 1 and 2, adding 1 + 1 = 2.
Return [2,1,1,1].`,pythonWalkthrough:`Order [3,1,2,0]: node 3, the destination, gets 1.
Node 1 reads 3 and gets 1.
Node 2 also reads 3 and gets 1.
Node 0 reads 1 and 2, adding 1 + 1 = 2.
Return [2,1,1,1].`,explanation:"The order can swap unrelated stops while keeping every dependency ready.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"number of nodes",E:"number of directed edges"},example:`roads = [[1, 2], [3], [3], []]
end = 3
order = [3, 1, 2, 0]
Output = [2, 1, 1, 1]`}],o=[{args:[[[1,2],[3],[3],[]],3,[3,1,2,0]],want:[2,1,1,1]},{args:[[[1],[],[]],1,[2,1,0]],want:[1,1,0]}],d={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,d as default,e as descriptionMarkdown,n as solutions};
