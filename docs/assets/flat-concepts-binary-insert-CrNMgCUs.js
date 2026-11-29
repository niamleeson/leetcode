const e="Build a trie for a list of integers from 0 to 7. Return its node table. Root is row 0. Each row [zeroChild, oneChild] begins as [−1, −1]. Add missing nodes in first-visit order as you read the three bits of each value from left to right.\n\n**Examples**\n\n```text\nvalues = [2, 3]\nOutput = [[1, -1], [-1, 2], [3, 4], [-1, -1], [-1, -1]]\n```\n\n```text\nvalues = []\nOutput = [[-1, -1]]\n```",t=[{title:"Store three-bit labels as trie paths",intuition:"A fixed-width binary label is a word over two letters, zero and one.",hints:["When two values agree in their first two bits, how many branches should those bits occupy?"],approach:"Store children in two slots per node and reuse the shared leading path.",code:`function solve(values) {
    const nodes = [[-1, -1]];
    for (const value of values) {
        let node = 0;
        for (let pos = 2; pos >= 0; pos--) {
            const bit = (value >> pos) & 1;
            if (nodes[node][bit] === -1) {
                nodes[node][bit] = nodes.length;
                nodes.push([-1, -1]);
            }
            node = nodes[node][bit];
        }
    }
    return nodes;
}`,pythonCode:`def solve(values):
    nodes = [[-1, -1]]
    for value in values:
        node = 0
        for pos in (2, 1, 0):
            bit = (value >> pos) & 1
            if nodes[node][bit] == -1:
                nodes[node][bit] = len(nodes)
                nodes.append([-1, -1])
            node = nodes[node][bit]
    return nodes`,walkthrough:`The label 2 is 010. Its path creates nodes 1, 2 and 3.
The label 3 is 011. Its first two edges reuse nodes 1 and 2. The last bit creates node 4.
Node 2 now has children [3, 4]. The two leaves have no children.`,pythonWalkthrough:`The label 2 is 010. Its path creates nodes 1, 2 and 3.
The label 3 is 011. Its first two edges reuse nodes 1 and 2. The last bit creates node 4.
Node 2 now has children [3, 4]. The two leaves have no children.`,explanation:"Node numbers are allocated only for new prefixes. Duplicating an input value reuses its complete path.",timeComplexity:"O(N + 1)",spaceComplexity:"O(U)",variables:{N:"number of three-bit input labels",U:"number of allocated prefix nodes including the root"},englishPseudocode:{javascript:`FUNCTION store three-bit labels as trie paths
    Start with one empty root
    For each value return to the root:
        For each of its three bits, starting at the largest:
            Create the bit’s child if it is missing
            Follow that child
    Return the node table`,python:`FUNCTION store three-bit labels as trie paths
    Start with one empty root
    For each value return to the root:
        For each of its three bits, starting at the largest:
            Create the bit’s child if it is missing
            Follow that child
    Return the node table`},example:`values = [2, 3]
Output = [[1, -1], [-1, 2], [3, 4], [-1, -1], [-1, -1]]`}],n=[{args:[[2,3]],want:[[1,-1],[-1,2],[3,4],[-1,-1],[-1,-1]]},{args:[[]],want:[[-1,-1]]},{args:[[7,7]],want:[[-1,1],[-1,2],[-1,3],[-1,-1]]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
