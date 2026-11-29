const e=`From a current cell, return every neighboring cell with the requested letter that is absent from the path. Check up, down, left, and right in that order.

**Examples**

\`\`\`text
board = ["AB", "BA"]
row = 0
col = 0
target = "B"
path = [[0, 0], [1, 0]]
Output = [[0, 1]]
\`\`\`

\`\`\`text
board = ["A"]
row = 0
col = 0
target = "A"
path = [[0, 0]]
Output = []
\`\`\``,t=[{title:"Take one unused neighboring letter",intuition:"A next letter has three conditions: stay on the board, match the next character, and avoid every cell on this path.",approach:"Mark the supplied path and try each one-cell move, collecting matching unused coordinates.",hints:["Are two copies of the same letter necessarily the same cell?"],code:`function solve(board, row, col, target, path) {
    const used = new Set(path.map(cell => cell.join(",")));
    const choices = [];
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
        const r = row + dr, c = col + dc;
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) continue;
        if (board[r][c] === target && !used.has([r,c].join(","))) choices.push([r,c]);
    }
    return choices;
}`,pythonCode:`def solve(board, row, col, target, path):
    used = {tuple(cell) for cell in path}
    choices = []
    for dr, dc in [(-1,0),(1,0),(0,-1),(0,1)]:
        r, c = row + dr, col + dc
        if not (0 <= r < len(board) and 0 <= c < len(board[0])):
            continue
        if board[r][c] == target and (r,c) not in used:
            choices.append([r,c])
    return choices`,englishPseudocode:{javascript:`FUNCTION take one unused neighboring letter
    Mark the cells already in this path
    Try each of the four neighbors:
        Skip positions outside the board
        Keep matching letters on unused cells
    Return the legal coordinates`,python:`FUNCTION take one unused neighboring letter
    Mark the cells already in this path
    Try each of the four neighbors:
        Skip positions outside the board
        Keep matching letters on unused cells
    Return the legal coordinates`},walkthrough:`Board ["AB","BA"], start [0,0], target B, path [[0,0],[1,0]].
Up and left leave the board.
Down is B but already used.
Right is an unused B at [0,1].
Return [[0,1]].`,pythonWalkthrough:`Board ["AB","BA"], start [0,0], target B, path [[0,0],[1,0]].
Up and left leave the board.
Down is B but already used.
Right is an unused B at [0,1].
Return [[0,1]].`,explanation:"Different paths can reuse the same letter cell in separate attempts. Only the path currently being extended excludes it.",timeComplexity:"O(P + 1)",spaceComplexity:"O(P + 1)",variables:{P:"number of cells in the given path"},example:`board = ["AB", "BA"]
row = 0
col = 0
target = "B"
path = [[0, 0], [1, 0]]
Output = [[0, 1]]`}],n=[{args:[["AB","BA"],0,0,"B",[[0,0],[1,0]]],want:[[0,1]]},{args:[["A"],0,0,"A",[[0,0]]],want:[]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
