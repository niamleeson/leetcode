const t=`A taxi can move one block horizontally or vertically. Return the shortest distance between two [x, y] intersections. Coordinates are integers from −100 to 100.

**Examples**

\`\`\`text
a = [-2, 1]
b = [3, -1]
Output = 7
\`\`\`

\`\`\`text
a = [0, 0]
b = [0, 0]
Output = 0
\`\`\``,e=[{title:"Count blocks on a grid",intuition:"Horizontal and vertical movement each close only one gap.",approach:"Measure the horizontal separation and the vertical separation, then add them.",hints:["What two distances must every valid route cover?"],code:`function solve(a, b) {
    return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}`,pythonCode:`def solve(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])`,englishPseudocode:{javascript:`FUNCTION count blocks on a grid
    Measure the horizontal gap, then the vertical gap
    Return the number of blocks needed to close both`,python:`FUNCTION count blocks on a grid
    Measure the horizontal gap, then the vertical gap
    Return the number of blocks needed to close both`},walkthrough:`From [−2, 1] to [3, −1], the horizontal gap is 5.
The vertical gap is 2. Walking both gaps takes 7 blocks.
Return 7.`,pythonWalkthrough:`From [−2, 1] to [3, −1], the horizontal gap is 5.
The vertical gap is 2. Walking both gaps takes 7 blocks.
Return 7.`,explanation:"Every move closes at most one gap by one unit. Closing both gaps along a direct route attains this lower bound.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [-2, 1]
b = [3, -1]
Output = 7`}],n=[{args:[[-2,1],[3,-1]],want:7},{args:[[0,0],[0,0]],want:0},{args:[[0,1],[0,4]],want:3}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
