const t=`A shelf has slots spaces, one box per space. Every box weighs weight units. Return the most boxes it can hold under weight limit limit. Slots and limit are nonnegative integers and weight is positive.

**Examples**

\`\`\`text
slots = 3
weight = 2
limit = 20
Output = 3
\`\`\`

\`\`\`text
slots = 9
weight = 4
limit = 11
Output = 2
\`\`\``,e=[{title:"Respect both the slot and weight limits",intuition:"Each restriction gives an upper bound. Loading up to the smaller bound satisfies both.",hints:["Which limit runs out first?"],approach:"Find the weight-limited count, then choose the smaller of that count and the number of slots.",explanation:"This is a tight bound because the boxes are identical and any chosen box fits any slot.",code:`function solve(slots, weight, limit) {
    const byWeight = Math.floor(limit / weight);
    return Math.min(slots, byWeight);
}`,pythonCode:`def solve(slots, weight, limit):
    by_weight = limit // weight
    return min(slots, by_weight)`,englishPseudocode:{javascript:`FUNCTION respect both the slot and weight limits
    Count the boxes the weight allowance could support.
    Return that count capped by the number of physical spaces.`,python:`FUNCTION respect both the slot and weight limits
    Count the boxes the weight allowance could support.
    Return that count capped by the number of physical spaces.`},walkthrough:`Three spaces remain, and weight 20 would allow ten boxes weighing 2.
Only three slots exist. Return 3.`,pythonWalkthrough:`Three spaces remain, and weight 20 would allow ten boxes weighing 2.
Only three slots exist. Return 3.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slots = 3
weight = 2
limit = 20
Output = 3`}],n=[{args:[3,2,20],want:3},{args:[9,4,11],want:2},{args:[0,1,8],want:0}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
