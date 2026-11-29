const e=`Start with only the top cell already occupied. Fill the current column and report which cells you occupied in the next column.

Exactly one current cell is full from the preceding column. occupiedRow is 0 or 1, and there is a following column.

**Examples**

\`\`\`text
occupiedRow = 0
Output = [false, true]
\`\`\`

\`\`\`text
occupiedRow = 1
Output = [true, false]
\`\`\``,n=[{title:"Finish a partly covered column",intuition:"Exactly one cell in the current column is free. A vertical domino cannot fit beside the arrival, so a horizontal domino must extend out of that free row.",approach:"Find the other row and fill its free cell by extending horizontally. Only that row carries a mark into the next column.",hints:["Can a vertical domino cover just the lower free cell?"],code:`function solve(occupiedRow) {
    const next = [false, false];
    const freeRow = 1 - occupiedRow;
    next[freeRow] = true;
    return next;
}`,pythonCode:`def solve(occupiedRow):
    nextColumn = [False, False]
    freeRow = 1 - occupiedRow
    nextColumn[freeRow] = True
    return nextColumn`,englishPseudocode:{javascript:`FUNCTION finish a partly covered column
    Find the unoccupied row of the current column
    Extend a domino horizontally from that row
    Return which cell it now occupies in the next column`,python:`FUNCTION finish a partly covered column
    Find the unoccupied row of the current column
    Extend a domino horizontally from that row
    Return which cell it now occupies in the next column`},walkthrough:`Incoming row 0 is already full.
Row 1 still needs covering.
Put a horizontal domino from row 1 into the next column, leaving its upper cell free.
Return [false,true].`,pythonWalkthrough:`Incoming row 0 is already full.
Row 1 still needs covering.
Put a horizontal domino from row 1 into the next column, leaving its upper cell free.
Return [false,true].`,explanation:"A vertical domino would overlap the incoming domino. The horizontal placement is forced and leaves the opposite cell of the next column available.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`occupiedRow = 0
Output = [false, true]`}],o=[{args:[0],want:[!1,!0]},{args:[1],want:[!0,!1]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
