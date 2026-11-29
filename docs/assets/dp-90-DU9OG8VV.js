const e=`Two routes reach the square above a destination and one reaches the square to its left. Return the total number of routes into the destination.

above and left are the known counts of routes reaching the two predecessor squares.

**Examples**

\`\`\`text
above = 2
left = 1
Output = 3
\`\`\`

\`\`\`text
above = 0
left = 4
Output = 4
\`\`\``,t=[{title:"Fill one destination",intuition:"The last move uniquely identifies a route as entering from above or from the left. The two groups cannot overlap.",approach:"Add the arrivals from the two predecessor squares.",hints:["Can a route make both a down move and a right move as its final move?"],code:`function solve(above, left) {
    return above + left;
}`,pythonCode:`def solve(above, left):
    return above + left`,englishPseudocode:{javascript:`FUNCTION count arrivals at one square
    Count all routes whose final move was down
    Add all routes whose final move was right
    Return the combined count`,python:`FUNCTION count arrivals at one square
    Count all routes whose final move was down
    Add all routes whose final move was right
    Return the combined count`},walkthrough:`1. Two routes enter from above.
2. One different route enters from the left.
3. Add the two groups and return 3.`,pythonWalkthrough:`1. Two routes enter from above.
2. One different route enters from the left.
3. Add the two groups and return 3.`,explanation:"Each completed route has a unique final move. Counting by that final move covers every possible arrival exactly once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`above = 2
left = 1
Output = 3`}],o=[{args:[2,1],want:3},{args:[0,4],want:4}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
