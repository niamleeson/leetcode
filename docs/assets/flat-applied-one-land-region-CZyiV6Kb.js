const e="A rectangular map uses 1 for land and 0 for water. From the top-left square, count all land reachable by up, right, down or left steps. Return zero if the seed is absent or water.\n\n**Examples**\n\n```text\ngrid = [[1, 1, 0], [0, 1, 0]]\nOutput = 3\n```\n\n```text\ngrid = [[0]]\nOutput = 0\n```",n=[{title:"Count one connected patch from its seed",intuition:"Mark each square when you discover it so that neighboring paths cannot schedule it twice.",approach:"Return zero if the seed is missing or water. Mark the seed as seen and put it on a worklist. While the worklist contains land: Take one square and inspect its four neighbors. Mark and enqueue each unseen land neighbor inside the grid. Return how many squares were seen.",hints:["Mark each square when you discover it so that neighboring paths cannot schedule it twice."],code:`function solve(grid) {
    if (!grid.length || grid[0][0] !== 1) return 0;
    const stack = [[0, 0]];
    const seen = new Set(["0,0"]);
    while (stack.length) {
        const [r, c] = stack.pop();
        for (const [dr, dc] of [[-1,0], [0,1], [1,0], [0,-1]]) {
            const a = r + dr, b = c + dc;
            const key = a + "," + b;
            if (grid[a]?.[b] === 1 && !seen.has(key)) {
                seen.add(key);
                stack.push([a, b]);
            }
        }
    }
    return seen.size;
}`,pythonCode:`def solve(grid):
    if not grid or not grid[0] or grid[0][0] != 1:
        return 0
    stack = [(0, 0)]
    seen = {(0, 0)}
    while stack:
        r, c = stack.pop()
        for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
            a, b = r + dr, c + dc
            if 0 <= a < len(grid) and 0 <= b < len(grid[0]) and grid[a][b] == 1 and (a, b) not in seen:
                seen.add((a, b))
                stack.append((a, b))
    return len(seen)`,englishPseudocode:{javascript:`FUNCTION Count one connected patch from its seed
    Return zero if the seed is missing or water.
    Mark the seed as seen and put it on a worklist.
    While the worklist contains land:
        Take one square and inspect its four neighbors.
        Mark and enqueue each unseen land neighbor inside the grid.
    Return how many squares were seen.`,python:`FUNCTION Count one connected patch from its seed
    Return zero if the seed is missing or water.
    Mark the seed as seen and put it on a worklist.
    While the worklist contains land:
        Take one square and inspect its four neighbors.
        Mark and enqueue each unseen land neighbor inside the grid.
    Return how many squares were seen.`},walkthrough:`1. Start at [0,0]. Its right neighbor [0,1] is land.
2. From [0,1] discover [1,1]. The other neighbors are water, outside or visited.
3. No new square is reachable. The patch contains 3 squares.`,pythonWalkthrough:`1. Start at [0,0]. Its right neighbor [0,1] is land.
2. From [0,1] discover [1,1]. The other neighbors are water, outside or visited.
3. No new square is reachable. The patch contains 3 squares.`,explanation:"The search crosses only shared edges between land squares. Any reachable square has a path through already reachable neighbors and will eventually be discovered.",timeComplexity:"O(R × C)",spaceComplexity:"O(R × C)",variables:{R:"number of rows",C:"number of columns"},example:`grid = [[1, 1, 0], [0, 1, 0]]
Output = 3`}],t=[{args:[[[1,1,0],[0,1,0]]],want:3},{args:[[[0]]],want:0},{args:[[[0,0,1,1],[0,1,0,1],[1,1,0,1]]],want:0},{args:[[[1,1,1,1],[0,0,0,1],[0,1,0,0]]],want:5}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
