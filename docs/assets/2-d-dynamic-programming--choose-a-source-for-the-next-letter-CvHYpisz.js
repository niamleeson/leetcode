const e=`You have the next letter of each source, or an empty string if a source is exhausted. The required target letter and the success of each remaining continuation are supplied. Decide whether at least one branch can finish.

**Examples**

\`\`\`text
a = "a"
b = "a"
need = "a"
restA = false
restB = true
Output = true
\`\`\`

\`\`\`text
a = "b"
b = ""
need = "a"
restA = true
restB = true
Output = false
\`\`\``,t=[{title:"Choose a source for the next letter",intuition:"When both sources offer the same letter, either future may succeed.",approach:"Accept the first branch if its letter matches and its continuation works. Return whether either branch succeeds.",hints:["A matching letter is necessary, but the rest must work too."],code:`function solve(a, b, need, restA, restB) {
    return (a === need && restA) || (b === need && restB);
}`,pythonCode:`def solve(a, b, need, restA, restB):
    return (a == need and restA) or (b == need and restB)`,englishPseudocode:{javascript:`FUNCTION Choose a source for the next letter
    Accept the first branch if its letter matches and its continuation works.
    Also accept the second branch under the same two conditions.
    Return whether either branch succeeds.`,python:`FUNCTION Choose a source for the next letter
    Accept the first branch if its letter matches and its continuation works.
    Also accept the second branch under the same two conditions.
    Return whether either branch succeeds.`},walkthrough:`Both sources offer a, which matches the target.
The first continuation fails, but the second succeeds. Return true.`,pythonWalkthrough:`Both sources offer a, which matches the target.
The first continuation fails, but the second succeeds. Return true.`,explanation:"Trying both matching predecessors avoids committing too early when their next letters are equal.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = "a"
b = "a"
need = "a"
restA = false
restB = true
Output = true`}],n=[{args:["a","a","a",!1,!0],want:!0},{args:["b","","a",!0,!0],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
