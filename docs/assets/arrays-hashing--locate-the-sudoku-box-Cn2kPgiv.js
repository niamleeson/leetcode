const n=`Given a zero-based row and column on a nine-by-nine Sudoku board, return the containing three-by-three box number, numbered zero through eight in reading order.

**Examples**

\`\`\`text
row = 5
col = 7
Output = 5
\`\`\`

\`\`\`text
row = 0
col = 0
Output = 0
\`\`\`

\`\`\`text
row = 8
col = 8
Output = 8
\`\`\``,o=[{title:"Locate the Sudoku box",intuition:"Three consecutive rows share a band and three consecutive columns share a group. Together they identify a box.",approach:"Find the group of three rows containing the cell. Return the box number.",hints:["How many boxes does each completed row band contain?"],code:`function solve(row, col) {
    const band = Math.floor(row / 3);
    const columnGroup = Math.floor(col / 3);
    return band * 3 + columnGroup;
}`,pythonCode:`def solve(row, col):
    band = row // 3
    column_group = col // 3
    return band * 3 + column_group`,englishPseudocode:{javascript:`FUNCTION locate the sudoku box
    Find the group of three rows containing the cell
    Find its group of three columns
    Count all boxes in earlier row groups, then move across to the column group
    Return the box number`,python:`FUNCTION locate the sudoku box
    Find the group of three rows containing the cell
    Find its group of three columns
    Count all boxes in earlier row groups, then move across to the column group
    Return the box number`},walkthrough:`Row 5 belongs to the middle band, numbered 1.
Column 7 belongs to column group 2.
Skip 3 boxes in the top band and move across 2. Return 5.`,pythonWalkthrough:`Row 5 belongs to the middle band, numbered 1.
Column 7 belongs to column group 2.
Skip 3 boxes in the top band and move across 2. Return 5.`,explanation:"Combining the band and column group gives each box a distinct number suitable for indexing a set of seen digits.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 5
col = 7
Output = 5`}],e=[{args:[5,7],want:5},{args:[0,0],want:0},{args:[8,8],want:8}],t={descriptionMarkdown:n,solutions:o,cases:e};export{e as cases,t as default,n as descriptionMarkdown,o as solutions};
