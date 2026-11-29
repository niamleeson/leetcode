const e=`label is a nonempty lowercase ASCII word. borders gives the correct longest proper prefix-suffix lengths for every prefix except the full word. Return the missing last length.

**Examples**

\`\`\`text
label = "ababb"
borders = [0, 0, 1, 2]
Output = 0
\`\`\`

\`\`\`text
label = "ababa"
borders = [0, 0, 1, 2]
Output = 3
\`\`\``,t=[{title:"Extend one prefix table entry",intuition:"The longest previous border is the first candidate to extend. If it fails, its own border is the next possible candidate.",approach:"Compare the new letter to the continuation of the previous border. Follow shorter saved borders until a continuation fits or no border remains.",hints:["Which smaller border is already known when a longer border fails?"],code:`function solve(label, borders) {
    if (label.length === 1) return 0;
    let k = borders[borders.length - 1];
    const last = label[label.length - 1];
    while (k > 0 && label[k] !== last) {
        k = borders[k - 1];
    }
    if (label[k] === last) k++;
    return k;
}`,pythonCode:`def solve(label, borders):
    if len(label) == 1:
        return 0
    k = borders[-1]
    last = label[-1]
    while k > 0 and label[k] != last:
        k = borders[k - 1]
    if label[k] == last:
        k += 1
    return k`,englishPseudocode:{javascript:`FUNCTION extend one prefix table entry
    A single letter has no shorter nonempty border
    Take the longest border of the word before its final letter
    While that border is nonempty and its next letter differs:
        Fall back to the saved border of that shorter prefix
    If the next letter agrees, extend by one letter
    Return the resulting border length`,python:`FUNCTION extend one prefix table entry
    A single letter has no shorter nonempty border
    Take the longest border of the word before its final letter
    While that border is nonempty and its next letter differs:
        Fall back to the saved border of that shorter prefix
    If the next letter agrees, extend by one letter
    Return the resulting border length`},walkthrough:`1. For 'ababb' with borders [0, 0, 1, 2], the previous border is 'ab', length 2.
2. Its next letter 'a' differs from the final 'b', so fall back to the length-2 prefix's border, zero.
3. The first letter 'a' also differs from 'b'.
4. Return 0.`,pythonWalkthrough:`1. For 'ababb' with borders [0, 0, 1, 2], the previous border is 'ab', length 2.
2. Its next letter 'a' differs from the final 'b', so fall back to the length-2 prefix's border, zero.
3. The first letter 'a' also differs from 'b'.
4. Return 0.`,explanation:"The fallback compares every still-possible border through saved lengths. This is the update used to construct a KMP prefix table.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"length of the label"},example:`label = "ababb"
borders = [0, 0, 1, 2]
Output = 0`}],r=[{args:["ababb",[0,0,1,2]],want:0},{args:["ababa",[0,0,1,2]],want:3},{args:["a",[]],want:0}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
