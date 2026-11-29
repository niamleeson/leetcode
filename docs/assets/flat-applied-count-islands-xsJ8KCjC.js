const n="A rectangular grid contains 1 for land and 0 for water. Count land groups joined by up, down, left, or right moves. An empty map contains zero islands.\n\n**Examples**\n\n```text\ngrid = [[1, 1, 0], [0, 0, 1]]\nOutput = 2\n```\n\n```text\ngrid = []\nOutput = 0\n```",e=[{title:"Count islands on a small map",intuition:"One seed anywhere on an island can discover all its land.",approach:"Mark a whole component before looking for the next seed.",hints:["Should two land corners touching diagonally count as connected?"],code:`function solve(grid) {
    const seen = new Set();
    let islands = 0;
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            const id = r * grid[r].length + c;
            if (!grid[r][c] || seen.has(id)) continue;
            islands++;
            seen.add(id);
            const todo = [[r, c]];
            while (todo.length) {
                const [y, x] = todo.pop();
                for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const i = y + dy, j = x + dx;
                    if (i < 0 || i >= grid.length || j < 0 || j >= grid[r].length) continue;
                    const next = i * grid[r].length + j;
                    if (grid[i][j] && !seen.has(next)) {
                        seen.add(next);
                        todo.push([i, j]);
                    }
                }
            }
        }
    }
    return islands;
}`,pythonCode:`def solve(grid):
    seen = set()
    islands = 0
    for r, row in enumerate(grid):
        for c, land in enumerate(row):
            if not land or (r, c) in seen:
                continue
            islands += 1
            todo = [(r, c)]
            seen.add((r, c))
            while todo:
                y, x = todo.pop()
                for dy, dx in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                    i, j = y + dy, x + dx
                    if 0 <= i < len(grid) and 0 <= j < len(row):
                        if grid[i][j] and (i, j) not in seen:
                            seen.add((i, j))
                            todo.append((i, j))
    return islands`,englishPseudocode:{javascript:`FUNCTION count islands on a small map
    Scan every map cell
        At each unseen land cell, count one island
        Mark the starting cell and explore its land neighbors
            Skip water, off-map locations, and already visited land
    Return the number of searches started`,python:`FUNCTION count islands on a small map
    Scan every map cell
        At each unseen land cell, count one island
        Mark the starting cell and explore its land neighbors
            Skip water, off-map locations, and already visited land
    Return the number of searches started`},walkthrough:"In [[1, 1, 0], [0, 0, 1]], start at the top left and mark its right neighbor. The bottom-right cell is separate from both. It starts the second search. Return 2.",pythonWalkthrough:"In [[1, 1, 0], [0, 0, 1]], start at the top left and mark its right neighbor. The bottom-right cell is separate from both. It starts the second search. Return 2.",explanation:"A cell is added to pending work at most once. Water never links two land regions.",timeComplexity:"O(R * C + R)",spaceComplexity:"O(R * C)",variables:{R:"number of rows",C:"number of columns"},example:`grid = [[1, 1, 0], [0, 0, 1]]
Output = 2`}],t=[{args:[[[1,1,0],[0,0,1]]],want:2},{args:[[]],want:0}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
