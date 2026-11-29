const n=`The integers lo through hi are candidate indices. A crossed interval is empty. Return the number of candidates.

**Examples**

\`\`\`text
lo = 4
hi = 6
Output = 3
\`\`\`

\`\`\`text
lo = 2
hi = 2
Output = 1
\`\`\``,e=[{title:"Count inclusive candidate positions",intuition:"One remaining candidate makes both bounds equal.",approach:"Measure the distance between the two inclusive ends and include the first position as well.",hints:["If the interval is crossed, count no candidates."],code:`function solve(lo, hi) {
    return Math.max(0, hi - lo + 1);
}`,pythonCode:`def solve(lo, hi):
    return max(0, hi - lo + 1)`,englishPseudocode:{javascript:`FUNCTION count inclusive candidate positions
    If the interval is crossed, count no candidates.
    Otherwise count both endpoints and every position between.`,python:`FUNCTION count inclusive candidate positions
    If the interval is crossed, count no candidates.
    Otherwise count both endpoints and every position between.`},walkthrough:`1. From 4 through 6, the candidates are 4, 5 and 6.
2. Return 3.`,pythonWalkthrough:`1. From 4 through 6, the candidates are 4, 5 and 6.
2. Return 3.`,explanation:"A crossed range contains zero candidates. Two identical ends enclose exactly one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lo = 4
hi = 6
Output = 3`}],t=[{args:[4,6],want:3},{args:[2,2],want:1},{args:[3,2],want:0}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
