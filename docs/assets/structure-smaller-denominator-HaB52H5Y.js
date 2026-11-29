const e=`A positive reward will be split among either a smaller or a larger group. Given two positive group sizes a and b, return the group size that gives each person the greater share.

**Examples**

\`\`\`text
a = 6
b = 2
Output = 2
\`\`\`

\`\`\`text
a = 4
b = 4
Output = 4
\`\`\``,a=[{title:"Choose a denominator for a fixed reward",intuition:"A fixed positive reward divided among fewer people gives each person at least as much.",hints:["Does changing only the divisor change the shared reward?"],approach:"Choose the smaller denominator.",explanation:"With a fixed positive numerator, a smaller positive denominator makes a larger quotient.",code:`function solve(a, b) {
    return Math.min(a, b);
}`,pythonCode:`def solve(a, b):
    return min(a, b)`,englishPseudocode:{javascript:`FUNCTION choose a denominator for a fixed reward
    Return the smaller group size, which gives the larger individual share.`,python:`FUNCTION choose a denominator for a fixed reward
    Return the smaller group size, which gives the larger individual share.`},walkthrough:`If the sizes are 6 and 2, a reward of 12 gives shares 2 and 6.
The larger share uses group size 2. Return 2.`,pythonWalkthrough:`If the sizes are 6 and 2, a reward of 12 gives shares 2 and 6.
The larger share uses group size 2. Return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 6
b = 2
Output = 2`}],r=[{args:[6,2],want:2},{args:[4,4],want:4}],n={descriptionMarkdown:e,solutions:a,cases:r};export{r as cases,n as default,e as descriptionMarkdown,a as solutions};
