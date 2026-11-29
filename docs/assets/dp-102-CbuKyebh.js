const e=`Apply the same update to every square of a three-by-three board. Return the cheaper destination cost with at most one use of the pass.

Use a nonempty rectangular grid of nonnegative tolls. Move right or down and include the start and destination tolls.

**Examples**

\`\`\`text
grid = [[1, 4, 1], [2, 1, 3], [4, 1, 2]]
Output = 5
\`\`\`

\`\`\`text
grid = [[7]]
Output = 0
\`\`\`

\`\`\`text
grid = [[2, 5, 1]]
Output = 3
\`\`\``,n=[{title:"Cross a toll grid with one pass",intuition:"For each square, the cheapest arrival can differ depending on whether a pass remains. The two best predecessor costs are sufficient to evaluate paying and waiving.",approach:"Keep two cost tables and fill the start before sweeping the remaining squares. Compare arrivals from every existing predecessor.",hints:["Keep the best unused and used arrivals separately, even at the same square."],code:`function solve(grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let unused = Array.from({ length: rows }, () => Array(cols).fill(0));
    let used = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let toll = grid[r][c];
            if (r === 0 && c === 0) {
                unused[r][c] = toll;
                used[r][c] = 0;
                continue;
            }
            let before = Infinity;
            let after = Infinity;
            if (r > 0) {
                before = unused[r - 1][c];
                after = used[r - 1][c];
            }
            if (c > 0) {
                before = Math.min(before, unused[r][c - 1]);
                after = Math.min(after, used[r][c - 1]);
            }
            unused[r][c] = before + toll;
            used[r][c] = Math.min(after + toll, before);
        }
    }
    return Math.min(unused.at(-1).at(-1), used.at(-1).at(-1));
}`,pythonCode:`def solve(grid):
    rows = len(grid)
    cols = len(grid[0])
    unused = [[0] * cols for _ in range(rows)]
    used = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            toll = grid[r][c]
            if r == 0 and c == 0:
                unused[r][c] = toll
                used[r][c] = 0
                continue
            before = float("inf")
            after = float("inf")
            if r > 0:
                before = unused[r-1][c]
                after = used[r-1][c]
            if c > 0:
                before = min(before, unused[r][c-1])
                after = min(after, used[r][c-1])
            unused[r][c] = before + toll
            used[r][c] = min(after + toll, before)
    return min(unused[-1][-1], used[-1][-1])`,englishPseudocode:{javascript:`FUNCTION find the cheapest grid route with at most one waiver
    Visit squares in row order:
        At the start, record its full toll and its waived cost of zero
        At later squares, take the cheapest available predecessor in each pass state
        To keep a pass, pay the toll after an unspent predecessor
        To finish with the pass spent, choose between paying after an earlier waiver and waiving here
    Return the cheaper destination state`,python:`FUNCTION find the cheapest grid route with at most one waiver
    Visit squares in row order:
        At the start, record its full toll and its waived cost of zero
        At later squares, take the cheapest available predecessor in each pass state
        To keep a pass, pay the toll after an unspent predecessor
        To finish with the pass spent, choose between paying after an earlier waiver and waiving here
    Return the cheaper destination state`},walkthrough:`1. Use (unused,used) pairs on [[1,4,1],[2,1,3],[4,1,2]].
2. The top row has (1,0), (5,1), (6,2).
3. The second row has (3,1), (4,2), (7,4).
4. The bottom row has (7,3), (5,3), (7,5).
5. At the destination compare 7 and 5. Return 5.`,pythonWalkthrough:`1. Use (unused,used) pairs on [[1,4,1],[2,1,3],[4,1,2]].
2. The top row has (1,0), (5,1), (6,2).
3. The second row has (3,1), (4,2), (7,4).
4. The bottom row has (7,3), (5,3), (7,5).
5. At the destination compare 7 and 5. Return 5.`,explanation:"An optimal path reaches each cell in one of two situations. Once the cell and pass state agree, any more expensive arrival can be forgotten.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`grid = [[1, 4, 1], [2, 1, 3], [4, 1, 2]]
Output = 5`}],t=[{args:[[[1,4,1],[2,1,3],[4,1,2]]],want:5},{args:[[[7]]],want:0},{args:[[[2,5,1]]],want:3}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
