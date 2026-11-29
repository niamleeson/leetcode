const t=`Every box weighs weight whole units. Return how many whole boxes can fit within the nonnegative limit. Weight is positive.

**Examples**

\`\`\`text
limit = 10
weight = 3
Output = 3
\`\`\`

\`\`\`text
limit = 0
weight = 4
Output = 0
\`\`\``,e=[{title:"Fit equal boxes below a weight limit",intuition:"Any leftover weight smaller than one box stays unused.",hints:["If three boxes fit and the leftover is one unit, does a fourth box of weight three fit?"],approach:"Count complete groups of one box weight.",explanation:"Integer division counts complete identical items.",code:`function solve(limit, weight) {
    return Math.floor(limit / weight);
}`,pythonCode:`def solve(limit, weight):
    return limit // weight`,englishPseudocode:{javascript:`FUNCTION fit equal boxes below a weight limit
    Return the number of complete box weights that fit inside the limit.`,python:`FUNCTION fit equal boxes below a weight limit
    Return the number of complete box weights that fit inside the limit.`},walkthrough:`Ten units can hold three boxes of weight 3.
They use 9 units. The remaining unit cannot fit a fourth box. Return 3.`,pythonWalkthrough:`Ten units can hold three boxes of weight 3.
They use 9 units. The remaining unit cannot fit a fourth box. Return 3.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`limit = 10
weight = 3
Output = 3`}],i=[{args:[10,3],want:3},{args:[0,4],want:0},{args:[8,4],want:2}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
