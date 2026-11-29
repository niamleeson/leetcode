const e=`Parallel arrays prev and following give the left and right neighbors of every linked-list node, using -1 when absent. Given a valid node, return its two neighbors in that order.

**Examples**

\`\`\`text
prev = [-1, 0, 1]
following = [1, 2, -1]
node = 1
Output = [0, 2]
\`\`\`

\`\`\`text
prev = [-1]
following = [-1]
node = 0
Output = [-1, -1]
\`\`\``,n=[{title:"Find the two neighbors of a node",intuition:"The two stored links let you reach either neighbor without walking through the rest of the list.",approach:"Read both links at the same node index.",hints:["Which array points back toward the beginning?"],code:`function solve(prev, following, node) {
    return [prev[node], following[node]];
}`,pythonCode:`def solve(prev, following, node):
    return [prev[node], following[node]]`,englishPseudocode:{javascript:`FUNCTION find the two neighbors of a node
    Read the predecessor stored at the node
    Read the successor stored at the same node
    Return the two neighbors from left to right`,python:`FUNCTION find the two neighbors of a node
    Read the predecessor stored at the node
    Read the successor stored at the same node
    Return the two neighbors from left to right`},walkthrough:`1. For prev [-1, 0, 1], following [1, 2, -1] and node 1, the backward link is 0 and the forward link is 2.
2. Return [0, 2].`,pythonWalkthrough:`1. For prev [-1, 0, 1], following [1, 2, -1] and node 1, the backward link is 0 and the forward link is 2.
2. Return [0, 2].`,explanation:"A missing neighbor stays visible as -1, including at either end.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prev = [-1, 0, 1]
following = [1, 2, -1]
node = 1
Output = [0, 2]`}],o=[{args:[[-1,0,1],[1,2,-1],1],want:[0,2]},{args:[[-1],[-1],0],want:[-1,-1]},{args:[[-1,0],[1,-1],0],want:[-1,1]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
