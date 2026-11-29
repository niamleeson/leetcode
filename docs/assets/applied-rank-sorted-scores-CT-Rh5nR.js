const e="Return the dense rank of each score. The scores are already sorted from highest to lowest. Start at rank 1 and keep ties together. This models a SQL ranking window.\n\n**Examples**\n\n```text\nscores = [8, 8, 6, 2]\nOutput = [1, 1, 2, 3]\n```\n\n```text\nscores = []\nOutput = []\n```",n=[{title:"Assign dense ranks to a leaderboard",intuition:"Apply the tie decision each time the scan reaches a new row.",approach:"Start before the first rank, with no results. For each score in the given order: If it starts a new score group, advance one rank. Record the current rank. Return the recorded ranks.",hints:["Advance one rank only at the first row or when the score changes."],code:`function solve(scores) {
    const ranks = [];
    let rank = 0;
    for (let i = 0; i < scores.length; i++) {
        if (i === 0 || scores[i] !== scores[i - 1]) rank++;
        ranks.push(rank);
    }
    return ranks;
}`,pythonCode:`def solve(scores):
    ranks = []
    rank = 0
    for i, score in enumerate(scores):
        if i == 0 or score != scores[i - 1]:
            rank += 1
        ranks.append(rank)
    return ranks`,englishPseudocode:{javascript:`FUNCTION Assign dense ranks to a leaderboard with scores
    Start before the first rank, with no results.
    For each score in the given order:
        If it starts a new score group, advance one rank.
        Record the current rank.
    Return the recorded ranks.`,python:`FUNCTION Assign dense ranks to a leaderboard with scores
    Start before the first rank, with no results.
    For each score in the given order:
        If it starts a new score group, advance one rank.
        Record the current rank.
    Return the recorded ranks.`},walkthrough:`1. The first 8 begins rank 1. Record 1.
2. Another 8 ties. Record 1 again.
3. The 6 begins rank 2. Record 2.
4. The 2 begins rank 3. Return [1, 1, 2, 3].`,pythonWalkthrough:`1. The first 8 begins rank 1. Record 1.
2. Another 8 ties. Record 1 again.
3. The 6 begins rank 2. Record 2.
4. The 2 begins rank 3. Return [1, 1, 2, 3].`,explanation:"Each change of score starts one distinct group. The equivalent SQL expression is `DENSE_RANK() OVER (ORDER BY score DESC)`.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of scores"},example:`scores = [8, 8, 6, 2]
Output = [1, 1, 2, 3]`}],r=[{args:[[8,8,6,2]],want:[1,1,2,3]},{args:[[]],want:[]},{args:[[4,4]],want:[1,1]}],s={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,s as default,e as descriptionMarkdown,n as solutions};
