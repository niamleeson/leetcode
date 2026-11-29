const t=`On an empty board of the given height and width, start at the supplied valid cell. Both dimensions are between 1 and 1,000. Move exactly twice, going one square up, down, left or right each time. Stay on the board and never revisit a cell on the same path. Return the number of possible move sequences.

**Examples**

\`\`\`text
rows = 2
cols = 2
start = [0, 0]
Output = 2
\`\`\`

\`\`\`text
rows = 1
cols = 3
start = [0, 0]
Output = 1
\`\`\``,e=[{title:"Count two moves without reusing a cell",intuition:"Each first move creates a separate branch. Within that branch, the starting square is no longer available.",hints:["When two different branches reach the same final cell, should both paths count?"],approach:"Mark cells along the current route. Count one finished path after two moves and undo each temporary mark after returning.",explanation:"The search depth is fixed at two. At most four first moves and four second moves are tested regardless of the grid size.",code:`function solve(rows, cols, start) {
    const used = new Set([start[0] * cols + start[1]]);
    const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    function walk(r, c, left) {
        if (left === 0) return 1;
        let paths = 0;
        for (const [dr, dc] of moves) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
            const id = nr * cols + nc;
            if (used.has(id)) continue;
            used.add(id);
            paths += walk(nr, nc, left - 1);
            used.delete(id);
        }
        return paths;
    }
    return walk(start[0], start[1], 2);
}`,pythonCode:`def solve(rows, cols, start):
    used = {tuple(start)}
    moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    def walk(r, c, left):
        if left == 0:
            return 1
        paths = 0
        for dr, dc in moves:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue
            if (nr, nc) in used:
                continue
            used.add((nr, nc))
            paths += walk(nr, nc, left - 1)
            used.remove((nr, nc))
        return paths
    return walk(*start, 2)`,englishPseudocode:{javascript:`FUNCTION count two moves without reusing a cell
    Remember the starting cell as occupied.
    FUNCTION count paths from this cell with this many moves left
        If both moves are finished, return one completed path.
        For each neighboring cell:
            Ignore cells outside the board or already on this path.
            Mark the neighbor, count continuations with one fewer move, then undo that mark.
        Return the total number of completed paths.
    Count from the start with two moves left.`,python:`FUNCTION count two moves without reusing a cell
    Remember the starting cell as occupied.
    FUNCTION count paths from this cell with this many moves left
        If both moves are finished, return one completed path.
        For each neighboring cell:
            Ignore cells outside the board or already on this path.
            Mark the neighbor, count continuations with one fewer move, then undo that mark.
        Return the total number of completed paths.
    Count from the start with two moves left.`},walkthrough:`Start at the top-left corner of the 2-by-2 board. Up and left are outside.
First go down. From there up revisits the start, down and left leave the board, and right completes one path. Undo the two choices.
First go right instead. Left revisits the start, up and right leave the board, and down completes one path. Undo the choices.
Return 1 + 1 = 2.`,pythonWalkthrough:`Start at the top-left corner of the 2-by-2 board. Up and left are outside.
First go down. From there up revisits the start, down and left leave the board, and right completes one path. Undo the two choices.
First go right instead. Left revisits the start, up and right leave the board, and down completes one path. Undo the choices.
Return 1 + 1 = 2.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`rows = 2
cols = 2
start = [0, 0]
Output = 2`}],n=[{args:[2,2,[0,0]],want:2},{args:[1,3,[0,0]],want:1},{args:[1,1,[0,0]],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
