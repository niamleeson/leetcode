const t=`Given valid inclusive indices left and right and a positive block width, return whether left is the start of a block and reading a whole block there would stay inside the query. The zero-based blocks start at multiples of width.

**Examples**

\`\`\`text
left = 2
right = 4
width = 2
Output = true
\`\`\`

\`\`\`text
left = 1
right = 5
width = 2
Output = false
\`\`\``,e=[{title:"Decide whether a whole block fits",intuition:"The block must start at the cursor and its last position must be within the right boundary.",hints:["A block of two starting at 2 includes which final position?"],approach:"Test alignment and compare the last position of the candidate block with the query end.",explanation:"Checking only length can include entries from the wrong block. Checking only alignment can pass the requested endpoint.",code:`function solve(left, right, width) {
    const aligned = left % width === 0;
    const last = left + width - 1;
    return aligned && last <= right;
}`,pythonCode:`def solve(left, right, width):
    aligned = left % width == 0
    last = left + width - 1
    return aligned and last <= right`,englishPseudocode:{javascript:`FUNCTION decide whether a whole block fits
    Check whether the cursor begins a block.
    Locate the last entry that a whole block would include.
    Report success only when the start aligns and the last entry fits.`,python:`FUNCTION decide whether a whole block fits
    Check whether the cursor begins a block.
    Locate the last entry that a whole block would include.
    Report success only when the start aligns and the last entry fits.`},walkthrough:`Position 2 starts a width-two block.
Its final position is 3.
Since the query ends at 4, the block fits. Return true.`,pythonWalkthrough:`Position 2 starts a width-two block.
Its final position is 3.
Since the query ends at 4, the block fits. Return true.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 4
width = 2
Output = true`}],n=[{args:[2,4,2],want:!0},{args:[1,5,2],want:!1},{args:[2,2,2],want:!1},{args:[0,0,1],want:!0}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
