const e=`At index i, you may compare the current entry with any earlier entry at most k positions away. Return the earliest eligible index, clipped at zero. If k is zero, return i to indicate an empty earlier range.

**Examples**

\`\`\`text
i = 5
k = 2
Output = 3
\`\`\`

\`\`\`text
i = 1
k = 4
Output = 0
\`\`\`

\`\`\`text
i = 3
k = 0
Output = 3
\`\`\``,t=[{title:"Find the first eligible earlier index",intuition:"The range of eligible earlier entries starts at the greatest allowed distance and ends immediately before the current entry.",approach:"Move back from the current position by the allowed distance. Return the first eligible index.",hints:["Does index i minus k still qualify when the distance is exactly k?"],code:`function solve(i, k) {
    return Math.max(0, i - k);
}`,pythonCode:`def solve(i, k):
    return max(0, i - k)`,englishPseudocode:{javascript:`FUNCTION find the first eligible earlier index
    Move back from the current position by the allowed distance
    If that would go before the array, use zero
    Return the first eligible index`,python:`FUNCTION find the first eligible earlier index
    Move back from the current position by the allowed distance
    If that would go before the array, use zero
    Return the first eligible index`},walkthrough:`At index 5 with distance limit 2, older indices 0 through 2 are too far away.
Indices 3 and 4 remain eligible. The earliest is 3.
Return 3.`,pythonWalkthrough:`At index 5 with distance limit 2, older indices 0 through 2 are too far away.
Indices 3 and 4 remain eligible. The earliest is 3.
Return 3.`,explanation:"An entry at the lower bound is still eligible. It expires after the left boundary passes it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`i = 5
k = 2
Output = 3`}],i=[{args:[5,2],want:3},{args:[1,4],want:0},{args:[3,0],want:3}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
