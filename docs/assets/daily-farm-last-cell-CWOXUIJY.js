const t=`Write solve(land, top, left). The grid contains disjoint filled rectangles of farmland (1) separated on their edges by forest (0) or the grid boundary. [top, left] is the top-left cell of one rectangle. Return [bottom, right], the zero-based coordinates of its last farmland row and column.

**Examples**

\`\`\`text
land = [[0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]]
top = 0
left = 1
Output = [1, 2]
\`\`\`

Rows 0 and 1 contain this group, and it occupies columns 1 and 2. The 1 in row 2 is in a different group.

\`\`\`text
land = [[1, 0], [0, 1]]
top = 1
left = 1
Output = [1, 1]
\`\`\`

A single cell has identical first and last coordinates.`,e={question:"What do you test before stepping down or right to ensure the saved coordinate is still farmland?",answer:"Inspect the next cell before each move. Move down the left edge and right along the top edge, stopping on the last 1 in each direction."},n=[{title:"Trace the inclusive bottom-right corner",intuition:"The filled-rectangle guarantee makes all its columns equally tall and all its rows equally wide. Measuring one edge in each direction determines the far corner.",approach:"Begin both bounds at the supplied corner. Follow consecutive 1s down the starting column and across the starting row. Return both final indices.",hints:["Does the output use the first forest index or the last farmland index?","How many steps should a single-cell rectangle take?"],explanation:"When either walk ends, the next cell is outside or forest. Any farther farmland after a gap belongs to a separate group. A rectangle of height h and width w needs at most h − 1 downward moves and w − 1 rightward moves.",code:`function solve(land, top, left) {
    let bottom = top;
    let right = left;
    while (bottom + 1 < land.length && land[bottom + 1][left] === 1) {
        bottom++;
    }
    while (right + 1 < land[0].length && land[top][right + 1] === 1) {
        right++;
    }
    return [bottom, right];
}`,pythonCode:`def solve(land, top, left):
    bottom = top
    right = left
    while bottom + 1 < len(land) and land[bottom + 1][left] == 1:
        bottom += 1
    while right + 1 < len(land[0]) and land[top][right + 1] == 1:
        right += 1
    return [bottom, right]`,englishPseudocode:{javascript:`FUNCTION trace a rectangle from its first cell
    Move down while the next cell in its left column is farmland
    Move right while the next cell in its top row is farmland
    RETURN the last row and last column reached`,python:`FUNCTION trace a rectangle from its first cell
    Move down while the next cell in its left column is farmland
    Move right while the next cell in its top row is farmland
    RETURN the last row and last column reached`},walkthrough:"Start at [0, 1]. The next cell down is 1, so bottom becomes 1. Row 2 at column 1 is forest. To the right of the start, column 2 is planted and column 3 is forest. Return [1, 2].",pythonWalkthrough:"Set bottom = 0 and right = 1. Increment bottom once down column 1. Increment right once along row 0. Both loops stop before a forest cell, so the result is [1, 2].",timeComplexity:"O(h + w)",spaceComplexity:"O(1)",variables:{h:"height of the chosen rectangle",w:"width of the chosen rectangle"},example:`land = [[0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]]
top = 0
left = 1
Output = [1, 2]`}],o=[{args:[[[0,1,1,0],[0,1,1,0],[0,0,0,1]],0,1],want:[1,2]},{args:[[[1,0],[0,1]],1,1],want:[1,1]},{args:[[[1,1,1]],0,0],want:[0,2]},{args:[[[1],[1]],0,0],want:[1,0]}],l={descriptionMarkdown:t,designCheck:e,solutions:n,cases:o};export{o as cases,l as default,t as descriptionMarkdown,e as designCheck,n as solutions};
