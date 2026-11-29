const t=`Return the sum of the last three using the previous total, the departing 2 and the incoming 4.

**Examples**

\`\`\`text
total = 10
outgoing = 2
incoming = 4
Output = 12
\`\`\`

\`\`\`text
total = 3
outgoing = 3
incoming = 1
Output = 1
\`\`\``,n=[{title:"Move the sum one place",intuition:"Only the departing entry and the arriving entry differ between neighboring windows.",approach:"Subtract the leaving count from the previous total and add the arriving count.",hints:["Which entry belongs to both adjacent windows?"],code:`function solve(total, outgoing, incoming) {
    return (total - outgoing) + incoming;
}`,pythonCode:`def solve(total, outgoing, incoming):
    return total - outgoing + incoming`,englishPseudocode:{javascript:`FUNCTION shift a sum one place
    Remove the contribution that just left
    Include the new contribution and return the updated total`,python:`FUNCTION shift a sum one place
    Remove the contribution that just left
    Include the new contribution and return the updated total`},walkthrough:`The previous total is 10.
Remove 2 to leave 8.
Add the incoming 4 and return 12.`,pythonWalkthrough:`The previous total is 10.
Remove 2 to leave 8.
Add the incoming 4 and return 12.`,explanation:"The overlap has already been counted in the prior sum, so only the two changed entries matter.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 10
outgoing = 2
incoming = 4
Output = 12`}],e=[{args:[10,2,4],want:12},{args:[3,3,1],want:1}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
