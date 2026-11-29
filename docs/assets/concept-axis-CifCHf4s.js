const e=`Two stations on a straight line have integer coordinates a and b. Return their distance in blocks. Coordinates are between −100 and 100.

**Examples**

\`\`\`text
a = -2
b = 3
Output = 5
\`\`\`

\`\`\`text
a = 4
b = 4
Output = 0
\`\`\``,t=[{title:"Measure the gap on one axis",intuition:"Distance is the size of the gap, regardless of which station is farther to the right.",approach:"Subtract the two positions and take the size of the result.",hints:["Would swapping the stations change the distance?"],code:`function solve(a, b) {
    return Math.abs(a - b);
}`,pythonCode:`def solve(a, b):
    return abs(a - b)`,englishPseudocode:{javascript:`FUNCTION measure the gap on one axis
    Find the difference between the two station positions
    Return its size as a nonnegative distance`,python:`FUNCTION measure the gap on one axis
    Find the difference between the two station positions
    Return its size as a nonnegative distance`},walkthrough:`The coordinates are −2 and 3.
From −2 to 0 takes 2 blocks. From 0 to 3 takes 3 more.
Return 5.`,pythonWalkthrough:`The coordinates are −2 and 3.
From −2 to 0 takes 2 blocks. From 0 to 3 takes 3 more.
Return 5.`,explanation:"Reversing the route changes the sign of the difference, so both directions have the same distance.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = -2
b = 3
Output = 5`}],n=[{args:[-2,3],want:5},{args:[4,4],want:0},{args:[2,-4],want:6}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
