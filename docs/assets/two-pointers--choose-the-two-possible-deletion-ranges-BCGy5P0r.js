const e=`The first mismatch in a mirror check occurs at the distinct valid indices left and right. One letter may be deleted. Return the two inclusive ranges still needing a strict palindrome check, in skip-left then skip-right order.

**Examples**

\`\`\`text
left = 1
right = 3
Output = [[2, 3], [1, 2]]
\`\`\`

\`\`\`text
left = 0
right = 1
Output = [[1, 1], [0, 0]]
\`\`\``,t=[{title:"Choose the two possible deletion ranges",intuition:"Already matched outer pairs stay usable. A mismatch can disappear with one deletion only by removing one of those two letters.",approach:"Construct one interval for each possible deletion at the mismatch.",hints:["Do not move both endpoints after spending a single deletion."],code:`function solve(left, right) {
    return [[left + 1, right], [left, right - 1]];
}`,pythonCode:`def solve(left, right):
    return [[left+1,right],[left,right-1]]`,englishPseudocode:{javascript:`FUNCTION spend the one deletion
    For a deletion on the left, exclude only that endpoint
    For a deletion on the right, exclude only that endpoint
    Return both remaining intervals`,python:`FUNCTION spend the one deletion
    For a deletion on the left, exclude only that endpoint
    For a deletion on the right, exclude only that endpoint
    Return both remaining intervals`},walkthrough:`1. In abbca, the outer a letters already match. Slots 1 and 3 contain b and c.
2. Skipping the left gives [2,3], or bc, which fails. Skipping the right gives [1,2], or bb, which passes.
3. Return [[2,3],[1,2]]. Both possibilities must be considered.`,pythonWalkthrough:`1. In abbca, the outer a letters already match. Slots 1 and 3 contain b and c.
2. Skipping the left gives [2,3], or bc, which fails. Skipping the right gives [1,2], or bb, which passes.
3. Return [[2,3],[1,2]]. Both possibilities must be considered.`,explanation:"Both ranges will be tested with no more deletions available. Either successful strict check is sufficient.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 1
right = 3
Output = [[2, 3], [1, 2]]`}],n=[{args:[1,3],want:[[2,3],[1,2]]},{args:[0,1],want:[[1,1],[0,0]]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
