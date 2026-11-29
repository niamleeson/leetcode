const e='Given a nonempty lowercase ASCII label, find the longest proper prefix that is also its suffix. Return its length. A proper prefix must be shorter than the entire label.\n\n**Examples**\n\n```text\nlabel = "ababa"\nOutput = 3\n```\n\n```text\nlabel = "abc"\nOutput = 0\n```',t=[{title:"Find the overlap a label can reuse",intuition:"After a match, a matching end of the label can already be the beginning of its next occurrence.",approach:"Try overlap lengths from largest to smallest and compare the prefix with the same-length suffix.",hints:["Which letters in ababa can serve as both the end of one match and the beginning of the next?"],code:`function solve(label) {
    for (let k = label.length - 1; k > 0; k--) {
        let j = 0;
        while (j < k && label[j] === label[label.length - k + j]) j++;
        if (j === k) return k;
    }
    return 0;
}`,pythonCode:`def solve(label):
    for k in range(len(label) - 1, 0, -1):
        j = 0
        while j < k and label[j] == label[len(label) - k + j]:
            j += 1
        if j == k:
            return k
    return 0`,englishPseudocode:{javascript:`FUNCTION find the overlap a label can reuse
    Try every shorter overlap, longest first
        Compare letters at the beginning with the last letters in the label
        If every letter in this overlap agrees, return its length
    Return zero when no nonempty overlap fits`,python:`FUNCTION find the overlap a label can reuse
    Try every shorter overlap, longest first
        Compare letters at the beginning with the last letters in the label
        If every letter in this overlap agrees, return its length
    Return zero when no nonempty overlap fits`},walkthrough:`1. For 'ababa', length 4 compares 'abab' with 'baba' and fails immediately.
2. Length 3 compares 'aba' with 'aba'.
3. All three letters agree.
4. Return 3.`,pythonWalkthrough:`1. For 'ababa', length 4 compares 'abab' with 'baba' and fails immediately.
2. Length 3 compares 'aba' with 'aba'.
3. All three letters agree.
4. Return 3.`,explanation:"This small exercise computes the border directly. The same border tells a pattern matcher how much of a match survives a restart.",timeComplexity:"O(N²)",spaceComplexity:"O(1)",variables:{N:"label length"},example:`label = "ababa"
Output = 3`}],a=[{args:["ababa"],want:3},{args:["abc"],want:0},{args:["aaaa"],want:3}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
