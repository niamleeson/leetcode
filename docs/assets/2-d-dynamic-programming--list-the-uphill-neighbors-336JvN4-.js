const n=`Given a nonempty rectangular matrix and a valid cell r, c, return the coordinates of its strictly higher immediate neighbors, in up, right, down, left order.

**Examples**

\`\`\`text
grid = [[2, 4], [1, 3]]
r = 0
c = 0
Output = [[0, 1]]
\`\`\`

\`\`\`text
grid = [[2]]
r = 0
c = 0
Output = []
\`\`\``,e=[{title:"List the uphill neighbors",intuition:"A strictly increasing path may enter only a higher neighbor along an edge.",approach:"Visit each of the four directions in order. Return the legal destinations.",hints:["Check both coordinates before reading the neighbor."],code:`function solve(grid, r, c) {
    const next = [];
    for (const [dr, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
        const row = r + dr;
        const col = c + dc;
        if (row >= 0 && row < grid.length && col >= 0 && col < grid[0].length && grid[row][col] > grid[r][c]) {
            next.push([row, col]);
        }
    }
    return next;
}`,pythonCode:`def solve(grid, r, c):
    nextCells = []
    for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
        row, col = r + dr, c + dc
        if 0 <= row < len(grid) and 0 <= col < len(grid[0]) and grid[row][col] > grid[r][c]:
            nextCells.append([row, col])
    return nextCells`,englishPseudocode:{javascript:`FUNCTION List the uphill neighbors
    Visit each of the four directions in order.
        If the neighbor is inside the grid and higher, include its coordinates.
    Return the legal destinations.`,python:`FUNCTION List the uphill neighbors
    Visit each of the four directions in order.
        If the neighbor is inside the grid and higher, include its coordinates.
    Return the legal destinations.`},walkthrough:`From (0, 0) at height 2 in [[2, 4], [1, 3]], up is outside.
Right is 4 and qualifies. Down is 1 and fails. Left is outside. Return [[0, 1]].`,pythonWalkthrough:`From (0, 0) at height 2 in [[2, 4], [1, 3]], up is outside.
Right is 4 and qualifies. Down is 1 and fails. Left is outside. Return [[0, 1]].`,explanation:"A strictly higher move cannot return to an earlier height, so these edges form an acyclic graph.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[2, 4], [1, 3]]
r = 0
c = 0
Output = [[0, 1]]`}],i=[{args:[[[2,4],[1,3]],0,0],want:[[0,1]]},{args:[[[2]],0,0],want:[]}],t={descriptionMarkdown:n,solutions:e,cases:i};export{i as cases,t as default,n as descriptionMarkdown,e as solutions};
