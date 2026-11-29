const e=`On any short row of prizes, reuse answers for intervals reached through different move orders. Return whether the starting player can win or tie.

prizes is the row of box values. A tie counts as a success for the starting player.

**Examples**

\`\`\`text
prizes = [1, 5, 2]
Output = false
\`\`\`

\`\`\`text
prizes = [5, 5]
Output = true
\`\`\`

\`\`\`text
prizes = []
Output = true
\`\`\``,n=[{title:"Predict the winner",intuition:"Each player at a given interval has the same two choices regardless of how that interval was reached. Nonnegative lead includes a tie.",approach:"Save the best lead for each remaining interval and check the initial lead.",hints:["How does the current player's lead change perspective after one pick?"],code:`function solve(prizes) {
    const n = prizes.length;
    const lead = Array.from({length: n}, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) lead[i][i] = prizes[i];
    for (let size = 2; size <= n; size++) {
        for (let i = 0; i + size <= n; i++) {
            const j = i + size - 1;
            const left = prizes[i] - lead[i + 1][j];
            const right = prizes[j] - lead[i][j - 1];
            lead[i][j] = Math.max(left, right);
        }
    }
    return n === 0 || lead[0][n - 1] >= 0;
}`,pythonCode:`def solve(prizes):
    n = len(prizes)
    lead = [[0] * n for _ in range(n)]
    for i, prize in enumerate(prizes):
        lead[i][i] = prize
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            left = prizes[i] - lead[i + 1][j]
            right = prizes[j] - lead[i][j - 1]
            lead[i][j] = max(left, right)
    return n == 0 or lead[0][n - 1] >= 0`,englishPseudocode:{javascript:`FUNCTION predict the winner
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Return true for a tie or a positive starting lead, including an empty game`,python:`FUNCTION predict the winner
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Return true for a tie or a positive starting lead, including an empty game`},walkthrough:`For [1,5,2], single-prize leads are 1,5,2.
Pair [1,5] gives 4; [5,2] gives 3.
On the full row the two choices give 1 − 3 = −2 and 2 − 4 = −2.
The first player falls behind, so return false.`,pythonWalkthrough:`For [1,5,2], single-prize leads are 1,5,2.
Pair [1,5] gives 4; [5,2] gives 3.
On the full row the two choices give 1 − 3 = −2 and 2 − 4 = −2.
The first player falls behind, so return false.`,explanation:"The sign at the full interval settles whether the starting player wins, ties or loses.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"number of prizes"},example:`prizes = [1, 5, 2]
Output = false`}],t=[{args:[[1,5,2]],want:!1},{args:[[5,5]],want:!0},{args:[[]],want:!0}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
