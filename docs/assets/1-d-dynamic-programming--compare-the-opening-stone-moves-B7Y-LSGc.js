const e="For each legal move you have a pair [points taken, opponent advantage afterward]. Return the largest final advantage for the current player. There is at least one move.\n\n**Examples**\n\n```text\nmoves = [[2, 4], [3, 1]]\nOutput = 2\n```\n\n```text\nmoves = [[-2, 3], [-4, 0]]\nOutput = -4\n```",t=[{title:"Compare the opening stone moves",intuition:"A score advantage belonging to the next player hurts the current player.",approach:"For each possible move, subtract the opponent’s later advantage from the points just taken. Keep and return the highest result, even if all are negative.",hints:["Calculate a difference, not the total points in the pile."],code:`function solve(moves) {
    let best = -Infinity;
    for (const [gain, reply] of moves) best = Math.max(best, gain - reply);
    return best;
}`,pythonCode:`def solve(moves):
    best = float("-inf")
    for gain, reply in moves:
        best = max(best, gain - reply)
    return best`,englishPseudocode:{javascript:`FUNCTION Compare the opening stone moves
    For each possible move, subtract the opponent’s later advantage from the points just taken.
    Keep and return the highest result, even if all are negative.`,python:`FUNCTION Compare the opening stone moves
    For each possible move, subtract the opponent’s later advantage from the points just taken.
    Keep and return the highest result, even if all are negative.`},walkthrough:`Taking one scores 2 and leaves the opponent ahead by 4, giving −2.
Taking two scores 3 and leaves a reply of 1, giving 2. Choose the second move.`,pythonWalkthrough:`Taking one scores 2 and leaves the opponent ahead by 4, giving −2.
Taking two scores 3 and leaves a reply of 1, giving 2. Choose the second move.`,explanation:"Caching this difference at each suffix avoids separate tables for the two players.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"Number of available moves."},example:`moves = [[2, 4], [3, 1]]
Output = 2`}],n=[{args:[[[2,4],[3,1]]],want:2},{args:[[[-2,3],[-4,0]]],want:-4}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
