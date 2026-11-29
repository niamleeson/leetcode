const e=`Measure length in edges. A leaf returns zero. Its parent has one child and can extend the leaf’s branch by one edge. Repeat for a node whose two children return branch lengths 1 and 2.

childLengths holds the longest downward edge count starting at each child; an empty list represents a leaf.

**Examples**

\`\`\`text
childLengths = [1, 2]
Output = 3
\`\`\`

\`\`\`text
childLengths = []
Output = 0
\`\`\`

\`\`\`text
childLengths = [0]
Output = 1
\`\`\``,n=[{title:"Return one extendable branch",intuition:"A downward path may enter only one child. Reaching that child accounts for one extra edge.",approach:"Add one connecting edge to the longest downward branch returned by a child.",hints:["Entering a child crosses a fresh edge."],code:`function solve(childLengths) {
    let longest = 0;
    for (const length of childLengths) {
        longest = Math.max(longest, 1 + length);
    }
    return longest;
}`,pythonCode:`def solve(childLengths):
    longest = 0
    for length in childLengths:
        longest = max(longest, 1 + length)
    return longest`,englishPseudocode:{javascript:`FUNCTION return one extendable branch
    Start with zero edges for staying at the node
    For each child’s branch length:
        Add the connecting edge and retain the longest branch
    Return the longest branch, including zero for a leaf`,python:`FUNCTION return one extendable branch
    Start with zero edges for staying at the node
    For each child’s branch length:
        Add the connecting edge and retain the longest branch
    Return the longest branch, including zero for a leaf`},walkthrough:`Two children report lengths 1 and 2 measured below themselves.
Entering the first gives 2 edges.
Entering the second gives 3.
Keep 3 and return it.`,pythonWalkthrough:`Two children report lengths 1 and 2 measured below themselves.
Entering the first gives 2 edges.
Entering the second gives 3.
Keep 3 and return it.`,explanation:"A branch that continues upward can extend only one of the child paths.",timeComplexity:"O(C)",spaceComplexity:"O(1)",variables:{C:"number of immediate children"},example:`childLengths = [1, 2]
Output = 3`}],t=[{args:[[1,2]],want:3},{args:[[]],want:0},{args:[[0]],want:1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
