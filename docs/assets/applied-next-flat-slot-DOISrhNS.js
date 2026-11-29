const t=`A rectangular board is stored as one list of cells in row order. Given the current flat index and the total number of cells, return the next flat index, wrapping back to zero after the last. The board is nonempty and the index is valid.

**Examples**

\`\`\`text
i = 3
size = 4
Output = 0
\`\`\`

\`\`\`text
i = 0
size = 4
Output = 1
\`\`\``,e=[{title:"Move one square in reading order",intuition:"Flat positions make crossing a row boundary just another step.",approach:"If this is the last position, return the first position. Otherwise return the position immediately after this one.",hints:["Only the final position needs a different successor."],code:`function solve(i, size) {
    if (i + 1 === size) return 0;
    return i + 1;
}`,pythonCode:`def solve(i, size):
    if i + 1 == size:
        return 0
    return i + 1`,englishPseudocode:{javascript:`FUNCTION Move one square in reading order with i, size
    If this is the last position, return the first position.
    Otherwise return the position immediately after this one.`,python:`FUNCTION Move one square in reading order with i, size
    If this is the last position, return the first position.
    Otherwise return the position immediately after this one.`},walkthrough:`1. The four valid positions are 0 through 3.
2. Position 3 is the last. Its successor is 0.`,pythonWalkthrough:`1. The four valid positions are 0 through 3.
2. Position 3 is the last. Its successor is 0.`,explanation:"Wrapping the flat index gives the destination of a one-cell cyclic shift.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 3
size = 4
Output = 0`}],i=[{args:[3,4],want:0},{args:[0,4],want:1},{args:[0,1],want:0}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
