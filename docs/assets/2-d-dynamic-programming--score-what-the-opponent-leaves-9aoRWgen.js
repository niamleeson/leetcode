const e=`The remaining piles contain a given total number of stones. For each legal move you know the best number the opponent can collect afterward. Return the most stones the current player can secure; at least one move is legal.

**Examples**

\`\`\`text
total = 15
replies = [8, 6]
Output = 9
\`\`\`

\`\`\`text
total = 5
replies = [0]
Output = 5
\`\`\``,t=[{title:"Score what the opponent leaves",intuition:"Every remaining stone will go to exactly one of the players.",approach:"Find the move that leaves the fewest stones for the opponent to win. Return the rest of the total for the current player.",hints:["Total stones stay fixed across candidate moves from this state."],code:`function solve(total, replies) {
    let least = replies[0];
    for (const reply of replies) least = Math.min(least, reply);
    return total - least;
}`,pythonCode:`def solve(total, replies):
    return total - min(replies)`,englishPseudocode:{javascript:`FUNCTION Score what the opponent leaves
    Find the move that leaves the fewest stones for the opponent to win.
    Return the rest of the total for the current player.`,python:`FUNCTION Score what the opponent leaves
    Find the move that leaves the fewest stones for the opponent to win.
    Return the rest of the total for the current player.`},walkthrough:`There are 15 stones.
A first move leaves an opponent share of 8 and another leaves 6. Choose the latter to secure 9.`,pythonWalkthrough:`There are 15 stones.
A first move leaves an opponent share of 8 and another leaves 6. Choose the latter to secure 9.`,explanation:"The opponent’s best share depends on both the next index and the updated take limit.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"Number of legal candidate moves."},example:`total = 15
replies = [8, 6]
Output = 9`}],n=[{args:[15,[8,6]],want:9},{args:[5,[0]],want:5}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
