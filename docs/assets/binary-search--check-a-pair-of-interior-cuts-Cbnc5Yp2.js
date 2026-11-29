const t=`Each sorted list is split with at least one item on both sides. Given the values just left and right of each cut, say whether the first cut should move left, right, or stay.

**Examples**

\`\`\`text
aLeft = 5
aRight = 9
bLeft = 2
bRight = 4
Output = "left"
\`\`\`

\`\`\`text
aLeft = 1
aRight = 2
bLeft = 3
bRight = 6
Output = "right"
\`\`\`

\`\`\`text
aLeft = 1
aRight = 4
bLeft = 2
bRight = 5
Output = "stay"
\`\`\``,e=[{title:"Check a pair of interior cuts",intuition:"Each list is already sorted internally. Only the two cross-list comparisons can invalidate the cut.",approach:"Compare each left edge against the right edge of the other list.",hints:["Which left edge is too large to precede the opposite right edge?"],code:`function solve(aLeft, aRight, bLeft, bRight) {
    if (aLeft > bRight) {
        return "left";
    }
    if (bLeft > aRight) {
        return "right";
    }
    return "stay";
}`,pythonCode:`def solve(aLeft, aRight, bLeft, bRight):
    if aLeft > bRight:
        return "left"
    if bLeft > aRight:
        return "right"
    return "stay"`,englishPseudocode:{javascript:`FUNCTION check the split across lists
    If the first left edge exceeds the second right edge, move the first cut left
    If the second left edge exceeds the first right edge, move the first cut right
    Otherwise keep both cuts`,python:`FUNCTION check the split across lists
    If the first left edge exceeds the second right edge, move the first cut left
    If the second left edge exceeds the first right edge, move the first cut right
    Otherwise keep both cuts`},walkthrough:`1. At the first cut, the edges are 5 and 9; at the second they are 2 and 4.
2. The proposed left half contains 5 while the right half contains 4.
3. Move the first cut left. Return left.`,pythonWalkthrough:`1. At the first cut, the edges are 5 and 9; at the second they are 2 and 4.
2. The proposed left half contains 5 while the right half contains 4.
3. Move the first cut left. Return left.`,explanation:"A valid cut puts every left value before every right value, so the largest left and smallest right values determine the median.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`aLeft = 5
aRight = 9
bLeft = 2
bRight = 4
Output = "left"`}],n=[{args:[5,9,2,4],want:"left"},{args:[1,2,3,6],want:"right"},{args:[1,4,2,5],want:"stay"}],h={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,h as default,t as descriptionMarkdown,e as solutions};
