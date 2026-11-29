const e=`Three unshared positions x < y < z contain stones on the integer number line. Return the numbers of vacant positions between the first and middle stones and between the middle and last stones.

**Examples**

\`\`\`text
x = 2
y = 4
z = 9
Output = [1, 4]
\`\`\`

\`\`\`text
x = 3
y = 4
z = 5
Output = [0, 0]
\`\`\``,n=[{title:"Count the holes between three stones",intuition:"A gap between two occupied positions excludes both endpoints.",hints:["How many empty positions lie between neighboring integers?"],approach:"Subtract the adjacent coordinates and exclude an occupied endpoint from each distance.",explanation:"These two gaps describe the parts of the span that a move could fill.",code:`function solve(x, y, z) {
    return [y - x - 1, z - y - 1];
}`,pythonCode:`def solve(x, y, z):
    return [y - x - 1, z - y - 1]`,englishPseudocode:{javascript:`FUNCTION count the holes between three stones
    Count the empty integer positions strictly inside the first gap.
    Do the same for the second gap.
    Return the two hole counts.`,python:`FUNCTION count the holes between three stones
    Count the empty integer positions strictly inside the first gap.
    Do the same for the second gap.
    Return the two hole counts.`},walkthrough:`Positions 2 and 4 enclose only 3, giving one hole.
Positions 4 and 9 enclose 5, 6, 7, and 8, giving four. Return [1, 4].`,pythonWalkthrough:`Positions 2 and 4 enclose only 3, giving one hole.
Positions 4 and 9 enclose 5, 6, 7, and 8, giving four. Return [1, 4].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 2
y = 4
z = 9
Output = [1, 4]`}],t=[{args:[2,4,9],want:[1,4]},{args:[3,4,5],want:[0,0]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
