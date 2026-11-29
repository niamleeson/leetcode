const e=`Two players alternate taking the leftmost or rightmost prize. Return the greatest final lead the first player can guarantee, allowing a negative answer.

prizes gives box values from left to right. Both players play to maximize their own final score difference.

**Examples**

\`\`\`text
prizes = [2, 8, 1]
Output = -5
\`\`\`

\`\`\`text
prizes = [2, 8]
Output = 6
\`\`\`

\`\`\`text
prizes = []
Output = 0
\`\`\``,n=[{title:"Prize boxes",intuition:"Use the player whose turn is next as the reference for each shorter interval. Taking a box earns its prize but gives the following player the lead saved on the rest.",approach:"Compare each end prize with the best lead the opponent can earn from the remaining row.",hints:["From whose perspective is the answer saved for the remaining row?"],code:`function solve(prizes) {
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
    return n === 0 ? 0 : lead[0][n - 1];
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
    return lead[0][-1] if n else 0`,englishPseudocode:{javascript:`FUNCTION prize boxes
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Return the guaranteed lead for the full row, including a negative answer`,python:`FUNCTION prize boxes
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Return the guaranteed lead for the full row, including a negative answer`},walkthrough:`With [2,8,1], the one-box leads are 2, 8, 1.
For [2,8] the next player can lead by 6; for [8,1] the lead is 7.
Taking left yields 2 − 7 = −5.
Taking right yields 1 − 6 = −5.
Return −5.`,pythonWalkthrough:`With [2,8,1], the one-box leads are 2, 8, 1.
For [2,8] the next player can lead by 6; for [8,1] the lead is 7.
Taking left yields 2 − 7 = −5.
Taking right yields 1 − 6 = −5.
Return −5.`,explanation:"Taking the highest immediate prize can expose an even stronger reply at the next turn.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"number of prizes"},example:`prizes = [2, 8, 1]
Output = -5`}],t=[{args:[[2,8,1]],want:-5},{args:[[2,8]],want:6},{args:[[]],want:0}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
