const e=`Two single-use tickets each admit one person. Given their positive prices, return the lower price. Buying exactly one ticket should leave the most money for later.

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
\`\`\``,t=[{title:"Choose the cheaper of two tickets",intuition:"Two tickets give the same benefit, so the cheaper one leaves at least as much budget.",approach:"Return the smaller of the two prices.",hints:["Compare benefit before comparing price."],code:`function solve(a, b) {
    return Math.min(a, b);
}`,pythonCode:`def solve(a, b):
    return min(a, b)`,englishPseudocode:{javascript:`FUNCTION Choose the cheaper of two tickets with a, b
    Return the smaller of the two prices.`,python:`FUNCTION Choose the cheaper of two tickets with a, b
    Return the smaller of the two prices.`},walkthrough:`1. Both tickets admit one person.
2. Paying 2 instead of 6 saves 4 for later. Return 2.`,pythonWalkthrough:`1. Both tickets admit one person.
2. Paying 2 instead of 6 saves 4 for later. Return 2.`,explanation:"Exchanging a more expensive ticket for a cheaper one preserves the number admitted.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 6
b = 2
Output = 2`}],n=[{args:[6,2],want:2},{args:[4,4],want:4}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
