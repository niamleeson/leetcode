const e=`Given two lowercase ASCII letters at the same position of two labels, return 1 if they differ and 0 if they agree.

**Examples**

\`\`\`text
left = "b"
right = "a"
Output = 1
\`\`\`

\`\`\`text
left = "a"
right = "a"
Output = 0
\`\`\``,t=[{args:["b","a"],want:1},{args:["a","a"],want:0}],n=[{title:"Do two aligned letters disagree",intuition:"A single position contributes either one mismatch or none.",approach:"If the paired letters differ, report one mismatch. Otherwise report zero mismatches.",hints:["Should two matching letters increase a mismatch count?"],code:`function solve(left, right) {
    if ((left !== right)) {
        return 1;
    }
    return 0;
}`,pythonCode:`def solve(left, right):
    if left != right:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION do two aligned letters disagree
    If the paired letters differ, report one mismatch
    Otherwise report zero mismatches`,python:`FUNCTION do two aligned letters disagree
    If the paired letters differ, report one mismatch
    Otherwise report zero mismatches`},walkthrough:`1. At the aligned letters b and a, the two values differ.
2. This position contributes one mismatch. Return 1.`,pythonWalkthrough:`1. At the aligned letters b and a, the two values differ.
2. This position contributes one mismatch. Return 1.`,explanation:"Summing these independent contributions gives the number of mismatching positions in two equal-length labels.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = "b"
right = "a"
Output = 1`}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
