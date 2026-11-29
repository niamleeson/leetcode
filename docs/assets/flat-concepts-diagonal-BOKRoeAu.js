const e=`On a checkerboard [0, 0] is light. Squares a and b are pairs of nonnegative row and column integers. Return whether the two squares have the same color. They may be anywhere on the board.

**Examples**

\`\`\`text
a = [2, 1]
b = [4, 3]
Output = true
\`\`\`

\`\`\`text
a = [0, 0]
b = [0, 1]
Output = false
\`\`\``,a=[{title:"Compare the colors of two board squares",intuition:"The parity of the sum of the coordinates identifies the color regardless of the choice of origin.",hints:["How can the single-square color rule compare two squares without tracing a path?"],approach:"Apply the single-square parity calculation twice and compare.",code:`function solve(a, b) {
    return (a[0] + a[1]) % 2 === (b[0] + b[1]) % 2;
}`,pythonCode:`def solve(a, b):
    return (a[0] + a[1]) % 2 == (b[0] + b[1]) % 2`,walkthrough:`Square [2,1] has sum 3, an odd color. Square [4,3] has sum 7, also odd.
They match. Return true.`,pythonWalkthrough:`Square [2,1] has sum 3, an odd color. Square [4,3] has sum 7, also odd.
They match. Return true.`,explanation:"Moving diagonally changes the coordinate sum by an even amount, which explains why such a move preserves color.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION compare the colors of two board squares
    Determine the color parity for each square
    Return whether the two parities match`,python:`FUNCTION compare the colors of two board squares
    Determine the color parity for each square
    Return whether the two parities match`},example:`a = [2, 1]
b = [4, 3]
Output = true`}],t=[{args:[[2,1],[4,3]],want:!0},{args:[[0,0],[0,1]],want:!1},{args:[[1,1],[1,1]],want:!0}],o={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,o as default,e as descriptionMarkdown,a as solutions};
