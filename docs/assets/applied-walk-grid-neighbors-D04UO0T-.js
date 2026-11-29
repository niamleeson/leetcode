const o=`Given positive row and column counts and one valid cell, return its in-bounds neighbors in up, right, down, left order. Moves use one edge.

**Examples**

\`\`\`text
rows = 2
cols = 3
row = 0
col = 1
Output = [[0, 2], [1, 1], [0, 0]]
\`\`\`

\`\`\`text
rows = 1
cols = 1
row = 0
col = 0
Output = []
\`\`\``,n=[{title:"List the neighbors inside the board",intuition:"A neighbor changes exactly one coordinate by one. The board edges determine which moves exist.",approach:"Start with no neighbors. For up, right, down and left in order: Move a trial position one step in that direction. If both coordinates are on the board, keep the trial position. Return the kept neighbors.",hints:["Check row and column bounds separately."],code:`function solve(rows, cols, row, col) {
    const neighbors = [];
    for (const [dr, dc] of [[-1, 0], [0, 1], [1, 0], [0, -1]]) {
        const r = row + dr;
        const c = col + dc;
        if (0 <= r && r < rows && 0 <= c && c < cols) neighbors.push([r, c]);
    }
    return neighbors;
}`,pythonCode:`def solve(rows, cols, row, col):
    neighbors = []
    for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
        r, c = row + dr, col + dc
        if 0 <= r < rows and 0 <= c < cols:
            neighbors.append([r, c])
    return neighbors`,englishPseudocode:{javascript:`FUNCTION List the neighbors inside the board with rows, cols, row, col
    Start with no neighbors.
    For up, right, down and left in order:
        Move a trial position one step in that direction.
        If both coordinates are on the board, keep the trial position.
    Return the kept neighbors.`,python:`FUNCTION List the neighbors inside the board with rows, cols, row, col
    Start with no neighbors.
    For up, right, down and left in order:
        Move a trial position one step in that direction.
        If both coordinates are on the board, keep the trial position.
    Return the kept neighbors.`},walkthrough:`1. From [0, 1], up gives [-1, 1] outside the board.
2. Right gives [0, 2], which fits.
3. Down gives [1, 1], which fits.
4. Left gives [0, 0], which fits. Return those three cells.`,pythonWalkthrough:`1. From [0, 1], up gives [-1, 1] outside the board.
2. Right gives [0, 2], which fits.
3. Down gives [1, 1], which fits.
4. Left gives [0, 0], which fits. Return those three cells.`,explanation:"There are always four trial moves and at most four answers.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`rows = 2
cols = 3
row = 0
col = 1
Output = [[0, 2], [1, 1], [0, 0]]`}],e=[{args:[2,3,0,1],want:[[0,2],[1,1],[0,0]]},{args:[1,1,0,0],want:[]},{args:[2,2,1,1],want:[[0,1],[1,0]]}],t={descriptionMarkdown:o,solutions:n,cases:e};export{e as cases,t as default,o as descriptionMarkdown,n as solutions};
