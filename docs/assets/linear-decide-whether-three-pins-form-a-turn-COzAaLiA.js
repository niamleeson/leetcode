const e=`Three integer points have coordinates between -1000 and 1000. Return true when the points form a nonzero-area triangle. Return false for collinear or repeated points.

**Examples**

\`\`\`text
a = [1, 1]
b = [1, 3]
c = [2, 1]
Output = true
\`\`\`

\`\`\`text
a = [0, 0]
b = [1, 1]
c = [2, 2]
Output = false
\`\`\``,t=[{title:"Decide whether three pins form a turn",intuition:"If two moves from the same pin point along the same line, all three pins fit on that line.",approach:"Find the two direction vectors starting at a. Compare their cross products to decide whether they turn away from each other.",hints:["What happens to both products if one pin is repeated?"],code:`function solve(a, b, c) {
    const dx1 = b[0] - a[0], dy1 = b[1] - a[1];
    const dx2 = c[0] - a[0], dy2 = c[1] - a[1];
    return dx1 * dy2 !== dy1 * dx2;
}`,pythonCode:`def solve(a, b, c):
    dx1, dy1 = b[0] - a[0], b[1] - a[1]
    dx2, dy2 = c[0] - a[0], c[1] - a[1]
    return dx1 * dy2 != dy1 * dx2`,englishPseudocode:{javascript:`FUNCTION decide whether three pins form a turn
    Measure the direction from the first pin to the second
    Measure the direction from the first pin to the third
    Compare the two cross products of their horizontal and vertical changes
    Report a turn exactly when the products differ`,python:`FUNCTION decide whether three pins form a turn
    Measure the direction from the first pin to the second
    Measure the direction from the first pin to the third
    Compare the two cross products of their horizontal and vertical changes
    Report a turn exactly when the products differ`},walkthrough:`1. Pins [1, 1], [1, 3], [2, 1] give directions [0, 2] and [1, 0].
2. The cross products are 0 times 0, or 0, and 2 times 1, or 2.
3. They differ, so return true.`,pythonWalkthrough:`1. Pins [1, 1], [1, 3], [2, 1] give directions [0, 2] and [1, 0].
2. The cross products are 0 times 0, or 0, and 2 times 1, or 2.
3. They differ, so return true.`,explanation:"If a direction is zero, both products are zero. Thus coincident pins cannot form a triangle.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [1, 1]
b = [1, 3]
c = [2, 1]
Output = true`}],n=[{args:[[1,1],[1,3],[2,1]],want:!0},{args:[[0,0],[1,1],[2,2]],want:!1},{args:[[1,1],[1,1],[2,3]],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
