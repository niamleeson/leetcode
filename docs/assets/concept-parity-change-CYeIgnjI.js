const e=`Two nonnegative integer positions are in the same group when both are odd or both are even. Return whether they are in the same group.

**Examples**

\`\`\`text
a = 2
b = 8
Output = true
\`\`\`

\`\`\`text
a = 0
b = 3
Output = false
\`\`\``,t=[{title:"Do two positions have the same parity?",intuition:"Only the remainder after pairing matters for each position.",approach:"Compare the remainders of the two positions after grouping them in pairs.",hints:["Do you need to compare the sizes of the positions?"],code:`function solve(a, b) {
    return a % 2 === b % 2;
}`,pythonCode:`def solve(a, b):
    return a % 2 == b % 2`,englishPseudocode:{javascript:`FUNCTION do two positions have the same parity?
    Determine whether each position is odd or even
    Return whether those two labels agree`,python:`FUNCTION do two positions have the same parity?
    Determine whether each position is odd or even
    Return whether those two labels agree`},walkthrough:`For 2 and 8, both leave zero after pairing.
They are in the same group. Return true.`,pythonWalkthrough:`For 2 and 8, both leave zero after pairing.
They are in the same group. Return true.`,explanation:"The two possible remainders give the two groups, regardless of the distance between the positions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 8
Output = true`}],n=[{args:[2,8],want:!0},{args:[0,3],want:!1},{args:[5,1],want:!0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
