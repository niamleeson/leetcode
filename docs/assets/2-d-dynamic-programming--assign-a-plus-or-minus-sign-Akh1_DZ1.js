const t=`Given an integer total and the next nonnegative number, return both possible new totals, plus first and minus second. Keep duplicate totals because the sign choices differ.

**Examples**

\`\`\`text
total = 2
x = 0
Output = [2, 2]
\`\`\`

\`\`\`text
total = 1
x = 3
Output = [4, -2]
\`\`\``,n=[{title:"Assign a plus or minus sign",intuition:"Different sign assignments can lead to the same sum.",approach:"Choose plus and record its resulting total. Return both outcomes in that order.",hints:["The assigned sign is part of what you are counting."],code:`function solve(total, x) {
    return [total + x, total - x];
}`,pythonCode:`def solve(total, x):
    return [total + x, total - x]`,englishPseudocode:{javascript:`FUNCTION Assign a plus or minus sign
    Choose plus and record its resulting total.
    Choose minus and record its resulting total.
    Return both outcomes in that order.`,python:`FUNCTION Assign a plus or minus sign
    Choose plus and record its resulting total.
    Choose minus and record its resulting total.
    Return both outcomes in that order.`},walkthrough:`Starting from 2 with x = 0, plus gives 2.
Minus also gives 2. Keep both to preserve the two assignments.`,pythonWalkthrough:`Starting from 2 with x = 0, plus gives 2.
Minus also gives 2. Keep both to preserve the two assignments.`,explanation:"A count table combines identical sums by adding their path counts.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 2
x = 0
Output = [2, 2]`}],s=[{args:[2,0],want:[2,2]},{args:[1,3],want:[4,-2]}],e={descriptionMarkdown:t,solutions:n,cases:s};export{s as cases,e as default,t as descriptionMarkdown,n as solutions};
