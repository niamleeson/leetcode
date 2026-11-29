const e=`Rows are sorted left to right and columns are sorted top to bottom, each in nondecreasing order. The rectangular grid has at least one cell. Return whether the target occurs by following the top-right corner of the remaining search rectangle.

**Examples**

\`\`\`text
grid = [[1, 4, 7], [2, 5, 8]]
target = 5
Output = true
\`\`\`

\`\`\`text
grid = [[1, 4, 7], [2, 5, 8]]
target = 6
Output = false
\`\`\``,t=[{title:"Follow the corner through an ordered grid",intuition:"Each comparison removes one complete row or column, leaving another ordered rectangle and a new corner.",hints:["What tells you the rectangle has become empty?"],approach:"Start at the top right and repeat the single-corner decision until finding the target or leaving the grid.",explanation:"The cursor can move left only once per column and down only once per row.",code:`function solve(grid, target) {
    let r = 0;
    let c = grid[0].length - 1;
    while (r < grid.length && c >= 0) {
        const value = grid[r][c];
        if (value === target) return true;
        if (value > target) c--;
        else r++;
    }
    return false;
}`,pythonCode:`def solve(grid, target):
    r, c = 0, len(grid[0]) - 1
    while r < len(grid) and c >= 0:
        value = grid[r][c]
        if value == target:
            return True
        if value > target:
            c -= 1
        else:
            r += 1
    return False`,englishPseudocode:{javascript:`FUNCTION follow the corner through an ordered grid
    Start in the top-right cell.
    While the corner remains inside the grid:
        If this value matches, report success.
        If it is too large, move left to exclude the column.
        Otherwise move down to exclude the row.
    Report that the target is missing.`,python:`FUNCTION follow the corner through an ordered grid
    Start in the top-right cell.
    While the corner remains inside the grid:
        If this value matches, report success.
        If it is too large, move left to exclude the column.
        Otherwise move down to exclude the row.
    Report that the target is missing.`},walkthrough:`Start at 7 in row 0, column 2. It is too large, so move left.
The next corner is 4. It is too small, so move down.
The new corner is 5. Return true.`,pythonWalkthrough:`Start at 7 in row 0, column 2. It is too large, so move left.
The next corner is 4. It is too small, so move down.
The new corner is 5. Return true.`,timeComplexity:"O(R + C)",spaceComplexity:"O(1)",variables:{R:"Number of rows.",C:"Number of columns."},example:`grid = [[1, 4, 7], [2, 5, 8]]
target = 5
Output = true`}],r=[{args:[[[1,4,7],[2,5,8]],5],want:!0},{args:[[[1,4,7],[2,5,8]],6],want:!1},{args:[[[3]],3],want:!0}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
