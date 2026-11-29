const t="The slots are numbered 1 through 8. A slot owns a block of width 1, 2, 4, or 8. Its width is the largest of those numbers that divides the slot exactly. Return the width.\n\n**Examples**\n\n```text\nslot = 6\nOutput = 2\n```\n\n```text\nslot = 8\nOutput = 8\n```",s=[{title:"Find a tiny slot’s block width",intuition:"The widest allowed divisor tells how many adjacent entries finish at this slot.",hints:["Which width should you try first to stop at the largest one?"],approach:"Try the four possible widths from largest to smallest and take the first that divides the slot.",explanation:"Width one always divides a positive slot, so a valid width exists.",code:`function solve(slot) {
    for (const width of [8, 4, 2, 1]) {
        if (slot % width === 0) return width;
    }
}`,pythonCode:`def solve(slot):
    for width in [8, 4, 2, 1]:
        if slot % width == 0:
            return width`,englishPseudocode:{javascript:`FUNCTION find a tiny slot’s block width
    Try the four widths, largest first:
        If this width divides the slot exactly, return it.`,python:`FUNCTION find a tiny slot’s block width
    Try the four widths, largest first:
        If this width divides the slot exactly, return it.`},walkthrough:`Slot 6 cannot use width 8.
Width 4 leaves a remainder.
Width 2 divides it evenly. Return 2.`,pythonWalkthrough:`Slot 6 cannot use width 8.
Width 4 leaves a remainder.
Width 2 divides it evenly. Return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slot = 6
Output = 2`}],e=[{args:[6],want:2},{args:[8],want:8},{args:[3],want:1},{args:[4],want:4}],i={descriptionMarkdown:t,solutions:s,cases:e};export{e as cases,i as default,t as descriptionMarkdown,s as solutions};
