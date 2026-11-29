const e=`Draw a root with two leaf children. Return the sum of the distances from the root to all three nodes.

leaves is the number of leaves connected directly to the root. All edges have unit length.

**Examples**

\`\`\`text
leaves = 2
Output = 2
\`\`\`

\`\`\`text
leaves = 0
Output = 0
\`\`\`

\`\`\`text
leaves = 4
Output = 4
\`\`\``,t=[{title:"Add distances from one root",intuition:"In this star-shaped tree every leaf lies exactly one edge from the root. The root contributes zero distance to itself.",approach:"Treat the root’s contribution and the leaves’ contributions separately. The root adds zero and each leaf adds one.",hints:["What distance does each direct child contribute?"],code:`function solve(leaves) {
    return leaves;
}`,pythonCode:`def solve(leaves):
    return leaves`,englishPseudocode:{javascript:`FUNCTION add distances from one root
    Count one unit of distance for each leaf
    Add zero for the root and return the total`,python:`FUNCTION add distances from one root
    Count one unit of distance for each leaf
    Add zero for the root and return the total`},walkthrough:`Start at the root.
The root is distance 0 from itself.
The left leaf is distance 1, and the right leaf is distance 1.
Return 0 + 1 + 1 = 2.`,pythonWalkthrough:`Start at the root.
The root is distance 0 from itself.
The left leaf is distance 1, and the right leaf is distance 1.
Return 0 + 1 + 1 = 2.`,explanation:"For two leaves the distances are 0, 1, and 1. Increasing the number of leaves by one increases the total by exactly one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`leaves = 2
Output = 2`}],n=[{args:[2],want:2},{args:[0],want:0},{args:[4],want:4}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
