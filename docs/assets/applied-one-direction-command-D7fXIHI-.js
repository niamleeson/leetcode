const n=`A character stands on an unbounded grid. Given its [row, column] and a command U, R, D or L, return its position after moving one square. Rows grow downward and columns grow to the right.

**Examples**

\`\`\`text
row = 2
col = 3
direction = "U"
Output = [1, 3]
\`\`\`

\`\`\`text
row = 0
col = 0
direction = "L"
Output = [0, -1]
\`\`\``,o=[{title:"Follow one direction command",intuition:"Each command changes one coordinate and leaves the other fixed.",approach:"For up or down, change the row by one in that direction. For left or right, change the column by one in that direction. Return the new row and column.",hints:["Moving up makes the row number smaller."],code:`function solve(row, col, direction) {
    if (direction === "U") row--;
    else if (direction === "D") row++;
    else if (direction === "L") col--;
    else col++;
    return [row, col];
}`,pythonCode:`def solve(row, col, direction):
    if direction == "U":
        row -= 1
    elif direction == "D":
        row += 1
    elif direction == "L":
        col -= 1
    else:
        col += 1
    return [row, col]`,englishPseudocode:{javascript:`FUNCTION Follow one direction command with row, col, direction
    For up or down, change the row by one in that direction.
    For left or right, change the column by one in that direction.
    Return the new row and column.`,python:`FUNCTION Follow one direction command with row, col, direction
    For up or down, change the row by one in that direction.
    For left or right, change the column by one in that direction.
    Return the new row and column.`},walkthrough:`1. Start at row 2, column 3.
2. U moves up one row. The column stays 3. Return [1, 3].`,pythonWalkthrough:`1. Start at row 2, column 3.
2. U moves up one row. The column stays 3. Return [1, 3].`,explanation:"Only the selected axis changes during a single step.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 2
col = 3
direction = "U"
Output = [1, 3]`}],e=[{args:[2,3,"U"],want:[1,3]},{args:[0,0,"L"],want:[0,-1]},{args:[0,-1,"R"],want:[0,0]},{args:[1,0,"D"],want:[2,0]}],t={descriptionMarkdown:n,solutions:o,cases:e};export{e as cases,t as default,n as descriptionMarkdown,o as solutions};
