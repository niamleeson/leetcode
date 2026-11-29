const e="Given four cells in a 2-by-2 binary grid, return their shared value if uniform or -1 when a subdivision is needed.\n\n**Examples**\n\n```text\ngrid = [[1, 1], [1, 0]]\nOutput = -1\n```\n\n```text\ngrid = [[0, 0], [0, 0]]\nOutput = 0\n```",n=[{title:"Decide whether a square is a quad-tree leaf",intuition:"A single quad-tree leaf can represent a square precisely when every cell agrees.",approach:"Compare all four values with one representative value.",hints:["A disagreement is enough to require four children."],code:`function solve(grid) {
    let value = grid[0][0];
    for (const row of grid) {
        for (const cell of row) {
            if (cell !== value) {
                return -1;
            }
        }
    }
    return value;
}`,pythonCode:`def solve(grid):
    value = grid[0][0]
    for row in grid:
        for cell in row:
            if cell != value:
                return -1
    return value`,englishPseudocode:{javascript:`FUNCTION classify a two-by-two region
    Remember the first cell’s value
    Check every cell against it
    If any cell differs, request a subdivision
    Otherwise return the common value`,python:`FUNCTION classify a two-by-two region
    Remember the first cell’s value
    Check every cell against it
    If any cell differs, request a subdivision
    Otherwise return the common value`},walkthrough:`1. In [[1,1],[1,0]], the first three cells equal 1.
2. The last cell is 0, so one leaf cannot describe the square.
3. Return -1.`,pythonWalkthrough:`1. In [[1,1],[1,0]], the first three cells equal 1.
2. The last cell is 0, so one leaf cannot describe the square.
3. Return -1.`,explanation:"For larger squares, repeat the classification independently on the four equally sized quadrants.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[1, 1], [1, 0]]
Output = -1`}],r=[{args:[[[1,1],[1,0]]],want:-1},{args:[[[0,0],[0,0]]],want:0}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
