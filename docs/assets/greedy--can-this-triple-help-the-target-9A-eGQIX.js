const t=`A merge takes the maximum in each of three positions. Return whether using the supplied triple would keep all positions within the target.

**Examples**

\`\`\`text
triple = [2, 4, 1]
target = [2, 5, 3]
Output = true
\`\`\`

\`\`\`text
triple = [3, 1, 1]
target = [2, 5, 3]
Output = false
\`\`\``,e=[{title:"Can this triple help the target?",intuition:"A coordinate that overshoots can never decrease in a future merge.",approach:"Compare each of the three coordinates with its target. Accept the triple when all three fit.",hints:["Coordinatewise maxima never shrink."],code:`function solve(triple, target) {
    for (let i = 0; i < 3; i++) {
        if (triple[i] > target[i]) return false;
    }
    return true;
}`,pythonCode:`def solve(triple, target):
    for i in range(3):
        if triple[i] > target[i]:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION Can this triple help the target?
    Compare each of the three coordinates with its target.
        If any exceeds its target, reject the triple.
    Accept the triple when all three fit.`,python:`FUNCTION Can this triple help the target?
    Compare each of the three coordinates with its target.
        If any exceeds its target, reject the triple.
    Accept the triple when all three fit.`},walkthrough:`Against [2, 5, 3], [2, 4, 1] fits at all three positions.
Its first position can supply the target 2.`,pythonWalkthrough:`Against [2, 5, 3], [2, 4, 1] fits at all three positions.
Its first position can supply the target 2.`,explanation:"Every fitting triple can be merged safely, so you can check which target coordinates they collectively supply.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`triple = [2, 4, 1]
target = [2, 5, 3]
Output = true`}],r=[{args:[[2,4,1],[2,5,3]],want:!0},{args:[[3,1,1],[2,5,3]],want:!1}],i={descriptionMarkdown:t,solutions:e,cases:r};export{r as cases,i as default,t as descriptionMarkdown,e as solutions};
