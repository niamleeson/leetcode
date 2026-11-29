const t=`Given a parent array describing a forest and a valid vertex v, make v point directly to its current grandparent. Return the updated array. A root points to itself.

**Examples**

\`\`\`text
parent = [0, 0, 1, 2]
v = 3
Output = [0, 0, 1, 1]
\`\`\`

\`\`\`text
parent = [0, 0]
v = 0
Output = [0, 0]
\`\`\``,e=[{title:"Shorten one link on the way to a root",intuition:"A grandparent lies on the very same path to the root. Skipping one link shortens future searches without changing group membership.",approach:"Read the parent, then its parent. Redirect the original vertex directly to that second vertex.",hints:["Where would the next two parent links take you?"],code:`function solve(parent, v) {
    const p = parent[v];
    parent[v] = parent[p];
    return parent;
}`,pythonCode:`def solve(parent, v):
    p = parent[v]
    parent[v] = parent[p]
    return parent`,englishPseudocode:{javascript:`FUNCTION shorten one link on the way to a root
    Read the current parent
    Follow one more link to find the grandparent
    Replace the vertex’s parent with that grandparent
    Return the updated forest`,python:`FUNCTION shorten one link on the way to a root
    Read the current parent
    Follow one more link to find the grandparent
    Replace the vertex’s parent with that grandparent
    Return the updated forest`},walkthrough:`In [0,0,1,2], vertex 3 currently points to 2.
Vertex 2 points to 1, so redirect 3 to 1.
Return [0,0,1,1]. Vertex 3 still belongs to the group rooted at 0.`,pythonWalkthrough:`In [0,0,1,2], vertex 3 currently points to 2.
Vertex 2 points to 1, so redirect 3 to 1.
Return [0,0,1,1]. Vertex 3 still belongs to the group rooted at 0.`,explanation:"Repeating this operation during root lookup is path halving, used in the optional union-find solution.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parent = [0, 0, 1, 2]
v = 3
Output = [0, 0, 1, 1]`}],n=[{args:[[0,0,1,2],3],want:[0,0,1,1]},{args:[[0,0],0],want:[0,0]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
