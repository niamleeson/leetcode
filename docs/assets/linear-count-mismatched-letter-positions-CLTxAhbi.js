const t=`Two lowercase ASCII words have equal length. Count the positions holding different letters.

**Examples**

\`\`\`text
a = "cot"
b = "cat"
Output = 1
\`\`\`

\`\`\`text
a = ""
b = ""
Output = 0
\`\`\``,e=[{title:"Count mismatched letter positions",intuition:"Each position contributes exactly one disagreement or none.",approach:"Compare each pair at the same position and increase the count on mismatches.",hints:["Does the same letter at a different position help?"],code:`function solve(a, b) {
    let changed = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) changed++;
    }
    return changed;
}`,pythonCode:`def solve(a, b):
    return sum(left != right for left, right in zip(a, b))`,englishPseudocode:{javascript:`FUNCTION count mismatched letter positions
    Start with zero disagreements
    For each pair of letters at the same position:
        Count a disagreement if the letters differ
    Return the count`,python:`FUNCTION count mismatched letter positions
    Start with zero disagreements
    For each pair of letters at the same position:
        Count a disagreement if the letters differ
    Return the count`},walkthrough:`1. Compare 'cot' with 'cat'.
2. The c letters match, o differs from a, and the t letters match.
3. Return 1.`,pythonWalkthrough:`1. Compare 'cot' with 'cat'.
2. The c letters match, o differs from a, and the t letters match.
3. Return 1.`,explanation:"Each comparison is local because the words are already aligned.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"length of either word"},example:`a = "cot"
b = "cat"
Output = 1`}],n=[{args:["cot","cat"],want:1},{args:["",""],want:0},{args:["ab","ba"],want:2}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
