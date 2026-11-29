const e=`Extend the toll grid to three rows. For each square, save its toll plus the cheaper cost of reaching it from above or left.

Use a nonempty rectangular grid of nonnegative tolls. Moves are right or down, and every visited cell is charged.

**Examples**

\`\`\`text
grid = [[1, 4], [2, 1], [5, 1]]
Output = 5
\`\`\`

\`\`\`text
grid = [[7]]
Output = 7
\`\`\``,t=[{title:"Find the cheapest route cost",intuition:"Every path to a cell pays the same final toll. Among paths entering it, only the cheapest predecessor cost matters.",approach:"Record the cost of arriving at each square, using the only predecessor on a border and the cheaper predecessor in the interior.",hints:["After adding the current toll, does the cheaper predecessor stay cheaper?"],code:`function solve(grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let cost = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (r === 0 && c === 0) {
                cost[r][c] = grid[r][c];
            } else {
                if (r === 0) {
                    cost[r][c] = grid[r][c] + cost[r][c - 1];
                } else {
                    if (c === 0) {
                        cost[r][c] = grid[r][c] + cost[r - 1][c];
                    } else {
                        cost[r][c] = grid[r][c] + Math.min(cost[r - 1][c], cost[r][c - 1]);
                    }
                }
            }
        }
    }
    return cost.at(-1).at(-1);
}`,pythonCode:`def solve(grid):
    rows = len(grid)
    cols = len(grid[0])
    cost = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                cost[r][c] = grid[r][c]
            elif r == 0:
                cost[r][c] = grid[r][c] + cost[r][c-1]
            elif c == 0:
                cost[r][c] = grid[r][c] + cost[r-1][c]
            else:
                cost[r][c] = grid[r][c] + min(cost[r-1][c], cost[r][c-1])
    return cost[-1][-1]`,englishPseudocode:{javascript:`FUNCTION find the minimum toll to reach the destination
    Visit every cell from top left to bottom right:
        At the start, pay its toll
        On an edge, extend the only possible predecessor
        Inside the grid, extend the cheaper of the paths from above and the left
    Return the cost stored at the destination`,python:`FUNCTION find the minimum toll to reach the destination
    Visit every cell from top left to bottom right:
        At the start, pay its toll
        On an edge, extend the only possible predecessor
        Inside the grid, extend the cheaper of the paths from above and the left
    Return the cost stored at the destination`},walkthrough:`1. Row 0 costs are [1, 5].
2. At row 1, the first cost is 1+2=3. The next is 1+min(5,3)=4.
3. At row 2, the first cost is 3+5=8. The last is 1+min(4,8)=5.
4. Return 5.`,pythonWalkthrough:`1. Row 0 costs are [1, 5].
2. At row 1, the first cost is 1+2=3. The next is 1+min(5,3)=4.
3. At row 2, the first cost is 3+5=8. The last is 1+min(4,8)=5.
4. Return 5.`,explanation:"The current toll is shared by every way to enter the cell, so a more expensive predecessor can never improve the price of continuing from here.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`grid = [[1, 4], [2, 1], [5, 1]]
Output = 5`}],r=[{args:[[[1,4],[2,1],[5,1]]],want:5},{args:[[[7]]],want:7}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
