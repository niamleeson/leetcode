const e=`Given child heights measured in nodes, return the number of edges in the longest path through their parent, including a parent-to-descendant path if one side is empty.

**Examples**

\`\`\`text
left = 2
right = 3
Output = 5
\`\`\`

\`\`\`text
left = 0
right = 0
Output = 0
\`\`\``,t=[{title:"Measure a path through the parent",intuition:"Each node on a child chain contributes one edge when the chain is measured from its parent.",approach:"Add the lengths of the left and right arms.",hints:["Compare a one-leaf child with a height of one."],code:`function solve(left, right) {
    return left + right;
}`,pythonCode:`def solve(left, right):
    return left + right`,englishPseudocode:{javascript:`FUNCTION measure a path through the parent
    Count edges from the parent down the deepest left branch
    Count edges from the parent down the deepest right branch
    Join the two counts`,python:`FUNCTION measure a path through the parent
    Count edges from the parent down the deepest left branch
    Count edges from the parent down the deepest right branch
    Join the two counts`},walkthrough:`1. Left height 2 gives two edges down from the root.
2. Right height 3 gives three more.
3. A path crossing the root has 5 edges.`,pythonWalkthrough:`1. Left height 2 gives two edges down from the root.
2. Right height 3 gives three more.
3. A path crossing the root has 5 edges.`,explanation:"The tree diameter may cross a lower ancestor, so compare this candidate at every node.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 3
Output = 5`}],n=[{args:[2,3],want:5},{args:[0,0],want:0}],h={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,h as default,e as descriptionMarkdown,t as solutions};
