const e=`Given a nonempty rectangular integer grid and queries [top, left, bottom, right] with inclusive valid corners, return the sum inside each rectangle. Build the padded prefix table once and reuse it for every query.

**Examples**

\`\`\`text
grid = [[1, 2], [3, 4]]
queries = [[0, 0, 1, 1], [0, 1, 1, 1]]
Output = [10, 6]
\`\`\`

\`\`\`text
grid = [[-2]]
queries = [[0, 0, 0, 0]]
Output = [-2]
\`\`\``,t=[{title:"Build one prefix table and answer rectangle sums",intuition:"The same inclusion-exclusion rule builds the table and extracts a subrectangle.",approach:"Leave an empty border above and left of the table. For each grid cell from top left to bottom right: Combine the total above, the total to the left, and this cell. Remove the region counted twice. For each rectangle: Start with the total through its bottom-right corner. Remove the two outside strips and restore their common corner. Return the query totals in order.",hints:["The same inclusion-exclusion rule builds the table and extracts a subrectangle."],code:`function solve(grid, queries) {
    const rows = grid.length, cols = grid[0].length;
    const prefix = Array.from({length: rows + 1}, () => Array(cols + 1).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            prefix[r+1][c+1] = grid[r][c] + prefix[r][c+1] + prefix[r+1][c] - prefix[r][c];
        }
    }
    return queries.map(([t, l, b, r]) =>
        prefix[b+1][r+1] - prefix[t][r+1] - prefix[b+1][l] + prefix[t][l]
    );
}`,pythonCode:`def solve(grid, queries):
    rows, cols = len(grid), len(grid[0])
    prefix = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            prefix[r+1][c+1] = grid[r][c] + prefix[r][c+1] + prefix[r+1][c] - prefix[r][c]
    return [prefix[b+1][r+1] - prefix[t][r+1] - prefix[b+1][l] + prefix[t][l]
            for t, l, b, r in queries]`,englishPseudocode:{javascript:`FUNCTION Build one prefix table and answer rectangle sums
    Leave an empty border above and left of the table.
    For each grid cell from top left to bottom right:
        Combine the total above, the total to the left, and this cell. Remove the region counted twice.
    For each rectangle:
        Start with the total through its bottom-right corner. Remove the two outside strips and restore their common corner.
    Return the query totals in order.`,python:`FUNCTION Build one prefix table and answer rectangle sums
    Leave an empty border above and left of the table.
    For each grid cell from top left to bottom right:
        Combine the total above, the total to the left, and this cell. Remove the region counted twice.
    For each rectangle:
        Start with the total through its bottom-right corner. Remove the two outside strips and restore their common corner.
    Return the query totals in order.`},walkthrough:`1. Grid rows [1,2] and [3,4] give padded rows [0,0,0], [0,1,3], [0,4,10].
2. The full rectangle is 10 minus two empty strips.
3. The right column strips off the left-column sum 4 from 10. Return [10,6].`,pythonWalkthrough:`1. Grid rows [1,2] and [3,4] give padded rows [0,0,0], [0,1,3], [0,4,10].
2. The full rectangle is 10 minus two empty strips.
3. The right column strips off the left-column sum 4 from 10. Return [10,6].`,explanation:"Each prefix contains exactly the cells above and left of its boundary. Padding represents empty strips at the edge, so the four-corner subtraction works even for the first row and column.",timeComplexity:"O(R × C + Q)",spaceComplexity:"O(R × C + Q)",variables:{R:"number of rows",C:"number of columns",Q:"number of queries"},example:`grid = [[1, 2], [3, 4]]
queries = [[0, 0, 1, 1], [0, 1, 1, 1]]
Output = [10, 6]`}],r=[{args:[[[1,2],[3,4]],[[0,0,1,1],[0,1,1,1]]],want:[10,6]},{args:[[[-2]],[[0,0,0,0]]],want:[-2]},{args:[[[0]],[]],want:[]},{args:[[[-3]],[[0,0,0,0]]],want:[-3]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
