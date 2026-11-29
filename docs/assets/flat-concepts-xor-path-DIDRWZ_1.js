const e=`A nonempty trie stores three-bit integers. Each row gives the child IDs for zero and one, with −1 for a missing branch. Starting at node zero, return the stored integer whose XOR with query is greatest. The query is between 0 and 7.

**Examples**

\`\`\`text
nodes = [[1, -1], [-1, 2], [3, 4], [-1, -1], [-1, -1]]
query = 5
Output = 2
\`\`\`

\`\`\`text
nodes = [[-1, 1], [-1, 2], [-1, 3], [-1, -1]]
query = 7
Output = 7
\`\`\``,t=[{title:"Choose a partner from a whole binary trie",intuition:"A mismatch in a higher bit is worth more than every possible mismatch in the lower bits combined.",hints:["If the preferred branch is missing, which bit must exist in a nonempty subtree?"],approach:"Apply the single-branch choice at each of the three levels and reconstruct the selected number.",code:`function solve(nodes, query) {
    let node = 0;
    let partner = 0;
    for (let pos = 2; pos >= 0; pos--) {
        const bit = (query >> pos) & 1;
        let chosen = 1 - bit;
        if (nodes[node][chosen] === -1) chosen = bit;
        partner = partner * 2 + chosen;
        node = nodes[node][chosen];
    }
    return partner;
}`,pythonCode:`def solve(nodes, query):
    node = partner = 0
    for pos in (2, 1, 0):
        bit = (query >> pos) & 1
        chosen = 1 - bit
        if nodes[node][chosen] == -1:
            chosen = bit
        partner = partner * 2 + chosen
        node = nodes[node][chosen]
    return partner`,walkthrough:`The table stores 010 and 011; query 101 is 5.
At the root pick 0 opposite 1. At node 1 pick 1 opposite 0. At node 2 pick 0 opposite 1.
The chosen partner is 010, or 2. Its XOR with 5 is 7.`,pythonWalkthrough:`The table stores 010 and 011; query 101 is 5.
At the root pick 0 opposite 1. At node 1 pick 1 opposite 0. At node 2 pick 0 opposite 1.
The chosen partner is 010, or 2. Its XOR with 5 is 7.`,explanation:"At every level there is a stored completion below the current node, so the reconstructed partner is present.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION choose a partner from a whole binary trie
    Start at the root with an empty partner prefix
    Read each query bit, most significant first:
        Choose the opposite branch when possible, otherwise the matching one
        Append the chosen bit to the partner and enter that child
    Return the stored number spelled by the path`,python:`FUNCTION choose a partner from a whole binary trie
    Start at the root with an empty partner prefix
    Read each query bit, most significant first:
        Choose the opposite branch when possible, otherwise the matching one
        Append the chosen bit to the partner and enter that child
    Return the stored number spelled by the path`},example:`nodes = [[1, -1], [-1, 2], [3, 4], [-1, -1], [-1, -1]]
query = 5
Output = 2`}],n=[{args:[[[1,-1],[-1,2],[3,4],[-1,-1],[-1,-1]],5],want:2},{args:[[[-1,1],[-1,2],[-1,3],[-1,-1]],7],want:7},{args:[[[1,-1],[-1,2],[3,4],[-1,-1],[-1,-1]],0],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
