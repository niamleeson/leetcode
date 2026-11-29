const t=`Build a tree with a root and just one child, and two long branches below that child. Compare the longest path starting at the root with the longest path between any two nodes.

left and right are nonnegative arm lengths below the root’s sole child. Return [longest root-starting path, tree diameter], in edges.

**Examples**

\`\`\`text
left = 2
right = 3
Output = [4, 5]
\`\`\`

\`\`\`text
left = 0
right = 3
Output = [4, 4]
\`\`\``,e=[{title:"Keep a path wholly inside a child",intuition:"For this shape, the root can reach only one arm of its child. A path entirely below the root can use both arms of that child.",approach:"Compare the longest extendable root branch with a complete path inside its child.",hints:["Try endpoints in opposite arms below the root’s only child."],code:`function solve(left, right) {
    const fromRoot = 1 + Math.max(left, right);
    const insideChild = left + right;
    return [fromRoot, Math.max(fromRoot, insideChild)];
}`,pythonCode:`def solve(left, right):
    fromRoot = 1 + max(left, right)
    insideChild = left + right
    return [fromRoot, max(fromRoot, insideChild)]`,englishPseudocode:{javascript:`FUNCTION keep a path wholly inside a child
    Enter the root’s only child and extend along its longer arm
    Also measure the path joining the child’s two arms
    Return the root-starting length and the largest length anywhere in this tree`,python:`FUNCTION keep a path wholly inside a child
    Enter the root’s only child and extend along its longer arm
    Also measure the path joining the child’s two arms
    Return the root-starting length and the largest length anywhere in this tree`},walkthrough:`The root is one edge above a fork with arms of 2 and 3 edges.
From the root the best length is 1 + 3 = 4.
From one arm to the other the length is 2 + 3 = 5.
Return [4,5].`,pythonWalkthrough:`The root is one edge above a fork with arms of 2 and 3 edges.
From the root the best length is 1 + 3 = 4.
From one arm to the other the length is 2 + 3 = 5.
Return [4,5].`,explanation:"A whole-tree path can have both endpoints in a single child subtree.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 3
Output = [4, 5]`}],n=[{args:[2,3],want:[4,5]},{args:[0,3],want:[4,4]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
