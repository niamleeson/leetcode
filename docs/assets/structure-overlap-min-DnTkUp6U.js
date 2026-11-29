const e=`Two ranges together cover a query and may overlap. Given their minimum values, return the minimum of the full query.

**Examples**

\`\`\`text
leftMin = 5
rightMin = 2
Output = 2
\`\`\`

\`\`\`text
leftMin = 3
rightMin = 3
Output = 3
\`\`\``,n=[{title:"Take the smaller of overlapping range minima",intuition:"Repeating a shared value cannot change which value is smallest.",hints:["Does seeing the same minimum twice change its value?"],approach:"Compare the two supplied minima.",explanation:"This merge works for minimum even if the ranges overlap.",code:`function solve(leftMin, rightMin) {
    return Math.min(leftMin, rightMin);
}`,pythonCode:`def solve(left_min, right_min):
    return min(left_min, right_min)`,englishPseudocode:{javascript:`FUNCTION take the smaller of overlapping range minima
    Return the smaller of the two saved range minima.`,python:`FUNCTION take the smaller of overlapping range minima
    Return the smaller of the two saved range minima.`},walkthrough:`The left range has minimum 5.
The right range has minimum 2.
Every query position belongs to at least one range. Return 2.`,pythonWalkthrough:`The left range has minimum 5.
The right range has minimum 2.
Every query position belongs to at least one range. Return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`leftMin = 5
rightMin = 2
Output = 2`}],t=[{args:[5,2],want:2},{args:[3,3],want:3},{args:[-2,8],want:-2}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
