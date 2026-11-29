const e=`A child must get at least left candies to satisfy the neighbor on the left and at least right candies to satisfy the neighbor on the right. Return the minimum that meets both requirements.

**Examples**

\`\`\`text
left = 3
right = 2
Output = 3
\`\`\`

\`\`\`text
left = 1
right = 4
Output = 4
\`\`\``,t=[{title:"Meet both candy requirements",intuition:"Both directions place a lower bound on the same count.",approach:"Compare the two required amounts. Return the larger minimum.",hints:["Two lower bounds combine by taking the stricter one."],code:`function solve(left, right) {
    return Math.max(left, right);
}`,pythonCode:`def solve(left, right):
    return max(left, right)`,englishPseudocode:{javascript:`FUNCTION Meet both candy requirements
    Compare the two required amounts.
    Return the larger minimum.`,python:`FUNCTION Meet both candy requirements
    Compare the two required amounts.
    Return the larger minimum.`},walkthrough:`The left neighbor requires three candies here.
The right requires two. Three satisfies both.`,pythonWalkthrough:`The left neighbor requires three candies here.
The right requires two. Three satisfies both.`,explanation:"Assigning the maximum at each child meets both neighbor comparisons with the least possible total.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 3
right = 2
Output = 3`}],n=[{args:[3,2],want:3},{args:[1,4],want:4}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
