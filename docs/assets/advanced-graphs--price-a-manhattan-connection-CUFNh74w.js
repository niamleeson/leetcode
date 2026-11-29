const n=`Two grid points each contain [x,y]. Return the length of a shortest route using horizontal and vertical moves only.

**Examples**

\`\`\`text
a = [1, 5]
b = [4, 1]
Output = 7
\`\`\`

\`\`\`text
a = [2, 2]
b = [2, 2]
Output = 0
\`\`\``,t=[{title:"Price a Manhattan connection",intuition:"Horizontal and vertical distances must both be covered and can be traveled independently.",approach:"Add the absolute change in each coordinate.",hints:["Which movements can change the x coordinate?"],code:`function solve(a, b) {
    return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}`,pythonCode:`def solve(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])`,englishPseudocode:{javascript:`FUNCTION price a Manhattan connection
    Count the required horizontal steps
    Count the required vertical steps
    Return the sum of both distances`,python:`FUNCTION price a Manhattan connection
    Count the required horizontal steps
    Count the required vertical steps
    Return the sum of both distances`},walkthrough:`Points [1,5] and [4,1] need 3 horizontal steps and 4 vertical steps.
Return 7.`,pythonWalkthrough:`Points [1,5] and [4,1] need 3 horizontal steps and 4 vertical steps.
Return 7.`,explanation:"A point-connection problem uses this distance as the edge weight between two points.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [1, 5]
b = [4, 1]
Output = 7`}],e=[{args:[[1,5],[4,1]],want:7},{args:[[2,2],[2,2]],want:0}],a={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,a as default,n as descriptionMarkdown,t as solutions};
