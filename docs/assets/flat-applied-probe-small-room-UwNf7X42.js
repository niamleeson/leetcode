const e=`A local robot judge hides a rectangular map up to four rows by four columns. The robot begins on open floor, o. A move into a wall, #, or outside the map fails without moving. Explore through the move callback alone. Return [reachable square count, final position]. The robot must finish where it began. Coordinates inside the search are relative to its start.

**Examples**

\`\`\`text
board = ["oo", "o#"]
start = [0, 0]
Output = [3, [0, 0]]
\`\`\`

\`\`\`text
board = ["o"]
start = [0, 0]
Output = [1, [0, 0]]
\`\`\``,o=[{title:"Count a hidden room and return the robot",intuition:"A robot must physically undo a move before its search can try the next branch at the same square.",approach:"The local judge moves the robot one square only when its destination is open. EXPLORE with the move callback. Mark the robot’s starting position on a relative map. VISIT the current square. Try each direction leading to a position you have yet to visit. If the physical move succeeds, mark the new position and explore from there. On return, move in the opposite direction to restore the current position. Return the count of marked positions. Report that count and the robot’s final position.",hints:["A robot must physically undo a move before its search can try the next branch at the same square."],code:`function solve(board, start) {
    const dirs = [[-1,0], [0,1], [1,0], [0,-1]];
    let [row, col] = start;
    function move(d) {
        const r = row + dirs[d][0], c = col + dirs[d][1];
        if (board[r]?.[c] !== "o") return false;
        row = r;
        col = c;
        return true;
    }
    function explore(tryMove) {
        const seen = new Set(["0,0"]);
        function visit(r, c) {
            for (let d = 0; d < 4; d++) {
                const a = r + dirs[d][0], b = c + dirs[d][1];
                const key = a + "," + b;
                if (seen.has(key) || !tryMove(d)) continue;
                seen.add(key);
                visit(a, b);
                tryMove((d + 2) % 4);
            }
        }
        visit(0, 0);
        return seen.size;
    }
    return [explore(move), [row, col]];
}`,pythonCode:`def solve(board, start):
    dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    row, col = start
    def move(d):
        nonlocal row, col
        dr, dc = dirs[d]
        a, b = row + dr, col + dc
        if not (0 <= a < len(board) and 0 <= b < len(board[0]) and board[a][b] == "o"):
            return False
        row, col = a, b
        return True
    def explore(try_move):
        seen = {(0, 0)}
        def visit(r, c):
            for d, (dr, dc) in enumerate(dirs):
                a, b = r + dr, c + dc
                if (a, b) in seen or not try_move(d):
                    continue
                seen.add((a, b))
                visit(a, b)
                try_move((d + 2) % 4)
        visit(0, 0)
        return len(seen)
    return [explore(move), [row, col]]`,englishPseudocode:{javascript:`FUNCTION Count a hidden room and return the robot
    The local judge moves the robot one square only when its destination is open.
    EXPLORE with the move callback. Mark the robot’s starting position on a relative map.
        VISIT the current square.
            Try each direction leading to a position you have yet to visit.
            If the physical move succeeds, mark the new position and explore from there.
            On return, move in the opposite direction to restore the current position.
        Return the count of marked positions.
    Report that count and the robot’s final position.`,python:`FUNCTION Count a hidden room and return the robot
    The local judge moves the robot one square only when its destination is open.
    EXPLORE with the move callback. Mark the robot’s starting position on a relative map.
        VISIT the current square.
            Try each direction leading to a position you have yet to visit.
            If the physical move succeeds, mark the new position and explore from there.
            On return, move in the opposite direction to restore the current position.
        Return the count of marked positions.
    Report that count and the robot’s final position.`},walkthrough:`1. From [0,0] probe up unsuccessfully, then right to [0,1]. Its unused neighbors are blocked. Return left.
2. Probe down to [1,0]. Its unused neighbors are blocked. Return up.
3. Left from the start fails. Three squares were seen and the robot is back at [0,0].`,pythonWalkthrough:`1. From [0,0] probe up unsuccessfully, then right to [0,1]. Its unused neighbors are blocked. Return left.
2. Probe down to [1,0]. Its unused neighbors are blocked. Return up.
3. Left from the start fails. Three squares were seen and the robot is back at [0,0].`,explanation:"Each relative position is visited once. After exploring a child, the opposite move succeeds along the same open edge. Induction over visits puts the robot back at the starting square when exploration ends.",timeComplexity:"O(V)",spaceComplexity:"O(V)",variables:{V:"number of reachable squares, each probing at most four neighbors"},example:`board = ["oo", "o#"]
start = [0, 0]
Output = [3, [0, 0]]`}],t=[{args:[["oo","o#"],[0,0]],want:[3,[0,0]]},{args:[["o"],[0,0]],want:[1,[0,0]]},{args:[["#","o"],[1,0]],want:[1,[1,0]]},{args:[["ooo","##o"],[0,2]],want:[4,[0,2]]}],n={descriptionMarkdown:e,solutions:o,cases:t};export{t as cases,n as default,e as descriptionMarkdown,o as solutions};
