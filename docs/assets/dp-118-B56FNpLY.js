const e=`Given matching final letters and a common length of one before both letters, calculate the new length. Test on “ab” and “ab”.

diagonal is the supplied longest common length before two equal letters were appended.

**Examples**

\`\`\`text
diagonal = 1
Output = 2
\`\`\`

\`\`\`text
diagonal = 0
Output = 1
\`\`\`

\`\`\`text
diagonal = 3
Output = 4
\`\`\``,t=[{title:"Extend a match",intuition:"This cell has two matching final letters. They extend the shared subsequence of the prefixes before both letters by one.",approach:"Add the matching final pair to the shared length already supplied for the diagonal prefixes.",hints:["What changes when both prefixes gain the same final letter?"],code:`function solve(diagonal) {
    return diagonal + 1;
}`,pythonCode:`def solve(diagonal):
    return diagonal + 1`,englishPseudocode:{javascript:`FUNCTION extend a known match using two equal final letters
    Keep the matched letters from the shorter prefixes
    Append their common final letter once
    Return the increased length`,python:`FUNCTION extend a known match using two equal final letters
    Keep the matched letters from the shorter prefixes
    Append their common final letter once
    Return the increased length`},walkthrough:`1. Before the final b of ab and ab, the prefixes a and a share length 1.
2. The two final b letters match, extending that answer by one.
3. Return 2.`,pythonWalkthrough:`1. Before the final b of ab and ab, the prefixes a and a share length 1.
2. The two final b letters match, extending that answer by one.
3. Return 2.`,explanation:"The two equal final letters represent one shared letter. Adding two would count it once for each word.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`diagonal = 1
Output = 2`}],n=[{args:[1],want:2},{args:[0],want:1},{args:[3],want:4}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
