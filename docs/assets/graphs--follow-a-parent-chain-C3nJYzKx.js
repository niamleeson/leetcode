const t=`A parent array describes a forest, with each root pointing to itself. Return the representative of vertex v.

**Examples**

\`\`\`text
parent = [0, 0, 1, 3]
v = 2
Output = 0
\`\`\`

\`\`\`text
parent = [0, 0, 1, 3]
v = 3
Output = 3
\`\`\``,e=[{title:"Follow a parent chain",intuition:"All vertices in one group eventually lead to the same self-parented root.",approach:"Repeatedly replace the current vertex with its parent until it is already the root.",hints:["What makes a root different from every other vertex in its tree?"],code:`function solve(parent, v) {
    while (parent[v] !== v) v = parent[v];
    return v;
}`,pythonCode:`def solve(parent, v):
    while parent[v] != v:
        v = parent[v]
    return v`,englishPseudocode:{javascript:`FUNCTION follow a parent chain
    Start at the requested vertex
    While it points to another vertex:
        Move to its parent
    Return the vertex that points to itself`,python:`FUNCTION follow a parent chain
    Start at the requested vertex
    While it points to another vertex:
        Move to its parent
    Return the vertex that points to itself`},walkthrough:`Parent [0,0,1,3], start 2.
Follow 2 to 1, then 1 to 0.
Vertex 0 points to itself, so return 0.`,pythonWalkthrough:`Parent [0,0,1,3], start 2.
Follow 2 to 1, then 1 to 0.
Vertex 0 points to itself, so return 0.`,explanation:"In union-find, connecting vertices with different representatives joins two components. Matching representatives expose a redundant connection.",timeComplexity:"O(H)",spaceComplexity:"O(1)",variables:{H:"height of the parent tree plus one"},example:`parent = [0, 0, 1, 3]
v = 2
Output = 0`}],n=[{args:[[0,0,1,3],2],want:0},{args:[[0,0,1,3],3],want:3}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
