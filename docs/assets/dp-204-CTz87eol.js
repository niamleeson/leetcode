const e=`Start with three stones and test both moves using your answers for smaller piles. Then classify four stones.

Both moves are legal. Supply whether the next player wins after removing one stone and after removing two. Use the resulting value for size three when classifying size four.

**Examples**

\`\`\`text
afterOne = true
afterTwo = true
Output = false
\`\`\`

\`\`\`text
afterOne = false
afterTwo = true
Output = true
\`\`\``,n=[{title:"Find the first losing positive pile",intuition:"The supplied outcomes belong to the player who moves next. A current move is winning whenever it leaves that opponent a losing position.",approach:"Inspect the one-stone and two-stone replies for the next two pile sizes.",hints:["A losing move for the next player can be a winning move for you."],code:`function solve(afterOne, afterTwo) {
    return !afterOne || !afterTwo;
}`,pythonCode:`def solve(afterOne, afterTwo):
    return not afterOne or not afterTwo`,englishPseudocode:{javascript:`FUNCTION find the first losing positive pile
    Consider removing one stone and check the opponent’s supplied outcome
    Consider removing two stones and check the other supplied outcome
    Return winning if either move leaves the opponent losing`,python:`FUNCTION find the first losing positive pile
    Consider removing one stone and check the opponent’s supplied outcome
    Consider removing two stones and check the other supplied outcome
    Return winning if either move leaves the opponent losing`},walkthrough:`With 3 stones, removing 1 leaves the opponent a winning pile of 2.
Removing 2 leaves a winning pile of 1.
Neither forces a loss, so return false.
At 4 stones the move to 3 now leaves a loss, so 4 is winning.`,pythonWalkthrough:`With 3 stones, removing 1 leaves the opponent a winning pile of 2.
Removing 2 leaves a winning pile of 1.
Neither forces a loss, so return false.
At 4 stones the move to 3 now leaves a loss, so 4 is winning.`,explanation:"If every move leaves a win for the other player, the current pile is losing.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`afterOne = true
afterTwo = true
Output = false`}],t=[{args:[!0,!0],want:!1},{args:[!1,!0],want:!0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
