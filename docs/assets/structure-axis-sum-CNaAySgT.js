const n=`You stand at a nonnegative row and column. A valid move either increases one coordinate by one or decreases one coordinate by one. Given its direction as "up", "down", "left", or "right", return the sum of the coordinates after that move. The supplied move stays on the grid.

**Examples**

\`\`\`text
row = 2
col = 4
move = "down"
Output = 7
\`\`\`

\`\`\`text
row = 2
col = 4
move = "left"
Output = 5
\`\`\``,e=[{title:"Track one change in grid distance",intuition:"A single axis changes per move, so the coordinate sum gains or loses exactly one.",hints:["Which directions increase a row or column index?"],approach:"Start with row plus column. Add one for down or right and subtract one for up or left.",explanation:"This scalar quantity captures a movement restriction that both coordinates share.",code:`function solve(row, col, move) {
    const distance = row + col;
    if (move === "down" || move === "right") return distance + 1;
    return distance - 1;
}`,pythonCode:`def solve(row, col, move):
    distance = row + col
    if move in ("down", "right"):
        return distance + 1
    return distance - 1`,englishPseudocode:{javascript:`FUNCTION track one change in grid distance
    Start with the sum of the current coordinates.
    For a step outward, return the sum increased by one.
    For a step inward, return the sum decreased by one.`,python:`FUNCTION track one change in grid distance
    Start with the sum of the current coordinates.
    For a step outward, return the sum increased by one.
    For a step inward, return the sum decreased by one.`},walkthrough:`At row 2 and column 4, the coordinate sum is 6.
Moving down changes the row to 3. Return 7.`,pythonWalkthrough:`At row 2 and column 4, the coordinate sum is 6.
Moving down changes the row to 3. Return 7.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 2
col = 4
move = "down"
Output = 7`}],t=[{args:[2,4,"down"],want:7},{args:[2,4,"left"],want:5},{args:[0,0,"right"],want:1}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
