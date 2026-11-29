const e=`Scores are already ordered highest first. Given the previous score, its dense rank, and the next score, return the next dense rank. Equal scores share a rank. A lower score takes the next rank.

**Examples**

\`\`\`text
previous = 12
rank = 1
score = 12
Output = 1
\`\`\`

\`\`\`text
previous = 12
rank = 1
score = 8
Output = 2
\`\`\``,n=[{title:"Decide the next dense rank",intuition:"Dense ranks count different scores seen so far.",approach:"If the new score ties the previous one, keep its rank. Otherwise return the following rank.",hints:["A tie adds no new score level."],code:`function solve(previous, rank, score) {
    if (score === previous) return rank;
    return rank + 1;
}`,pythonCode:`def solve(previous, rank, score):
    if score == previous:
        return rank
    return rank + 1`,englishPseudocode:{javascript:`FUNCTION Decide the next dense rank with previous, rank, score
    If the new score ties the previous one, keep its rank.
    Otherwise return the following rank.`,python:`FUNCTION Decide the next dense rank with previous, rank, score
    If the new score ties the previous one, keep its rank.
    Otherwise return the following rank.`},walkthrough:`1. The previous score is 12 with rank 1.
2. The next score is also 12, so both share rank 1.`,pythonWalkthrough:`1. The previous score is 12 with rank 1.
2. The next score is also 12, so both share rank 1.`,explanation:"This is the transition used by SQL DENSE_RANK when rows are ordered by descending score.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`previous = 12
rank = 1
score = 12
Output = 1`}],r=[{args:[12,1,12],want:1},{args:[12,1,8],want:2},{args:[7,3,4],want:4}],s={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,s as default,e as descriptionMarkdown,n as solutions};
