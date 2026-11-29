const t=`Given lowercase ASCII text, a nonempty label and a start between zero and the text length inclusive, decide whether the entire label appears starting there.

**Examples**

\`\`\`text
text = "cabin"
label = "ab"
start = 1
Output = true
\`\`\`

\`\`\`text
text = "cat"
label = "at"
start = 2
Output = false
\`\`\``,e=[{title:"Match a label at one position",intuition:"Every label letter has one required partner in the text.",approach:"Check room for the whole label, then compare letters in order.",hints:["Which text position corresponds to the second label letter?"],code:`function solve(text, label, start) {
    if (start + label.length > text.length) return false;
    for (let j = 0; j < label.length; j++) {
        if (text[start + j] !== label[j]) return false;
    }
    return true;
}`,pythonCode:`def solve(text, label, start):
    if start + len(label) > len(text):
        return False
    for j in range(len(label)):
        if text[start + j] != label[j]:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION match a label at one position
    If the label would extend past the text, report a mismatch
    For every letter in the label:
        Compare it with the corresponding text letter starting at the chosen position
        If the two differ, report a mismatch
    Report a complete match`,python:`FUNCTION match a label at one position
    If the label would extend past the text, report a mismatch
    For every letter in the label:
        Compare it with the corresponding text letter starting at the chosen position
        If the two differ, report a mismatch
    Report a complete match`},walkthrough:`1. In 'cabin', test 'ab' at position 1.
2. Two letters fit.
3. Compare 'a' with 'a', then 'b' with 'b'.
4. Both match, so return true.`,pythonWalkthrough:`1. In 'cabin', test 'ab' at position 1.
2. Two letters fit.
3. Compare 'a' with 'a', then 'b' with 'b'.
4. Both match, so return true.`,explanation:"The comparison stops as soon as any required position differs.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"length of the label"},example:`text = "cabin"
label = "ab"
start = 1
Output = true`}],n=[{args:["cabin","ab",1],want:!0},{args:["cat","at",2],want:!1},{args:["book","box",0],want:!1}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
