const e=`A one-shot callback is due at time due. A cancellation is requested at cancelAt. Return whether the callback runs. When both times are equal, cancellation is processed first. Times are nonnegative integers.

**Examples**

\`\`\`text
due = 6
cancelAt = 4
Output = false
\`\`\`

\`\`\`text
due = 3
cancelAt = 8
Output = true
\`\`\``,t=[{title:"Can a scheduled callback still fire?",intuition:"Cancelling before execution removes the callback. Cancelling after execution cannot undo it.",hints:["Which event wins a tie in this problem?"],approach:"Use the scheduled time and cancellation time to decide whether the callback ran.",code:`function solve(due, cancelAt) {
    return due < cancelAt;
}`,pythonCode:`def solve(due, cancelAt):
    return due < cancelAt`,walkthrough:`The callback is due at 6 and cancellation comes at 4. It is still pending at 4.
Cancellation removes it. Return false.`,pythonWalkthrough:`The callback is due at 6 and cancellation comes at 4. It is still pending at 4.
Cancellation removes it. Return false.`,explanation:"Cancellation at the firing time takes priority in this exercise.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION can a scheduled callback still fire?
    Compare the firing time with the cancellation time
    Return true only when the callback has already fired before cancellation`,python:`FUNCTION can a scheduled callback still fire?
    Compare the firing time with the cancellation time
    Return true only when the callback has already fired before cancellation`},example:`due = 6
cancelAt = 4
Output = false`}],n=[{args:[6,4],want:!1},{args:[3,8],want:!0},{args:[5,5],want:!1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
