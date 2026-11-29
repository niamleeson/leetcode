const e=`An account’s purchases are already in chronological order. Given one valid zero-based row index, return the amount in the preceding row, or null for the first row. This models SQL LAG over an ordered group.

**Examples**

\`\`\`text
amounts = [7, 2, 9]
i = 1
Output = 7
\`\`\`

\`\`\`text
amounts = [7]
i = 0
Output = null
\`\`\``,n=[{title:"Read the previous row in time order",intuition:"A previous-row reference uses position in the chosen order. The first row has no predecessor.",approach:"If this is the first row, return a missing value. Otherwise return the amount from the preceding row.",hints:["Check the first-row case before looking back."],code:`function solve(amounts, i) {
    if (i === 0) return null;
    return amounts[i - 1];
}`,pythonCode:`def solve(amounts, i):
    if i == 0:
        return None
    return amounts[i - 1]`,englishPseudocode:{javascript:`FUNCTION Read the previous row in time order with amounts, i
    If this is the first row, return a missing value.
    Otherwise return the amount from the preceding row.`,python:`FUNCTION Read the previous row in time order with amounts, i
    If this is the first row, return a missing value.
    Otherwise return the amount from the preceding row.`},walkthrough:`1. Row 1 contains 2.
2. Its preceding row is row 0 with amount 7. Return 7.`,pythonWalkthrough:`1. Row 1 contains 2.
2. Its preceding row is row 0 with amount 7. Return 7.`,explanation:"In SQL, LAG reads a neighboring row without collapsing the two rows into one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`amounts = [7, 2, 9]
i = 1
Output = 7`}],t=[{args:[[7,2,9],1],want:7},{args:[[7],0],want:null},{args:[[3,8,2],2],want:8}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
