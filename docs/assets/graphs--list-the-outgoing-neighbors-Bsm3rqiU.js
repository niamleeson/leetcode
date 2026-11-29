const e=`A directed edge [a,b] goes from a to b. Return the destinations of edges leaving start, in input order.

**Examples**

\`\`\`text
edges = [[0, 1], [2, 0], [0, 3]]
start = 0
Output = [1, 3]
\`\`\`

\`\`\`text
edges = [[0, 1]]
start = 1
Output = []
\`\`\``,t=[{title:"List the outgoing neighbors",intuition:"Only the first endpoint can be the source of a directed edge.",approach:"Scan the edge list and collect the other endpoint whenever the source matches.",hints:["Which position in an edge names its source?"],code:`function solve(edges, start) {
    const neighbors = [];
    for (const [a, b] of edges) {
        if (a === start) neighbors.push(b);
    }
    return neighbors;
}`,pythonCode:`def solve(edges, start):
    return [b for a, b in edges if a == start]`,englishPseudocode:{javascript:`FUNCTION list the outgoing neighbors
    For each directed edge:
        If it begins at the requested vertex, save its destination
    Return the saved destinations`,python:`FUNCTION list the outgoing neighbors
    For each directed edge:
        If it begins at the requested vertex, save its destination
    Return the saved destinations`},walkthrough:`Edges [[0,1],[2,0],[0,3]], start 0.
Save 1, ignore the edge entering 0, then save 3.
Return [1,3].`,pythonWalkthrough:`Edges [[0,1],[2,0],[0,3]], start 0.
Save 1, ignore the edge entering 0, then save 3.
Return [1,3].`,explanation:"Checking for the start at either endpoint would silently treat the graph as undirected.",timeComplexity:"O(E)",spaceComplexity:"O(K)",variables:{E:"number of edges",K:"number of outgoing neighbors returned"},example:`edges = [[0, 1], [2, 0], [0, 3]]
start = 0
Output = [1, 3]`}],n=[{args:[[[0,1],[2,0],[0,3]],0],want:[1,3]},{args:[[[0,1]],1],want:[]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
