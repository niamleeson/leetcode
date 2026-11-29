const e=`Return whether equal-length words a and b differ in exactly one position.

**Examples**

\`\`\`text
a = "hit"
b = "hot"
Output = true
\`\`\`

\`\`\`text
a = "hit"
b = "dog"
Output = false
\`\`\`

\`\`\`text
a = "hit"
b = "hit"
Output = false
\`\`\``,t=[{title:"Test a one-letter move",intuition:"One replacement changes one position while leaving all other positions fixed.",approach:"Compare corresponding letters and count how many differ.",hints:["Should two identical words count as a move?"],code:`function solve(a, b) {
    let differences = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) differences++;
    }
    return differences === 1;
}`,pythonCode:`def solve(a, b):
    return sum(left != right for left, right in zip(a, b)) == 1`,englishPseudocode:{javascript:`FUNCTION test a one-letter move
    Begin with zero differences
    Inspect the letters at every corresponding position
        Count each mismatch
    Return whether exactly one position differs`,python:`FUNCTION test a one-letter move
    Begin with zero differences
    Inspect the letters at every corresponding position
        Count each mismatch
    Return whether exactly one position differs`},walkthrough:`hit and hot. h matches h, i differs from o and t matches t.
The count is one, so return true.`,pythonWalkthrough:`hit and hot. h matches h, i differs from o and t matches t.
The count is one, so return true.`,explanation:"A word ladder is a shortest path through allowed words linked by this one-move relation.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"word length"},example:`a = "hit"
b = "hot"
Output = true`}],n=[{args:["hit","hot"],want:!0},{args:["hit","dog"],want:!1},{args:["hit","hit"],want:!1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
