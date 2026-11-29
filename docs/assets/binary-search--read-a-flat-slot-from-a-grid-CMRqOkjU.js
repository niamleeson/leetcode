const o=`Given a nonempty rectangular matrix and a valid row-major slot, return its value without flattening the matrix.

**Examples**

\`\`\`text
grid = [[2, 4, 7], [8, 9, 11]]
slot = 4
Output = 9
\`\`\`

\`\`\`text
grid = [[5]]
slot = 0
Output = 5
\`\`\``,t=[{title:"Read a flat slot from a grid",intuition:"Equal row widths make row-major slots a continuous search space.",approach:"Divide by the width for the row, then take the remainder for the column.",hints:["How many flat positions does a whole row consume?"],code:`function solve(grid, slot) {
    let cols = grid[0].length;
    let row = Math.floor((slot) / (cols));
    let col = slot % cols;
    return grid[row][col];
}`,pythonCode:`def solve(grid, slot):
    cols = len(grid[0])
    row = slot // cols
    col = slot % cols
    return grid[row][col]`,englishPseudocode:{javascript:`FUNCTION read one row-major slot
    Count how many complete rows come before it
    Use the remaining slots as its column
    Read that row and column`,python:`FUNCTION read one row-major slot
    Count how many complete rows come before it
    Use the remaining slots as its column
    Read that row and column`},walkthrough:`1. For [[2,4,7],[8,9,11]] each row has three slots.
2. Flat slot 4 comes after one complete row and one more slot.
3. Return row 1, column 1, which holds 9.`,pythonWalkthrough:`1. For [[2,4,7],[8,9,11]] each row has three slots.
2. Flat slot 4 comes after one complete row and one more slot.
3. Return row 1, column 1, which holds 9.`,explanation:"When row boundaries preserve sorted order, the ordinary midpoint search can read values through this mapping.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`grid = [[2, 4, 7], [8, 9, 11]]
slot = 4
Output = 9`}],e=[{args:[[[2,4,7],[8,9,11]],4],want:9},{args:[[[5]],0],want:5}],n={descriptionMarkdown:o,solutions:t,cases:e};export{e as cases,n as default,o as descriptionMarkdown,t as solutions};
