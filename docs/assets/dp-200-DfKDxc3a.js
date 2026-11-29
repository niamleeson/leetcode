const e=`With [1, 5, 2], compare both first moves, accounting for the other player's best reply. Return the best guaranteed lead.

The three numeric arguments are the three row prizes in order. Players take one end each turn.

**Examples**

\`\`\`text
left = 1
middle = 5
right = 2
Output = -2
\`\`\`

\`\`\`text
left = 5
middle = 1
right = 2
Output = 4
\`\`\``,t=[{title:"Play three end prizes",intuition:"With two prizes left, the next player takes the larger and leaves the smaller. The absolute difference is that player’s guaranteed lead.",approach:"Evaluate both end picks by giving the opponent their strongest reply.",hints:["Solve each possible two-prize remainder first."],code:`function solve(left, middle, right) {
    const afterLeft = Math.abs(middle - right);
    const afterRight = Math.abs(left - middle);
    return Math.max(left - afterLeft, right - afterRight);
}`,pythonCode:`def solve(left, middle, right):
    afterLeft = abs(middle - right)
    afterRight = abs(left - middle)
    return max(left - afterLeft, right - afterRight)`,englishPseudocode:{javascript:`FUNCTION play three end prizes
    For a first pick on the left, measure the opponent’s lead from the remaining pair
    For a first pick on the right, measure the opponent’s lead from the other pair
    Subtract each reply from its first prize and return the better lead`,python:`FUNCTION play three end prizes
    For a first pick on the left, measure the opponent’s lead from the remaining pair
    For a first pick on the right, measure the opponent’s lead from the other pair
    Subtract each reply from its first prize and return the better lead`},walkthrough:`From [1,5,2], choosing 1 leaves the opponent ahead by 5 − 2 = 3, so that lead is −2.
Choosing 2 leaves the opponent ahead by 5 − 1 = 4, also giving −2.
Return −2.`,pythonWalkthrough:`From [1,5,2], choosing 1 leaves the opponent ahead by 5 − 2 = 3, so that lead is −2.
Choosing 2 leaves the opponent ahead by 5 − 1 = 4, also giving −2.
Return −2.`,explanation:"A guaranteed lead assumes the other player will choose the response most favorable to them.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 1
middle = 5
right = 2
Output = -2`}],n=[{args:[1,5,2],want:-2},{args:[5,1,2],want:4}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
