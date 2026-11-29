const e=`A nonempty rectangular grid uses 0 for open squares and 1 for walls. Start in the open top-left square. Follow U, R, D and L one at a time. Ignore a move into a wall or outside the board. Return your final [row, column].

**Examples**

\`\`\`text
grid = [[0, 1], [0, 0]]
commands = "RDRU"
Output = [1, 1]
\`\`\`

\`\`\`text
grid = [[0]]
commands = "LR"
Output = [0, 0]
\`\`\``,n=[{title:"Follow a route around blocked squares",intuition:"Test the destination before committing a move.",approach:"Stand at the top-left square. For each command: Look one step in its direction. Move there only if it is inside the grid and open. Return the final square.",hints:["Test the destination before committing a move."],code:`function solve(grid, commands) {
    const moves = {U: [-1, 0], R: [0, 1], D: [1, 0], L: [0, -1]};
    let row = 0, col = 0;
    for (const move of commands) {
        const r = row + moves[move][0];
        const c = col + moves[move][1];
        if (r >= 0 && r < grid.length && c >= 0 && c < grid[0].length && grid[r][c] === 0) {
            row = r;
            col = c;
        }
    }
    return [row, col];
}`,pythonCode:`def solve(grid, commands):
    moves = {"U": (-1, 0), "R": (0, 1), "D": (1, 0), "L": (0, -1)}
    row = col = 0
    for move in commands:
        dr, dc = moves[move]
        r, c = row + dr, col + dc
        if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == 0:
            row, col = r, c
    return [row, col]`,englishPseudocode:{javascript:`FUNCTION Follow a route around blocked squares
    Stand at the top-left square.
    For each command:
        Look one step in its direction.
        Move there only if it is inside the grid and open.
    Return the final square.`,python:`FUNCTION Follow a route around blocked squares
    Stand at the top-left square.
    For each command:
        Look one step in its direction.
        Move there only if it is inside the grid and open.
    Return the final square.`},walkthrough:`1. From [0,0], R faces a wall and is ignored.
2. D reaches [1,0]. R reaches [1,1].
3. U faces the same wall. Finish at [1,1].`,pythonWalkthrough:`1. From [0,0], R faces a wall and is ignored.
2. D reaches [1,0]. R reaches [1,1].
3. U faces the same wall. Finish at [1,1].`,explanation:"Each accepted command changes the position by exactly one legal step. A rejected command leaves the next instruction starting from the same square.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"number of movement commands"},example:`grid = [[0, 1], [0, 0]]
commands = "RDRU"
Output = [1, 1]`}],o=[{args:[[[0,1],[0,0]],"RDRU"],want:[1,1]},{args:[[[0]],"LR"],want:[0,0]},{args:[[[0,1],[1,0]],"ULULDUR"],want:[0,0]},{args:[[[0,1],[0,1]],"RRULDDR"],want:[1,0]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
