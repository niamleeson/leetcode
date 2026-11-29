const e=`Given the sum at the parent and the two component sizes, compute the sum at the child without visiting every node again.

below includes the child. outside includes its parent. parentSum is the sum of distances to all tree nodes from that parent.

**Examples**

\`\`\`text
parentSum = 4
below = 2
outside = 2
Output = 4
\`\`\`

\`\`\`text
parentSum = 4
below = 1
outside = 3
Output = 6
\`\`\``,t=[{title:"Update one distance sum",intuition:"Crossing the edge shortens the path to every node on the child side by one. Distances to every node across the other side grow by one.",approach:"Adjust the parent’s saved total once for each side size. Use a negative change for the child side and a positive change for the other side.",hints:["Which side gets closer as you move toward the child?"],code:`function solve(parentSum, below, outside) {
    return parentSum - below + outside;
}`,pythonCode:`def solve(parentSum, below, outside):
    return parentSum - below + outside`,englishPseudocode:{javascript:`FUNCTION update one distance sum
    Begin with the distance sum at the parent
    Subtract one for every node below the child
    Add one for every node outside that subtree
    Return the updated distance sum`,python:`FUNCTION update one distance sum
    Begin with the distance sum at the parent
    Subtract one for every node below the child
    Add one for every node outside that subtree
    Return the updated distance sum`},walkthrough:`Parent sum 4, child side 2, other side 2.
The two closer nodes remove 2, leaving 2.
The two farther nodes add 2.
Return 4.`,pythonWalkthrough:`Parent sum 4, child side 2, other side 2.
The two closer nodes remove 2, leaving 2.
The two farther nodes add 2.
Return 4.`,explanation:"The parent itself belongs to the outside count, and the child belongs to the below count. Including both endpoints accounts for the distance changes from zero to one and from one to zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parentSum = 4
below = 2
outside = 2
Output = 4`}],n=[{args:[4,2,2],want:4},{args:[4,1,3],want:6}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
