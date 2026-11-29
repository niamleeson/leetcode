const e=`On the two-by-two board, block the upper-right square. Set its count to zero and recalculate the destination. Also try blocking the start.

Use a nonempty rectangular boolean grid. A true cell is blocked; moves go right or down.

**Examples**

\`\`\`text
blocked = [[false, true], [false, false]]
Output = 1
\`\`\`

\`\`\`text
blocked = [[true, false], [false, false]]
Output = 0
\`\`\`

\`\`\`text
blocked = [[false]]
Output = 1
\`\`\``,t=[{title:"Block one square",intuition:"A blocked square contributes zero routes to later squares. Check the obstacle before giving the start its one empty route.",approach:"Fill an initially empty table in row order. Leave obstacles at zero and add only existing neighbor counts.",hints:["Check the start for an obstacle before initializing its count."],code:`function solve(blocked) {
    let rows = blocked.length;
    let cols = blocked[0].length;
    let dp = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (blocked[r][c]) {
                continue;
            }
            if (r === 0 && c === 0) {
                dp[r][c] = 1;
            }
            if (r > 0) {
                dp[r][c] += dp[r - 1][c];
            }
            if (c > 0) {
                dp[r][c] += dp[r][c - 1];
            }
        }
    }
    return dp.at(-1).at(-1);
}`,pythonCode:`def solve(blocked):
    rows = len(blocked)
    cols = len(blocked[0])
    dp = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if blocked[r][c]:
                continue
            if r == 0 and c == 0:
                dp[r][c] = 1
            if r > 0:
                dp[r][c] += dp[r-1][c]
            if c > 0:
                dp[r][c] += dp[r][c-1]
    return dp[-1][-1]`,englishPseudocode:{javascript:`FUNCTION count grid routes past blocked squares
    Start every square with zero routes
    Visit the squares row by row:
        Leave a blocked square at zero
        Give an open start one route
        Add routes from each existing upper and left neighbor
    Return the destination count`,python:`FUNCTION count grid routes past blocked squares
    Start every square with zero routes
    Visit the squares row by row:
        Leave a blocked square at zero
        Give an open start one route
        Add routes from each existing upper and left neighbor
    Return the destination count`},walkthrough:`1. The start is open, so (0,0) receives 1.
2. The upper-right square is blocked and stays 0.
3. The lower-left square receives 1 from above.
4. The destination receives 0 from above and 1 from the left. Return 1.`,pythonWalkthrough:`1. The start is open, so (0,0) receives 1.
2. The upper-right square is blocked and stays 0.
3. The lower-left square receives 1 from above.
4. The destination receives 0 from above and 1 from the left. Return 1.`,explanation:"An open square downstream of an obstacle may still have routes from its other neighbor. Clearing the obstacle’s count handles that without special cases elsewhere.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`blocked = [[false, true], [false, false]]
Output = 1`}],n=[{args:[[[!1,!0],[!1,!1]]],want:1},{args:[[[!0,!1],[!1,!1]]],want:0},{args:[[[!1]]],want:1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
