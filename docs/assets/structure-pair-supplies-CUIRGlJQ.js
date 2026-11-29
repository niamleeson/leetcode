const e=`Each complete pair needs one red tile and one blue tile. Given nonnegative counts x and y, return the maximum number of complete pairs.

**Examples**

\`\`\`text
x = 5
y = 2
Output = 2
\`\`\`

\`\`\`text
x = 0
y = 7
Output = 0
\`\`\``,t=[{title:"Make pairs from two tile supplies",intuition:"Every pair uses one from each supply. The smaller pile runs out first.",hints:["Can a leftover red tile form another pair by itself?"],approach:"Use the smaller supply as the pair count.",explanation:"Alternating constructions start with pairs and then ask whether one unused tile may occupy an endpoint.",code:`function solve(x, y) {
    return Math.min(x, y);
}`,pythonCode:`def solve(x, y):
    return min(x, y)`,englishPseudocode:{javascript:`FUNCTION make pairs from two tile supplies
    Return the number of tiles in the smaller pile as the complete pair count.`,python:`FUNCTION make pairs from two tile supplies
    Return the number of tiles in the smaller pile as the complete pair count.`},walkthrough:`With five red and two blue tiles, make two pairs.
Three red tiles remain but no blue tile can join them. Return 2.`,pythonWalkthrough:`With five red and two blue tiles, make two pairs.
Three red tiles remain but no blue tile can join them. Return 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 5
y = 2
Output = 2`}],n=[{args:[5,2],want:2},{args:[0,7],want:0},{args:[3,3],want:3}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
