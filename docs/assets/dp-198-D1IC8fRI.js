const t=`In [2, 5], each player takes one end in turn. Return the best final lead the current player can guarantee.

left and right are the two prizes. Both players maximize their own final lead.

**Examples**

\`\`\`text
left = 2
right = 5
Output = 3
\`\`\`

\`\`\`text
left = 4
right = 4
Output = 0
\`\`\``,e=[{title:"Pick one of two ends",intuition:"Picking either end leaves the other as a forced move for the opponent. Compare the resulting score differences.",approach:"Try each first end and account for the forced remaining move.",hints:["Once you choose an end, does the other player have any choice?"],code:`function solve(left, right) {
    const takeLeft = left - right;
    const takeRight = right - left;
    return Math.max(takeLeft, takeRight);
}`,pythonCode:`def solve(left, right):
    takeLeft = left - right
    takeRight = right - left
    return max(takeLeft, takeRight)`,englishPseudocode:{javascript:`FUNCTION pick one of two ends
    For a left pick, subtract the right prize that the opponent will take
    For a right pick, subtract the left prize that the opponent will take
    Return the greater lead`,python:`FUNCTION pick one of two ends
    For a left pick, subtract the right prize that the opponent will take
    For a right pick, subtract the left prize that the opponent will take
    Return the greater lead`},walkthrough:`With [2,5], left gives 2 − 5 = −3.
Right gives 5 − 2 = 3.
Return 3.`,pythonWalkthrough:`With [2,5], left gives 2 − 5 = −3.
Right gives 5 − 2 = 3.
Return 3.`,explanation:"Taking the larger of two prizes is best in the one-reply case.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 5
Output = 3`}],n=[{args:[2,5],want:3},{args:[4,4],want:0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
