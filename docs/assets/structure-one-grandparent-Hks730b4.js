const n=`For each node, parent gives its parent index or -1 for the root. Given a valid node, return its grandparent, or -1 when fewer than two upward steps exist.

**Examples**

\`\`\`text
parent = [-1, 0, 1, 1]
node = 3
Output = 0
\`\`\`

\`\`\`text
parent = [-1, 0]
node = 1
Output = -1
\`\`\``,t=[{title:"Follow two parent links",intuition:"Two single upward steps form one jump of length two.",hints:["What should happen if the first step already reaches the missing parent?"],approach:"Follow the first link, check it exists, and then follow the second.",explanation:"Stopping at a missing parent preserves the root boundary.",code:`function solve(parent, node) {
    const p = parent[node];
    if (p === -1) return -1;
    return parent[p];
}`,pythonCode:`def solve(parent, node):
    p = parent[node]
    if p == -1:
        return -1
    return parent[p]`,englishPseudocode:{javascript:`FUNCTION follow two parent links
    Read the parent of the target.
    If it is missing:
        Report that there is no grandparent.
    Otherwise return that parent’s parent.`,python:`FUNCTION follow two parent links
    Read the parent of the target.
    If it is missing:
        Report that there is no grandparent.
    Otherwise return that parent’s parent.`},walkthrough:`Node 3 has parent 1.
Node 1 has parent 0. Return 0.`,pythonWalkthrough:`Node 3 has parent 1.
Node 1 has parent 0. Return 0.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parent = [-1, 0, 1, 1]
node = 3
Output = 0`}],e=[{args:[[-1,0,1,1],3],want:0},{args:[[-1,0],1],want:-1},{args:[[-1],0],want:-1}],r={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,r as default,n as descriptionMarkdown,t as solutions};
