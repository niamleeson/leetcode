const e=`parent gives each node’s parent index in one rooted tree, with −1 at the root. Return the depth of a valid node, measured in edges.

**Examples**

\`\`\`text
parent = [-1, 0, 1, 1]
node = 3
Output = 2
\`\`\`

\`\`\`text
parent = [-1]
node = 0
Output = 0
\`\`\``,t=[{title:"Count edges to the root",intuition:"Every nonroot node has one step toward the root.",approach:"Follow parent links until reaching the root marker.",hints:["How many edges does the root need to cross to reach itself?"],code:`function solve(parent, node) {
    let depth = 0;
    while (parent[node] !== -1) {
        node = parent[node];
        depth++;
    }
    return depth;
}`,pythonCode:`def solve(parent, node):
    depth = 0
    while parent[node] != -1:
        node = parent[node]
        depth += 1
    return depth`,englishPseudocode:{javascript:`FUNCTION count edges to the root
    Start at the given node with no edges crossed
    While it has a parent:
        Climb one edge and count it
    Return the distance climbed`,python:`FUNCTION count edges to the root
    Start at the given node with no edges crossed
    While it has a parent:
        Climb one edge and count it
    Return the distance climbed`},walkthrough:"With parents [-1, 0, 1, 1], start at 3. Climb to 1, then to 0. At 0 the parent is −1. Return 2.",pythonWalkthrough:"With parents [-1, 0, 1, 1], start at 3. Climb to 1, then to 0. At 0 the parent is −1. Return 2.",explanation:"Every iteration removes one edge from the unique route to the root.",timeComplexity:"O(H)",spaceComplexity:"O(1)",variables:{H:"number of nodes on the route to the root"},example:`parent = [-1, 0, 1, 1]
node = 3
Output = 2`}],n=[{args:[[-1,0,1,1],3],want:2},{args:[[-1],0],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
