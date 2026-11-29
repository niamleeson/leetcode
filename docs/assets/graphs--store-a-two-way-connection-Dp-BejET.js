const e=`An array of adjacency lists has one list for each vertex. Add one undirected edge between two distinct vertices a and b and return the updated adjacency lists. The edge was absent.

**Examples**

\`\`\`text
adj = [[1], [0], []]
a = 1
b = 2
Output = [[1], [0, 2], [1]]
\`\`\`

\`\`\`text
adj = [[], []]
a = 0
b = 1
Output = [[1], [0]]
\`\`\``,n=[{title:"Store a two-way connection",intuition:"An undirected edge must be discoverable from either endpoint, even if the input lists the pair only once.",approach:"Append each endpoint to the other endpoint’s existing neighbor list.",hints:["Could a search starting at b discover a if you store only the first direction?"],code:`function solve(adj, a, b) {
    adj[a].push(b);
    adj[b].push(a);
    return adj;
}`,pythonCode:`def solve(adj, a, b):
    adj[a].append(b)
    adj[b].append(a)
    return adj`,englishPseudocode:{javascript:`FUNCTION store a two-way connection
    Add the second endpoint to the first endpoint’s neighbors
    Add the first endpoint to the second endpoint’s neighbors
    Return the updated adjacency lists`,python:`FUNCTION store a two-way connection
    Add the second endpoint to the first endpoint’s neighbors
    Add the first endpoint to the second endpoint’s neighbors
    Return the updated adjacency lists`},walkthrough:`The lists [[1], [0], []] already connect 0 with 1.
Add edge [1, 2]: append 2 to the neighbors of 1 and 1 to the neighbors of 2.
Return [[1], [0, 2], [1]].`,pythonWalkthrough:`The lists [[1], [0], []] already connect 0 with 1.
Add edge [1, 2]: append 2 to the neighbors of 1 and 1 to the neighbors of 2.
Return [[1], [0, 2], [1]].`,explanation:"Two appended entries represent a single undirected edge. Existing adjacency lists are updated in place. Appending is amortized constant time.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`adj = [[1], [0], []]
a = 1
b = 2
Output = [[1], [0, 2], [1]]`}],t=[{args:[[[1],[0],[]],1,2],want:[[1],[0,2],[1]]},{args:[[[],[]],0,1],want:[[1],[0]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
