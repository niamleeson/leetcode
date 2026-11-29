const e=`After one insertion the two size-balanced median heaps may be off by one transfer. Return "lower to upper", "upper to lower", or "keep" so lower ends equal in size to upper or one larger.

**Examples**

\`\`\`text
lowerSize = 3
upperSize = 1
Output = "lower to upper"
\`\`\`

\`\`\`text
lowerSize = 1
upperSize = 2
Output = "upper to lower"
\`\`\`

\`\`\`text
lowerSize = 2
upperSize = 1
Output = "keep"
\`\`\``,r=[{title:"Decide which median boundary to move",intuition:"Transferring the value nearest the boundary preserves the ordering between the two halves.",approach:"Compare the sizes and identify the direction of the single required transfer.",hints:["A transfer changes the size difference by two."],code:`function solve(lowerSize, upperSize) {
    if (lowerSize > upperSize + 1) {
        return "lower to upper";
    }
    if (upperSize > lowerSize) {
        return "upper to lower";
    }
    return "keep";
}`,pythonCode:`def solve(lowerSize, upperSize):
    if lowerSize > upperSize+1:
        return "lower to upper"
    if upperSize > lowerSize:
        return "upper to lower"
    return "keep"`,englishPseudocode:{javascript:`FUNCTION restore median heap sizes
    If the lower half has at least two extra items, send its largest to the upper half
    If the upper half is larger, send its smallest to the lower half
    Otherwise keep the current boundary`,python:`FUNCTION restore median heap sizes
    If the lower half has at least two extra items, send its largest to the upper half
    If the upper half is larger, send its smallest to the lower half
    Otherwise keep the current boundary`},walkthrough:`1. After an insert, sizes are 3 and 1.
2. Move the largest lower value across. Sizes become 2 and 2.
3. Return lower to upper.`,pythonWalkthrough:`1. After an insert, sizes are 3 and 1.
2. Move the largest lower value across. Sizes become 2 and 2.
3. Return lower to upper.`,explanation:"Read the median only after restoring both the ordering and size invariants.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lowerSize = 3
upperSize = 1
Output = "lower to upper"`}],t=[{args:[3,1],want:"lower to upper"},{args:[1,2],want:"upper to lower"},{args:[2,1],want:"keep"}],n={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,n as default,e as descriptionMarkdown,r as solutions};
