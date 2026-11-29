const e=`Move right or down through a grid of nonnegative tolls, paying for every visited cell including the first and last. Find the cheapest trip when one cell's toll may be waived.

grid is a nonempty rectangular array of nonnegative tolls. Include the first and last toll, and permit at most one waiver.

**Examples**

\`\`\`text
grid = [[1, 4], [2, 1]]
Output = 2
\`\`\`

\`\`\`text
grid = [[7]]
Output = 0
\`\`\`

\`\`\`text
grid = [[0, 5, 1]]
Output = 1
\`\`\``,n=[{title:"Trail with a free pass",intuition:"The cheapest arrival can differ depending on whether the pass remains available. Paying preserves its status, while waiving today’s toll consumes a previously unused pass.",approach:"Track separate minimum costs for a still-available pass and a pass already used.",hints:["Try reaching the same cell with the pass used and with it unused."],code:`function solve(grid) {
    const rows = grid.length, cols = grid[0].length;
    const unused = Array.from({length: rows}, () => Array(cols).fill(Infinity));
    const used = Array.from({length: rows}, () => Array(cols).fill(Infinity));
    unused[0][0] = grid[0][0];
    used[0][0] = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (r === 0 && c === 0) continue;
            let beforeUnused = Infinity, beforeUsed = Infinity;
            if (r > 0) {
                beforeUnused = unused[r - 1][c];
                beforeUsed = used[r - 1][c];
            }
            if (c > 0) {
                beforeUnused = Math.min(beforeUnused, unused[r][c - 1]);
                beforeUsed = Math.min(beforeUsed, used[r][c - 1]);
            }
            unused[r][c] = beforeUnused + grid[r][c];
            used[r][c] = Math.min(beforeUsed + grid[r][c], beforeUnused);
        }
    }
    return Math.min(used[rows - 1][cols - 1], unused[rows - 1][cols - 1]);
}`,pythonCode:`def solve(grid):
    rows, cols = len(grid), len(grid[0])
    unused = [[float('inf')] * cols for _ in range(rows)]
    used = [[float('inf')] * cols for _ in range(rows)]
    unused[0][0], used[0][0] = grid[0][0], 0
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                continue
            beforeUnused = beforeUsed = float('inf')
            if r > 0:
                beforeUnused = unused[r - 1][c]
                beforeUsed = used[r - 1][c]
            if c > 0:
                beforeUnused = min(beforeUnused, unused[r][c - 1])
                beforeUsed = min(beforeUsed, used[r][c - 1])
            unused[r][c] = beforeUnused + grid[r][c]
            used[r][c] = min(beforeUsed + grid[r][c], beforeUnused)
    return min(used[-1][-1], unused[-1][-1])`,englishPseudocode:{javascript:`FUNCTION trail with a free pass
    At the start, pay its toll to keep the pass or waive it and pay zero
    For each remaining cell in row order:
        Read the cheapest incoming unused and used costs from above and the left
        To finish unused, pay today's toll from the unused incoming cost
        To finish used, choose between paying after earlier use or waiving this toll from an unused arrival
    Return the cheaper of the two destination costs`,python:`FUNCTION trail with a free pass
    At the start, pay its toll to keep the pass or waive it and pay zero
    For each remaining cell in row order:
        Read the cheapest incoming unused and used costs from above and the left
        To finish unused, pay today's toll from the unused incoming cost
        To finish used, choose between paying after earlier use or waiving this toll from an unused arrival
    Return the cheaper of the two destination costs`},walkthrough:`Grid [[1,4],[2,1]].
Keep pairs [pass unused, pass used].
Start 1 → [1,0].
Upper-right 4 → [5,1], waiving 4.
Lower-left 2 → [3,1], waiving 2.
At the destination the cheapest incoming unused cost is 3, and used is 1.
Paying gives [4,2], while waiving here would cost 3.
Return 2.`,pythonWalkthrough:`Grid [[1,4],[2,1]].
Keep pairs [pass unused, pass used].
Start 1 → [1,0].
Upper-right 4 → [5,1], waiving 4.
Lower-left 2 → [3,1], waiving 2.
At the destination the cheapest incoming unused cost is 3, and used is 1.
Paying gives [4,2], while waiving here would cost 3.
Return 2.`,explanation:"Arriving at the same cell with a pass left can beat a cheaper arrival that has already spent it.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"number of rows",C:"number of columns"},example:`grid = [[1, 4], [2, 1]]
Output = 2`}],s=[{args:[[[1,4],[2,1]]],want:2},{args:[[[7]]],want:0},{args:[[[0,5,1]]],want:1}],r={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,r as default,e as descriptionMarkdown,n as solutions};
