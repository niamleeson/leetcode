const e=`Given downward lengths 2 and 3 measured from the same node into different children, return the length of the path through that node. Decide which single length could continue upward to its parent.

left and right are lengths in edges measured from the current node. Zero represents a missing branch.

**Examples**

\`\`\`text
left = 2
right = 3
Output = [5, 3]
\`\`\`

\`\`\`text
left = 0
right = 4
Output = [4, 4]
\`\`\``,t=[{title:"Join two branches",intuition:"Two branches into different children meet at this node. They form a complete path, but only one branch can grow farther upward without revisiting the node.",approach:"Add the two downward lengths for the path through the node and retain one branch for climbing upward.",hints:["Can a single branch sent upward use two children?"],code:`function solve(left, right) {
    return [left + right, Math.max(left, right)];
}`,pythonCode:`def solve(left, right):
    return [left + right, max(left, right)]`,englishPseudocode:{javascript:`FUNCTION join two branches
    Join both branch lengths to obtain a path through the node
    Choose the longer single branch to extend toward the parent
    Return the joined length followed by the extendable length`,python:`FUNCTION join two branches
    Join both branch lengths to obtain a path through the node
    Choose the longer single branch to extend toward the parent
    Return the joined length followed by the extendable length`},walkthrough:`The two branches start at the same node and measure 2 and 3 edges.
The complete path crosses 2 + 3 = 5 edges.
Only the longer branch of 3 may continue upward.
Return [5,3].`,pythonWalkthrough:`The two branches start at the same node and measure 2 and 3 edges.
The complete path crosses 2 + 3 = 5 edges.
Only the longer branch of 3 may continue upward.
Return [5,3].`,explanation:"Joining two branches already uses both directions through the node. It forms a finished path.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 3
Output = [5, 3]`}],n=[{args:[2,3],want:[5,3]},{args:[0,4],want:[4,4]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
