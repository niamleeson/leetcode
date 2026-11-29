const e=`In a two-column board, place one horizontal domino in the top row from the first column. Mark which cell of the next column is occupied.

row is 0 for upper or 1 for lower on a two-row board. Return [upper occupied, lower occupied] for the next column.

**Examples**

\`\`\`text
row = 0
Output = [true, false]
\`\`\`

\`\`\`text
row = 1
Output = [false, true]
\`\`\``,o=[{title:"Let a domino cross the boundary",intuition:"A horizontal domino extends into the next column on the same row. Only that destination cell becomes occupied.",approach:"Create two empty marks for the next column and mark the row occupied by the domino’s far half.",hints:["Does crossing a column boundary change the domino’s row?"],code:`function solve(row) {
    const next = [false, false];
    next[row] = true;
    return next;
}`,pythonCode:`def solve(row):
    nextColumn = [False, False]
    nextColumn[row] = True
    return nextColumn`,englishPseudocode:{javascript:`FUNCTION let a domino cross the boundary
    Start with both cells of the next column free
    Mark the cell on the supplied row occupied
    Return the two marks in upper-then-lower order`,python:`FUNCTION let a domino cross the boundary
    Start with both cells of the next column free
    Mark the cell on the supplied row occupied
    Return the two marks in upper-then-lower order`},walkthrough:`A horizontal domino starts in the upper cell, row 0.
Its other half lands in the upper cell of the next column.
The lower cell is free.
Return [true,false].`,pythonWalkthrough:`A horizontal domino starts in the upper cell, row 0.
Its other half lands in the upper cell of the next column.
The lower cell is free.
Return [true,false].`,explanation:"The marks describe occupancy in the following column. The starting half has already filled its own column and contributes no second mark there.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 0
Output = [true, false]`}],n=[{args:[0],want:[!0,!1]},{args:[1],want:[!1,!0]}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
