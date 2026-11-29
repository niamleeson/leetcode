const e=`Using the interval scores you just calculated, return one sequence of left and right picks when both players play optimally.

Return one move per prize using "left" or "right". Either player chooses left when the two moves are equally good.

**Examples**

\`\`\`text
prizes = [1, 5, 2]
Output = ["left", "left", "left"]
\`\`\`

\`\`\`text
prizes = [2, 5]
Output = ["right", "left"]
\`\`\`

\`\`\`text
prizes = []
Output = []
\`\`\``,n=[{title:"Recover optimal moves",intuition:"A move belongs to an optimal play sequence if its guaranteed lead equals the best lead for that interval. The next interval then belongs to the other player.",approach:"Read the saved interval scores to follow optimal left or right decisions for both turns.",hints:["Which end reaches the same lead as the saved interval score?"],code:`function solve(prizes) {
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
    const moves = [];
    let i = 0, j = n - 1;
    while (i <= j) {
        if (i === j || prizes[i] - lead[i + 1][j] === lead[i][j]) {
            moves.push("left");
            i++;
        } else {
            moves.push("right");
            j--;
        }
    }
    return moves;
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
    moves = []
    i, j = 0, n - 1
    while i <= j:
        if i == j or prizes[i] - lead[i + 1][j] == lead[i][j]:
            moves.append("left")
            i += 1
        else:
            moves.append("right")
            j -= 1
    return moves`,englishPseudocode:{javascript:`FUNCTION recover optimal moves
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Starting with the whole row:
        If taking left achieves its saved lead, record a left pick and remove that end
        Otherwise record a right pick and remove that end
        Give the remaining interval to the next player
    Return the recorded picks, choosing left on a tie`,python:`FUNCTION recover optimal moves
    For each single-prize interval, its whole value is the current player's lead
    Visit successively longer intervals:
        For each interval of this length:
            For either end, subtract the opponent's best lead on the remaining interval from its prize
            Save the larger lead
    Starting with the whole row:
        If taking left achieves its saved lead, record a left pick and remove that end
        Otherwise record a right pick and remove that end
        Give the remaining interval to the next player
    Return the recorded picks, choosing left on a tie`},walkthrough:`For [1,5,2], single leads are 1,5,2.
Pair leads are 4 and 3; the full lead is −2 from either end.
Pick left on the tie (1).
On [5,2], left gives 3 and right gives −3; pick left (5).
The final 2 is the sole prize, labeled left.
Return ["left","left","left"].`,pythonWalkthrough:`For [1,5,2], single leads are 1,5,2.
Pair leads are 4 and 3; the full lead is −2 from either end.
Pick left on the tie (1).
On [5,2], left gives 3 and right gives −3; pick left (5).
The final 2 is the sole prize, labeled left.
Return ["left","left","left"].`,explanation:"Both players use the same best-lead rule once the interval and current perspective change.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"number of prizes"},example:`prizes = [1, 5, 2]
Output = ["left", "left", "left"]`}],t=[{args:[[1,5,2]],want:["left","left","left"]},{args:[[2,5]],want:["right","left"]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
