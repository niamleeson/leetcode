const e=`A mapping gives a valid zero-based source position slot in a nonempty row of integer values. Return the value that should be copied from that slot.

**Examples**

\`\`\`text
values = [9, 5, 7]
slot = 2
Output = 7
\`\`\`

\`\`\`text
values = [-4]
slot = 0
Output = -4
\`\`\``,t=[{title:"Read the source slot named by a mapping",intuition:"The mapping supplies an address. The value at that address is what must be copied.",approach:"Read the supplied source position in the row. Return the value found there.",hints:["The mapping supplies an address. The value at that address is what must be copied."],code:`function solve(values, slot) {
    return values[slot];
}`,pythonCode:`def solve(values, slot):
    return values[slot]`,englishPseudocode:{javascript:`FUNCTION Read the source slot named by a mapping
    Read the supplied source position in the row.
    Return the value found there.`,python:`FUNCTION Read the source slot named by a mapping
    Read the supplied source position in the row.
    Return the value found there.`},walkthrough:`1. The mapping says slot 2.
2. Slots 0, 1 and 2 contain 9, 5 and 7. Return 7.`,pythonWalkthrough:`1. The mapping says slot 2.
2. Slots 0, 1 and 2 contain 9, 5 and 7. Return 7.`,explanation:"The input guarantees a valid source position. Reading it implements one gather operation.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`values = [9, 5, 7]
slot = 2
Output = 7`}],n=[{args:[[9,5,7],2],want:7},{args:[[-4],0],want:-4},{args:[[1,2],0],want:1},{args:[[1,2],1],want:2}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
