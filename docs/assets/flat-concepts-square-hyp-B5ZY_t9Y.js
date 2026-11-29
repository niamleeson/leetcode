const e=`For two integer points [x, y], return their squared Euclidean distance. Coordinates are between −100 and 100.

**Examples**

\`\`\`text
a = [1, 1]
b = [4, 5]
Output = 25
\`\`\`

\`\`\`text
a = [1, -1]
b = [1, -1]
Output = 0
\`\`\``,t=[{title:"Combine the squared horizontal and vertical gaps",intuition:"The right triangle between the points has the horizontal and vertical gaps as its legs.",hints:["Do you add the two gaps before or after squaring each one?"],approach:"Apply the squared-distance formula to both coordinates.",code:`function solve(a, b) {
    const dx = a[0] - b[0];
    const dy = a[1] - b[1];
    return dx * dx + dy * dy;
}`,pythonCode:`def solve(a, b):
    dx = a[0] - b[0]
    dy = a[1] - b[1]
    return dx * dx + dy * dy`,walkthrough:`From [1, 1] to [4, 5] the gaps have sizes 3 and 4.
Their squares are 9 and 16. Add them to return 25.`,pythonWalkthrough:`From [1, 1] to [4, 5] the gaps have sizes 3 and 4.
Their squares are 9 and 16. Add them to return 25.`,explanation:"The squared Euclidean distance ranks straight-line distances in the same order without using a square root.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION combine the squared horizontal and vertical gaps
    Find each coordinate difference separately
    Square each difference
    Return the sum of the two squares`,python:`FUNCTION combine the squared horizontal and vertical gaps
    Find each coordinate difference separately
    Square each difference
    Return the sum of the two squares`},example:`a = [1, 1]
b = [4, 5]
Output = 25`}],a=[{args:[[1,1],[4,5]],want:25},{args:[[1,-1],[1,-1]],want:0},{args:[[-1,0],[2,0]],want:9}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
