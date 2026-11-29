const t=`On a three-row grid, both robots advance one row per turn and may shift at most one column. Reuse the best continuation for the same row and pair of columns.

grid is a nonempty rectangular grid. The robots begin at the leftmost and rightmost columns of the first row. Both must reach the last row; their columns may coincide or cross.

**Examples**

\`\`\`text
grid = [[1, 2], [3, 4], [5, 6]]
Output = 21
\`\`\`

\`\`\`text
grid = [[3], [2], [4]]
Output = 9
\`\`\`

\`\`\`text
grid = [[2, 0, 3]]
Output = 5
\`\`\``,e=[{title:"Find the best two routes",intuition:"Once both columns and the row are known, every legal next pair and its reward is determined. Saving this answer removes repeated work after different paths reconverge.",approach:"Memoize a helper on row and both robot columns. Score the current landing, then compare all valid pairs of shifts into the next row.",hints:["For a fixed row and pair of columns, earlier rewards do not change the best remaining trip."],code:`function solve(grid) {
    const rows = grid.length, cols = grid[0].length;
    const memo = new Map();
    function visit(r, a, b) {
        const key = [r, a, b].join(",");
        if (memo.has(key)) return memo.get(key);
        let now = grid[r][a];
        if (a !== b) now += grid[r][b];
        let later = 0;
        if (r + 1 < rows) {
            later = -Infinity;
            for (let x = Math.max(0, a - 1); x <= Math.min(cols - 1, a + 1); x++) {
                for (let y = Math.max(0, b - 1); y <= Math.min(cols - 1, b + 1); y++) {
                    later = Math.max(later, visit(r + 1, x, y));
                }
            }
        }
        memo.set(key, now + later);
        return now + later;
    }
    return visit(0, 0, cols - 1);
}`,pythonCode:`def solve(grid):
    from functools import cache
    rows, cols = len(grid), len(grid[0])
    @cache
    def visit(r, a, b):
        now = grid[r][a]
        if a != b:
            now += grid[r][b]
        later = 0
        if r + 1 < rows:
            later = float('-inf')
            for x in range(max(0, a - 1), min(cols, a + 2)):
                for y in range(max(0, b - 1), min(cols, b + 2)):
                    later = max(later, visit(r + 1, x, y))
        return now + later
    return visit(0, 0, cols - 1)`,englishPseudocode:{javascript:`FUNCTION find the best two routes
    FUNCTION find the remaining reward from one row and two columns:
        Reuse the saved total if this state has been solved
        Collect both current cells, counting a shared cell once
        At the final row there is no further reward
        Otherwise try all legal pairs of shifts into the next row and keep the best continuation
        Save and return the current reward plus that continuation
    Start the robots at opposite ends of the top row and return their best total`,python:`FUNCTION find the best two routes
    FUNCTION find the remaining reward from one row and two columns:
        Reuse the saved total if this state has been solved
        Collect both current cells, counting a shared cell once
        At the final row there is no further reward
        Otherwise try all legal pairs of shifts into the next row and keep the best continuation
        Save and return the current reward plus that continuation
    Start the robots at opposite ends of the top row and return their best total`},walkthrough:`Grid [[1,2],[3,4],[5,6]].
On the last row, column pairs (0,0),(0,1),(1,0),(1,1) give 5,11,11,6.
From any middle-row pair each of those pairs is reachable, so the best continuation is 11.
The middle pairs collect 3,7,7,4, producing totals 14,18,18,15.
From (0,1) at the top collect 1+2=3 and choose a continuation worth 18.
Return 21.`,pythonWalkthrough:`Grid [[1,2],[3,4],[5,6]].
On the last row, column pairs (0,0),(0,1),(1,0),(1,1) give 5,11,11,6.
From any middle-row pair each of those pairs is reachable, so the best continuation is 11.
The middle pairs collect 3,7,7,4, producing totals 14,18,18,15.
From (0,1) at the top collect 1+2=3 and choose a continuation worth 18.
Return 21.`,explanation:"A next column must stay within the board and within one position of its robot. The row always advances, so recursion eventually reaches the final row. One stored best total serves every route that reaches the same pair on the same row.",timeComplexity:"O(R × C²)",spaceComplexity:"O(R × C²)",variables:{R:"number of grid rows",C:"number of grid columns; each pair has at most nine successor pairs"},example:`grid = [[1, 2], [3, 4], [5, 6]]
Output = 21`}],n=[{args:[[[1,2],[3,4],[5,6]]],want:21},{args:[[[3],[2],[4]]],want:9},{args:[[[2,0,3]]],want:5}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
