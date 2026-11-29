const e=`Return the first starting index of a nonempty lowercase ASCII label in text, or -1. The correct proper-prefix overlap table for label is supplied. Scan the text once, reusing overlaps after mismatches.

**Examples**

\`\`\`text
text = "aaab"
label = "aab"
table = [0, 1, 0]
Output = 1
\`\`\`

\`\`\`text
text = "ba"
label = "aa"
table = [0, 1]
Output = -1
\`\`\``,t=[{args:["aaab","aab",[0,1,0]],want:1},{args:["ba","aa",[0,1]],want:-1}],a=[{title:"Find a label using its prefix table",intuition:"The matched length describes the end of the already-read text. Shortening it keeps a valid overlap without moving the text cursor back.",approach:"Begin with no matched letters. Read each text letter in order. Report that the label was absent.",hints:["When the full label ends here, how far back did it begin?"],code:`function solve(text, label, table) {
    let size = 0;
    for (let i = 0; i < text.length; i++) {
        while (((size > 0) && (label[size] !== text[i]))) {
            size = table[(size - 1)];
        }
        if ((label[size] === text[i])) {
            size += 1;
        }
        if ((size === label.length)) {
            return ((i + 1) - size);
        }
    }
    return -1;
}`,pythonCode:`def solve(text, label, table):
    size = 0
    for i in range(len(text)):
        while size > 0 and label[size] != text[i]:
            size = table[size - 1]
        if label[size] == text[i]:
            size += 1
        if size == len(label):
            return i + 1 - size
    return -1`,englishPseudocode:{javascript:`FUNCTION find a label using its prefix table
    Begin with no matched letters
    Read each text letter in order:
        While it disagrees with the next label letter and an overlap remains, fall back to the next shorter overlap
        If it matches the next label letter, extend the match
        If the label is complete, return its starting position
    Report that the label was absent`,python:`FUNCTION find a label using its prefix table
    Begin with no matched letters
    Read each text letter in order:
        While it disagrees with the next label letter and an overlap remains, fall back to the next shorter overlap
        If it matches the next label letter, extend the match
        If the label is complete, return its starting position
    Report that the label was absent`},walkthrough:`1. Find aab in aaab using [0,1,0]. The first two a letters extend the match to length 2.
2. The third a disagrees with b. Fall back to length 1, then match a to regain length 2.
3. The last b completes three letters at index 3. Return start 1.`,pythonWalkthrough:`1. Find aab in aaab using [0,1,0]. The first two a letters extend the match to length 2.
2. The third a disagrees with b. Fall back to length 1, then match a to regain length 2.
3. The last b completes three letters at index 3. Return start 1.`,explanation:"Every fallback preserves a valid suffix of the text just read. Completing the pattern on the earliest possible end yields the first start.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of text letters; the supplied table uses no additional space"},example:`text = "aaab"
label = "aab"
table = [0, 1, 0]
Output = 1`}],n={descriptionMarkdown:e,cases:t,solutions:a};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
