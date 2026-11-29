const e=`Start with a three-by-three empty grid and fill counts from the top left. Return the bottom-right count, six.

rows and cols are positive. Begin at the upper left and move only one square right or down.

**Examples**

\`\`\`text
rows = 3
cols = 3
Output = 6
\`\`\`

\`\`\`text
rows = 1
cols = 3
Output = 1
\`\`\`

\`\`\`text
rows = 2
cols = 2
Output = 2
\`\`\``,t=[{title:"Count routes to every square",intuition:"Top and left border squares each have one forced route. Fill interior squares after their two predecessors.",approach:"Seed the borders with one, then fill each interior count using the preceding row and current row.",hints:["Which two counts must already be available when you fill an interior cell?"],code:`function solve(rows, cols) {
    let dp = Array.from({ length: rows }, () => Array(cols).fill(1));
    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
        }
    }
    return dp.at(-1).at(-1);
}`,pythonCode:`def solve(rows, cols):
    dp = [[1] * cols for _ in range(rows)]
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = dp[r-1][c] + dp[r][c-1]
    return dp[-1][-1]`,englishPseudocode:{javascript:`FUNCTION count grid routes
    Give every border square its one route
    For each row after the first:
        For each column after the first:
            Add the route counts from above and the left
    Return the destination count`,python:`FUNCTION count grid routes
    Give every border square its one route
    For each row after the first:
        For each column after the first:
            Add the route counts from above and the left
    Return the destination count`},walkthrough:`1. Initialize the borders to 1, so the first row is [1, 1, 1].
2. In row 1 the interior counts are 1+1=2 and 1+2=3.
3. In row 2 they are 2+1=3 and 3+3=6.
4. Return 6.`,pythonWalkthrough:`1. Initialize the borders to 1, so the first row is [1, 1, 1].
2. In row 1 the interior counts are 1+1=2 and 1+2=3.
3. In row 2 they are 2+1=3 and 3+3=6.
4. Return 6.`,explanation:"Left-to-right row order works because the square above was completed in an earlier row and the square to the left was just completed in this row.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`rows = 3
cols = 3
Output = 6`}],r=[{args:[3,3],want:6},{args:[1,3],want:1},{args:[2,2],want:2}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
