const e=`Three people remain. Grouping A with B earns 4 and leaves a remainder worth 0. Grouping A alone earns 0 and leaves a remainder worth 6. Which of these two choices is better?

Supply two aligned, nonempty lists of candidate group scores and their remaining scores. Return [zero-based winning index, best total], keeping the first candidate on a tie.

**Examples**

\`\`\`text
group_scores = [4, 0]
remainder_scores = [0, 6]
Output = [1, 6]
\`\`\`

\`\`\`text
group_scores = [3]
remainder_scores = [7]
Output = [0, 10]
\`\`\`

\`\`\`text
group_scores = [1, 4]
remainder_scores = [3, 0]
Output = [0, 4]
\`\`\``,n=[{title:"Choose the first group",intuition:"A group’s own score and the best score still available come from disjoint people and can be added.",approach:"Add each group score to its aligned remainder score and choose the maximum.",hints:["What is left to earn after forming this group?"],code:`function solve(groupScores, remainderScores) {
    let choice = 0;
    let best = groupScores[0] + remainderScores[0];
    for (let i = 1; i < groupScores.length; i++) {
        const total = groupScores[i] + remainderScores[i];
        if (total > best) {
            best = total;
            choice = i;
        }
    }
    return [choice, best];
}`,pythonCode:`def solve(group_scores, remainder_scores):
    choice = 0
    best = group_scores[0] + remainder_scores[0]
    for i in range(1, len(group_scores)):
        total = group_scores[i] + remainder_scores[i]
        if total > best:
            best = total
            choice = i
    return [choice, best]`,englishPseudocode:{javascript:`FUNCTION choose the best first group
    Save the first candidate and its combined score
    For every other candidate:
        Add the group score to the best remainder score
        When this beats the record, save both the group position and its total
    Return the winning position and combined score`,python:`FUNCTION choose the best first group
    Save the first candidate and its combined score
    For every other candidate:
        Add the group score to the best remainder score
        When this beats the record, save both the group position and its total
    Return the winning position and combined score`},walkthrough:`Candidate 0, A with B, gives 4 + 0 = 4. Remember position 0.
Candidate 1, A alone, leaves a higher-scoring remainder: 0 + 6 = 6.
This total beats 4, so keep position 1 and return [1, 6].`,pythonWalkthrough:`Candidate 0, A with B, gives 4 + 0 = 4. Remember position 0.
Candidate 1, A alone, leaves a higher-scoring remainder: 0 + 6 = 6.
This total beats 4, so keep position 1 and return [1, 6].`,explanation:"A smaller immediate score can lead to a larger total because of the group it leaves available.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of candidate groups."},example:`group_scores = [4, 0]
remainder_scores = [0, 6]
Output = [1, 6]`}],o=[{args:[[4,0],[0,6]],want:[1,6]},{args:[[3],[7]],want:[0,10]},{args:[[1,4],[3,0]],want:[0,4]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
