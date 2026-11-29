const e="Each entry says whether the opponent can win after one particular legal move. Return whether the current player can force a win. A player with no legal moves loses.\n\n**Examples**\n\n```text\ncanWinAfterMove = [true, false]\nOutput = true\n```\n\n```text\ncanWinAfterMove = [true, true]\nOutput = false\n```",n=[{title:"Can a move leave the opponent stuck?",intuition:"The current player chooses the move. One losing position for the opponent is enough.",hints:["If there are no moves to inspect, can you give the opponent a losing position?"],approach:"Look for a legal move whose resulting position is losing for the next player.",code:`function solve(canWinAfterMove) {
    return canWinAfterMove.some(opponentWins => !opponentWins);
}`,pythonCode:`def solve(canWinAfterMove):
    return any(not opponent_wins for opponent_wins in canWinAfterMove)`,walkthrough:`The two possibilities are [true, false]. The first would give the opponent a win.
The second would give them a loss, so choose it and return true.`,pythonWalkthrough:`The two possibilities are [true, false]. The first would give the opponent a win.
The second would give them a loss, so choose it and return true.`,explanation:"Every move hands control to the opponent. When all options give them a win, the current position is losing.",timeComplexity:"O(M + 1)",spaceComplexity:"O(1)",variables:{M:"number of legal moves"},englishPseudocode:{javascript:`FUNCTION can a move leave the opponent stuck?
    Examine the opponent’s possible next positions
        Return true as soon as one is losing for the opponent
    Return false if no move can produce that position`,python:`FUNCTION can a move leave the opponent stuck?
    Examine the opponent’s possible next positions
        Return true as soon as one is losing for the opponent
    Return false if no move can produce that position`},example:`canWinAfterMove = [true, false]
Output = true`}],o=[{args:[[!0,!1]],want:!0},{args:[[!0,!0]],want:!1},{args:[[]],want:!1}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
