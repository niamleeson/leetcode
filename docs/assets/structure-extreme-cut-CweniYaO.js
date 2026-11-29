const e=`One log is longer than a truck limit cap but no longer than twice cap. Make one integer cut so both pieces fit. Return the minimum product of the two piece lengths. The limit is positive.

**Examples**

\`\`\`text
total = 9
cap = 6
Output = 18
\`\`\`

\`\`\`text
total = 8
cap = 4
Output = 16
\`\`\``,t=[{title:"Find the cheapest feasible split",intuition:"For a fixed total, moving one unit from the smaller piece to the larger piece lowers their product. The cheapest cut puts the larger piece at its limit.",hints:["How far apart can the two valid piece lengths be?"],approach:"Give the larger piece the whole limit and compute the product using the remainder.",explanation:"If a ≤ b, moving from a,b to a−1,b+1 lowers the product by b−a+1. The move remains profitable until a limit is reached.",code:`function solve(total, cap) {
    const other = total - cap;
    return cap * other;
}`,pythonCode:`def solve(total, cap):
    other = total - cap
    return cap * other`,englishPseudocode:{javascript:`FUNCTION find the cheapest feasible split
    Give one piece the largest permitted length.
    Use the remaining length for the other piece.
    Return the cost of this most uneven permitted split.`,python:`FUNCTION find the cheapest feasible split
    Give one piece the largest permitted length.
    Use the remaining length for the other piece.
    Return the cost of this most uneven permitted split.`},walkthrough:`Length 9 with limit 6 allows the unordered pairs (3,6) and (4,5).
Their costs are 18 and 20. The more uneven pair costs less. Return 18.`,pythonWalkthrough:`Length 9 with limit 6 allows the unordered pairs (3,6) and (4,5).
Their costs are 18 and 20. The more uneven pair costs less. Return 18.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 9
cap = 6
Output = 18`}],n=[{args:[9,6],want:18},{args:[8,4],want:16},{args:[7,6],want:6}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
