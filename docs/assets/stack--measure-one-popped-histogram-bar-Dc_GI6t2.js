const e=`A histogram bar of positive height is bounded by the nearest strictly shorter bars at left and right indices. Either boundary may be a virtual edge outside the histogram. Return its largest rectangle area over the bars strictly between those indices.

**Examples**

\`\`\`text
height = 3
left = 0
right = 4
Output = 9
\`\`\`

\`\`\`text
height = 4
left = -1
right = 1
Output = 4
\`\`\``,t=[{title:"Measure one popped histogram bar",intuition:"Strictly shorter boundaries cannot be part of a rectangle of this height. Every intervening position can.",approach:"Count positions strictly between the shorter boundaries. Return the rectangle area.",hints:["Both supplied boundaries are excluded."],code:`function solve(height, left, right) {
    const width = right - left - 1;
    return height * width;
}`,pythonCode:`def solve(height, left, right):
    width = right - left - 1
    return height * width`,englishPseudocode:{javascript:`FUNCTION measure one popped histogram bar
    Count positions strictly between the shorter boundaries
    Use the popped bar’s height across that width
    Return the rectangle area`,python:`FUNCTION measure one popped histogram bar
    Count positions strictly between the shorter boundaries
    Use the popped bar’s height across that width
    Return the rectangle area`},walkthrough:`For height 3, shorter boundaries are indices 0 and 4.
Indices 1, 2, and 3 fit, so the width is 3.
Return area 3 × 3 = 9.`,pythonWalkthrough:`For height 3, shorter boundaries are indices 0 and 4.
Indices 1, 2, and 3 fit, so the width is 3.
Return area 3 × 3 = 9.`,explanation:"A first shorter bar to the right reveals how far a waiting height could extend. Its nearest shorter left boundary supplies the other edge. Here the boundary indices are supplied. In an index-stack implementation, an equal-height bar can temporarily serve as the left boundary of one pop; the earlier equal bar later receives the wider span.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`height = 3
left = 0
right = 4
Output = 9`}],r=[{args:[3,0,4],want:9},{args:[4,-1,1],want:4}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
