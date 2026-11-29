const t=`A board stores its cells one row after another. Each row contains width cells. A valid zero-based flat position is given. Return only its zero-based row number. The width is positive.

**Examples**

\`\`\`text
slot = 7
width = 3
Output = 2
\`\`\`

\`\`\`text
slot = 2
width = 3
Output = 0
\`\`\``,o=[{title:"Find the row of a flat position",intuition:"Each complete row before the cell accounts for one whole group of width slots.",approach:"Count how many full rows fit before the slot. Return that count as the row number.",hints:["Count full groups. Ignore the incomplete group holding the cell."],code:`function solve(slot, width) {
    return Math.floor(slot / width);
}`,pythonCode:`def solve(slot, width):
    return slot // width`,englishPseudocode:{javascript:`FUNCTION Find the row of a flat position with slot, width
    Count how many full rows fit before the slot.
    Return that count as the row number.`,python:`FUNCTION Find the row of a flat position with slot, width
    Count how many full rows fit before the slot.
    Return that count as the row number.`},walkthrough:`1. With width 3, row 0 covers slots 0, 1, 2 and row 1 covers 3, 4, 5.
2. Slot 7 is after those two complete rows. Return 2.`,pythonWalkthrough:`1. With width 3, row 0 covers slots 0, 1, 2 and row 1 covers 3, 4, 5.
2. Slot 7 is after those two complete rows. Return 2.`,explanation:"The leftover positions within the current row can later identify the column.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slot = 7
width = 3
Output = 2`}],e=[{args:[7,3],want:2},{args:[2,3],want:0},{args:[3,3],want:1}],n={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,n as default,t as descriptionMarkdown,o as solutions};
