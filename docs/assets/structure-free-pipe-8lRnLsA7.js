const e=`A pipe can carry capacity units of water and already carries used units. Return how many more units it can accept. Both values are whole numbers and used is between zero and capacity.

**Examples**

\`\`\`text
capacity = 7
used = 3
Output = 4
\`\`\`

\`\`\`text
capacity = 4
used = 4
Output = 0
\`\`\``,t=[{title:"Find the free space in one pipe",intuition:"The occupied and available parts together fill the pipe.",hints:["Which part of the capacity has already been claimed?"],approach:"Remove the occupied amount from the capacity.",explanation:"That unused amount is called the residual capacity of the forward edge.",code:`function solve(capacity, used) {
    return capacity - used;
}`,pythonCode:`def solve(capacity, used):
    return capacity - used`,englishPseudocode:{javascript:`FUNCTION find the free space in one pipe
    Return the unused part of the pipe capacity.`,python:`FUNCTION find the free space in one pipe
    Return the unused part of the pipe capacity.`},walkthrough:`Capacity is 7.
Three units already flow through the pipe.
Four more units fit, so return 4.`,pythonWalkthrough:`Capacity is 7.
Three units already flow through the pipe.
Four more units fit, so return 4.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`capacity = 7
used = 3
Output = 4`}],a=[{args:[7,3],want:4},{args:[4,4],want:0},{args:[0,0],want:0}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
