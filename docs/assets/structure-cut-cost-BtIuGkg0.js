const t=`A log has integer length total. Cut it into two positive pieces by cutting at cut, a whole number strictly between zero and total. The cost equals the product of the resulting lengths. Return that cost.

**Examples**

\`\`\`text
total = 9
cut = 2
Output = 14
\`\`\`

\`\`\`text
total = 8
cut = 4
Output = 16
\`\`\``,e=[{title:"Price a single split",intuition:"Specifying one piece fixes the other because their lengths add to the original log length.",hints:["What length remains after the first piece is removed?"],approach:"Find the remaining length and multiply the two lengths.",explanation:"This prices one candidate before choosing among feasible cuts.",code:`function solve(total, cut) {
    return cut * (total - cut);
}`,pythonCode:`def solve(total, cut):
    return cut * (total - cut)`,englishPseudocode:{javascript:`FUNCTION price a single split
    Find the second piece from the total and first piece.
    Return the product of their lengths.`,python:`FUNCTION price a single split
    Find the second piece from the total and first piece.
    Return the product of their lengths.`},walkthrough:`A length-9 log cut at 2 leaves 7.
The price is 2 times 7. Return 14.`,pythonWalkthrough:`A length-9 log cut at 2 leaves 7.
The price is 2 times 7. Return 14.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 9
cut = 2
Output = 14`}],n=[{args:[9,2],want:14},{args:[8,4],want:16}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
