const e=`A small list gives cached answers in question-number order. A null entry means no answer was saved. Given a valid index, return the saved nonnegative answer, or -1 if it has not been computed.

**Examples**

\`\`\`text
saved = [null, 0, 7]
i = 1
Output = 0
\`\`\`

\`\`\`text
saved = [null, 0, 7]
i = 0
Output = -1
\`\`\``,n=[{title:"Look up one previously solved question",intuition:"A computed zero is a real answer. Only the missing marker asks for new work.",hints:["How can you distinguish a cached zero from a missing answer?"],approach:"Read the slot and test its missing marker explicitly.",explanation:"A memoized function can use this lookup before exploring any branches.",code:`function solve(saved, i) {
    if (saved[i] === null) return -1;
    return saved[i];
}`,pythonCode:`def solve(saved, i):
    if saved[i] is None:
        return -1
    return saved[i]`,englishPseudocode:{javascript:`FUNCTION look up one previously solved question
    Read the slot for this question.
    If it is empty, report a missing answer.
    Otherwise return the stored answer, including zero.`,python:`FUNCTION look up one previously solved question
    Read the slot for this question.
    If it is empty, report a missing answer.
    Otherwise return the stored answer, including zero.`},walkthrough:`Slot 1 holds 0.
The slot is filled even though the answer is zero. Return 0.`,pythonWalkthrough:`Slot 1 holds 0.
The slot is filled even though the answer is zero. Return 0.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`saved = [null, 0, 7]
i = 1
Output = 0`}],s=[{args:[[null,0,7],1],want:0},{args:[[null,0,7],0],want:-1},{args:[[5],0],want:5}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
