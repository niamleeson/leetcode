const e=`Two stairs can reach the same landing. You know the lowest cost to reach each stair and each stair’s fee. Return the least cost to reach the landing, with no fee charged at the landing.

**Examples**

\`\`\`text
costA = 5
feeA = 3
costB = 2
feeB = 4
Output = 6
\`\`\`

\`\`\`text
costA = 0
feeA = 10
costB = 0
feeB = 15
Output = 10
\`\`\``,t=[{title:"Pay before leaving a stair",intuition:"Each incoming path pays the fee at the stair it leaves.",approach:"Price each possible arrival including its departure fee. Return the cheaper arrival.",hints:["The final top landing is free."],code:`function solve(costA, feeA, costB, feeB) {
    return Math.min(costA + feeA, costB + feeB);
}`,pythonCode:`def solve(costA, feeA, costB, feeB):
    return min(costA + feeA, costB + feeB)`,englishPseudocode:{javascript:`FUNCTION Pay before leaving a stair
    Price each possible arrival including its departure fee.
    Return the cheaper arrival.`,python:`FUNCTION Pay before leaving a stair
    Price each possible arrival including its departure fee.
    Return the cheaper arrival.`},walkthrough:`Arriving at A costs 5 and leaving it costs 3, total 8.
B costs 2 to reach and 4 to leave, total 6. Choose 6.`,pythonWalkthrough:`Arriving at A costs 5 and leaving it costs 3, total 8.
B costs 2 to reach and 4 to leave, total 6. Choose 6.`,explanation:"The minimum paid to reach a landing depends on the two possible predecessors and their fees.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`costA = 5
feeA = 3
costB = 2
feeB = 4
Output = 6`}],a=[{args:[5,3,2,4],want:6},{args:[0,10,0,15],want:10}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
