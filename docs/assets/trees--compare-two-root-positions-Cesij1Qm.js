const n=`Given two nodes in [value,left,right] form or null, classify just their roots as "both empty", "mismatch", or "compare children".

**Examples**

\`\`\`text
a = [2, null, null]
b = [2, null, null]
Output = "compare children"
\`\`\`

\`\`\`text
a = null
b = [2, null, null]
Output = "mismatch"
\`\`\`

\`\`\`text
a = null
b = null
Output = "both empty"
\`\`\``,e=[{title:"Compare two root positions",intuition:"Equality requires both matching values and matching shape.",approach:"Classify the two roots first; recurse only for an equal nonempty pair.",hints:["Handle empty references before reading either value."],code:`function solve(a, b) {
    if (a === null && b === null) {
        return "both empty";
    }
    if (a === null || b === null || a[0] !== b[0]) {
        return "mismatch";
    }
    return "compare children";
}`,pythonCode:`def solve(a, b):
    if a is None and b is None:
        return "both empty"
    if a is None or b is None or a[0] != b[0]:
        return "mismatch"
    return "compare children"`,englishPseudocode:{javascript:`FUNCTION compare two aligned positions
    If both positions are empty, finish this pair successfully
    If exactly one is empty or the values differ, report a mismatch
    Otherwise their children still need comparison`,python:`FUNCTION compare two aligned positions
    If both positions are empty, finish this pair successfully
    If exactly one is empty or the values differ, report a mismatch
    Otherwise their children still need comparison`},walkthrough:`1. Nodes [2,null,null] and [2,null,null] both exist.
2. Both root values equal 2.
3. Return compare children; only child checks can finish the full-tree comparison.`,pythonWalkthrough:`1. Nodes [2,null,null] and [2,null,null] both exist.
2. Both root values equal 2.
3. Return compare children; only child checks can finish the full-tree comparison.`,explanation:"Subtree matching tries this full equality check at possible starting roots in the larger tree.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [2, null, null]
b = [2, null, null]
Output = "compare children"`}],t=[{args:[[2,null,null],[2,null,null]],want:"compare children"},{args:[null,[2,null,null]],want:"mismatch"},{args:[null,null],want:"both empty"}],l={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,l as default,n as descriptionMarkdown,e as solutions};
