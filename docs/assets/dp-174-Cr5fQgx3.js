const t=`A job pays 5. Skipping it gives 9, and its first compatible successor can earn 6. Return the better amount and whether to take the job.

pay is today’s job payment, skip is the best total after skipping, and after is the best compatible continuation. Prefer skipping on a tie.

**Examples**

\`\`\`text
pay = 5
skip = 9
after = 6
Output = [11, true]
\`\`\`

\`\`\`text
pay = 2
skip = 8
after = 6
Output = [8, false]
\`\`\``,e=[{title:"Make one scheduling decision",intuition:"Taking the job earns its own payment and preserves every compatible later opportunity. Skipping already has a complete alternative total.",approach:"Compare the payoff for skipping with the current payment plus the best compatible continuation.",hints:["What money can the chosen job still earn after it ends?"],code:`function solve(pay, skip, after) {
    const take = pay + after;
    if (take > skip) return [take, true];
    return [skip, false];
}`,pythonCode:`def solve(pay, skip, after):
    take = pay + after
    if take > skip:
        return [take, True]
    return [skip, False]`,englishPseudocode:{javascript:`FUNCTION make one scheduling decision
    Add this job’s payment to the earnings after it finishes
    If this beats skipping, return that total and choose the job
    Otherwise return the skip total and leave the job out`,python:`FUNCTION make one scheduling decision
    Add this job’s payment to the earnings after it finishes
    If this beats skipping, return that total and choose the job
    Otherwise return the skip total and leave the job out`},walkthrough:`Taking earns 5 + 6 = 11.
Skipping earns 9.
Return [11, true].`,pythonWalkthrough:`Taking earns 5 + 6 = 11.
Skipping earns 9.
Return [11, true].`,explanation:"A worthwhile continuation may make a smaller individual job part of the better schedule.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`pay = 5
skip = 9
after = 6
Output = [11, true]`}],n=[{args:[5,9,6],want:[11,!0]},{args:[2,8,6],want:[8,!1]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
