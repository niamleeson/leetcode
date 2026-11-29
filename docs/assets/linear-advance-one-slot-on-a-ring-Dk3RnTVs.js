const t=`A queue uses slots zero through capacity minus one. The capacity is positive and slot is valid. Return the next physical slot, wrapping the last slot to zero.

**Examples**

\`\`\`text
slot = 2
capacity = 3
Output = 0
\`\`\`

\`\`\`text
slot = 0
capacity = 3
Output = 1
\`\`\``,n=[{title:"Advance one slot on a ring",intuition:"A ring has a successor even at its last physical slot.",approach:"Take one step. If it passes the final slot, use slot zero.",hints:["What is the successor of the only slot in a one-slot ring?"],code:`function solve(slot, capacity) {
    if (slot + 1 === capacity) return 0;
    return slot + 1;
}`,pythonCode:`def solve(slot, capacity):
    if slot + 1 == capacity:
        return 0
    return slot + 1`,englishPseudocode:{javascript:`FUNCTION advance one slot on a ring
    Move to the next numbered slot
    If that step passes the final slot, return to slot zero
    Return the new slot`,python:`FUNCTION advance one slot on a ring
    Move to the next numbered slot
    If that step passes the final slot, return to slot zero
    Return the new slot`},walkthrough:`1. A ring of capacity 3 has slots 0, 1, 2.
2. From slot 2, the next step goes past the final slot, so return 0.`,pythonWalkthrough:`1. A ring of capacity 3 has slots 0, 1, 2.
2. From slot 2, the next step goes past the final slot, so return 0.`,explanation:"The physical location wraps while the queue can continue processing later arrivals.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slot = 2
capacity = 3
Output = 0`}],e=[{args:[2,3],want:0},{args:[0,3],want:1},{args:[0,1],want:0}],s={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,s as default,t as descriptionMarkdown,n as solutions};
