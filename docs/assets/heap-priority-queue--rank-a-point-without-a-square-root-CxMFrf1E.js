const e=`A point has integer coordinates x and y. Return its squared Euclidean distance from the origin.

**Examples**

\`\`\`text
x = -3
y = 4
Output = 25
\`\`\`

\`\`\`text
x = 0
y = 0
Output = 0
\`\`\``,t=[{title:"Rank a point without a square root",intuition:"Distances are nonnegative, and squaring preserves their order.",approach:"Use the sum of squared coordinates as the heap priority.",hints:["The actual distance is unnecessary when comparing which point is closer."],code:`function solve(x, y) {
    return (x * x) + (y * y);
}`,pythonCode:`def solve(x, y):
    return x*x + y*y`,englishPseudocode:{javascript:`FUNCTION score one point by distance
    Square its horizontal displacement
    Square its vertical displacement
    Add both contributions and return the score`,python:`FUNCTION score one point by distance
    Square its horizontal displacement
    Square its vertical displacement
    Add both contributions and return the score`},walkthrough:`1. For (−3,4), the horizontal square is 9 and the vertical square is 16.
2. Together the squared distance is 25.
3. Return 25.`,pythonWalkthrough:`1. For (−3,4), the horizontal square is 9 and the vertical square is 16.
2. Together the squared distance is 25.
3. Return 25.`,explanation:"To keep k nearest points, expose the farthest retained point so a closer arrival can replace it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = -3
y = 4
Output = 25`}],n=[{args:[-3,4],want:25},{args:[0,0],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
