const e=`A nonempty rectangular grid has zero-based row and column labels. Given valid labels, return the value in that cell.

**Examples**

\`\`\`text
grid = [[7, 8], [2, 3]]
row = 1
col = 0
Output = 2
\`\`\`

\`\`\`text
grid = [[4]]
row = 0
col = 0
Output = 4
\`\`\``,n=[{title:"Read one matrix cell",intuition:"Select the row first. A column then names one value in that row.",approach:"Choose the named row. Return the entry in its named column.",hints:["Which label selects a whole row?"],code:`function solve(grid, row, col) {
    const cells = grid[row];
    return cells[col];
}`,pythonCode:`def solve(grid, row, col):
    cells = grid[row]
    return cells[col]`,englishPseudocode:{javascript:`FUNCTION Read one matrix cell with grid, row, col
    Choose the named row.
    Return the entry in its named column.`,python:`FUNCTION Read one matrix cell with grid, row, col
    Choose the named row.
    Return the entry in its named column.`},walkthrough:`1. Row 1 is the second row, [2, 3].
2. Column 0 selects its first entry. Return 2.`,pythonWalkthrough:`1. Row 1 is the second row, [2, 3].
2. Column 0 selects its first entry. Return 2.`,explanation:"Two fixed array lookups reach the cell regardless of grid dimensions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[7, 8], [2, 3]]
row = 1
col = 0
Output = 2`}],t=[{args:[[[7,8],[2,3]],1,0],want:2},{args:[[[4]],0,0],want:4}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
