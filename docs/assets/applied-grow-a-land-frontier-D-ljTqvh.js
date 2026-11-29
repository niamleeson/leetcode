const n=`Given a rectangular grid with 1 for land and 0 for sea, and a valid starting land cell, return its directly connected land neighbors in up, right, down, left order. Crossing a diagonal is forbidden.

**Examples**

\`\`\`text
grid = [[1, 1, 0], [0, 1, 1]]
row = 0
col = 1
Output = [[1, 1], [0, 0]]
\`\`\`

\`\`\`text
grid = [[1]]
row = 0
col = 0
Output = []
\`\`\``,e=[{title:"Grow an island by one shared edge",intuition:"An island can reach nearby land only along valid board edges.",approach:"Start with no connected neighbors. For each of the four edge directions: Find the neighboring cell. If it is on the board and contains land, record it. Return the connected neighbors.",hints:["Apply two tests to each neighbor: is it inside, and is it land?"],code:`function solve(grid, row, col) {
    const land = [];
    for (const [dr, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
        const r = row + dr;
        const c = col + dc;
        if (0 <= r && r < grid.length && 0 <= c && c < grid[0].length && grid[r][c] === 1) {
            land.push([r, c]);
        }
    }
    return land;
}`,pythonCode:`def solve(grid, row, col):
    land = []
    for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
        r, c = row + dr, col + dc
        if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == 1:
            land.append([r, c])
    return land`,englishPseudocode:{javascript:`FUNCTION Grow an island by one shared edge with grid, row, col
    Start with no connected neighbors.
    For each of the four edge directions:
        Find the neighboring cell.
        If it is on the board and contains land, record it.
    Return the connected neighbors.`,python:`FUNCTION Grow an island by one shared edge with grid, row, col
    Start with no connected neighbors.
    For each of the four edge directions:
        Find the neighboring cell.
        If it is on the board and contains land, record it.
    Return the connected neighbors.`},walkthrough:`1. From [0, 1], up is outside.
2. Right reaches [0, 2], which is sea.
3. Down reaches [1, 1], which is land. Keep it.
4. Left reaches [0, 0], also land. Return [[1, 1], [0, 0]].`,pythonWalkthrough:`1. From [0, 1], up is outside.
2. Right reaches [0, 2], which is sea.
3. Down reaches [1, 1], which is land. Keep it.
4. Left reaches [0, 0], also land. Return [[1, 1], [0, 0]].`,explanation:"This local expansion is the neighbor operation that a flood fill repeats. Each cell has at most four edge neighbors.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[1, 1, 0], [0, 1, 1]]
row = 0
col = 1
Output = [[1, 1], [0, 0]]`}],o=[{args:[[[1,1,0],[0,1,1]],0,1],want:[[1,1],[0,0]]},{args:[[[1]],0,0],want:[]},{args:[[[0,1],[1,1]],1,1],want:[[0,1],[1,0]]}],r={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,r as default,n as descriptionMarkdown,e as solutions};
