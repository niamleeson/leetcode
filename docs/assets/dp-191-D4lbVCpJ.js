const e=`A single child offers 6 if taken or 4 if skipped. If its parent is skipped, choose the child's better total. If the parent is taken, choose its legal total.

Return the child’s contribution when the parent is skipped first and when the parent is taken second.

**Examples**

\`\`\`text
childTake = 6
childSkip = 4
Output = [6, 4]
\`\`\`

\`\`\`text
childTake = 2
childSkip = 8
Output = [8, 8]
\`\`\``,t=[{title:"Combine a child's two answers",intuition:"The parent determines which child choices are legal. These values describe the child’s contribution before the parent adds its own value.",approach:"Choose the child’s skip answer beneath a taken parent, and its better answer beneath a skipped parent.",hints:["When the parent is skipped, must the child be taken?"],code:`function solve(childTake, childSkip) {
    return [Math.max(childTake, childSkip), childSkip];
}`,pythonCode:`def solve(childTake, childSkip):
    return [max(childTake, childSkip), childSkip]`,englishPseudocode:{javascript:`FUNCTION combine a child's two answers
    If the parent is skipped, select the higher of the child’s take and skip totals
    If the parent is taken, use only the child’s skip total
    Return the child contributions in that order`,python:`FUNCTION combine a child's two answers
    If the parent is skipped, select the higher of the child’s take and skip totals
    If the parent is taken, use only the child’s skip total
    Return the child contributions in that order`},walkthrough:`Child offers 6 when taken and 4 when skipped.
A skipped parent allows 6.
A taken parent forces 4.
Return [6,4].`,pythonWalkthrough:`Child offers 6 when taken and 4 when skipped.
A skipped parent allows 6.
A taken parent forces 4.
Return [6,4].`,explanation:"These two totals describe all legal choices at that child for either decision made above it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`childTake = 6
childSkip = 4
Output = [6, 4]`}],n=[{args:[6,4],want:[6,4]},{args:[2,8],want:[8,8]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
