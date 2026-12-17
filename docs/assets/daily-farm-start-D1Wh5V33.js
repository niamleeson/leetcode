const e=`Write solve(land, row, col). land is a nonempty rectangular grid containing 0 for forest and 1 for farmland. Each group of edge-connected farmland is a filled rectangle. Return whether the valid zero-based coordinates [row, col] are the top-left corner of a group.

**Examples**

\`\`\`text
land = [[1, 0, 0], [0, 1, 1]]
row = 1
col = 1
Output = true
\`\`\`

The diagonal 1 belongs to another group. The cell immediately above and the cell immediately left of [1, 1] are both 0.

\`\`\`text
land = [[1, 1], [1, 1]]
row = 1
col = 0
Output = false
\`\`\`

This cell has farmland above it, so the rectangle started earlier.`,n={question:"Which neighbors exclude every other farmland cell in a filled rectangle? How should a grid boundary behave?",answer:"Require a planted cell with no planted cell above and no planted cell to its left. A missing neighbor counts as empty."},a=[{title:"Recognize a farmland group’s first cell",intuition:"Scan a rectangle in row order. On its top row, all cells except the first have a 1 on their left. Every lower row of the rectangle has a 1 directly above it.",approach:"Check the cell itself, then read the upper and left neighbors only when their indices are inside the grid.",hints:["Should a diagonal 1 join two farmland groups?","Test the rule at [0, 0] and on the bottom row of a two-row rectangle."],explanation:"Only the top-left corner passes all three tests. Bounds checks prevent reading outside the grid and ensure edge groups follow the same rule as interior groups.",code:`function solve(land, row, col) {
    if (land[row][col] === 0) return false;
    if (row > 0 && land[row - 1][col] === 1) return false;
    if (col > 0 && land[row][col - 1] === 1) return false;
    return true;
}`,pythonCode:`def solve(land, row, col):
    if land[row][col] == 0:
        return False
    if row > 0 and land[row - 1][col] == 1:
        return False
    if col > 0 and land[row][col - 1] == 1:
        return False
    return True`,englishPseudocode:{javascript:`FUNCTION test a farmland corner
    Reject a forest cell
    Reject farmland with a farmland neighbor above it
    Reject farmland with a farmland neighbor to its left
    RETURN true`,python:`FUNCTION test a farmland corner
    Reject a forest cell
    Reject farmland with a farmland neighbor above it
    Reject farmland with a farmland neighbor to its left
    RETURN true`},walkthrough:"At [1, 1] the cell is 1. The neighbor [0, 1] is 0 and [1, 0] is 0. The diagonal [0, 0] never enters the checks. Return true.",pythonWalkthrough:"The forest check fails because land[1][1] is 1. Both neighbors being tested exist and equal 0. Return True.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`land = [[1, 0, 0], [0, 1, 1]]
row = 1
col = 1
Output = true`}],t=[{args:[[[1,0,0],[0,1,1]],1,1],want:!0},{args:[[[1,1],[1,1]],1,0],want:!1},{args:[[[0]],0,0],want:!1},{args:[[[1]],0,0],want:!0},{args:[[[1,1]],0,1],want:!1}],r={descriptionMarkdown:e,designCheck:n,solutions:a,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as designCheck,a as solutions};
