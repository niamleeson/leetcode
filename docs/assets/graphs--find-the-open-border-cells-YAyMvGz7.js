const e='Return all open cells marked O on the outside border of a nonempty rectangular board, once each, in row-major order. Rows are strings.\n\n**Examples**\n\n```text\nboard = ["XOX", "XOO", "XXX"]\nOutput = [[0, 1], [1, 2]]\n```\n\n```text\nboard = ["OO"]\nOutput = [[0, 0], [0, 1]]\n```',n=[{title:"Find the open border cells",intuition:"Open border cells are the starting places for finding every open cell connected to the outside.",approach:"Inspect each coordinate once, keeping it when it lies on any outer edge and is open.",hints:["Can a corner appear twice if each coordinate is examined once?"],code:`function solve(board) {
    const result = [];
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            const border = r === 0 || c === 0 || r === board.length - 1 || c === board[r].length - 1;
            if (border && board[r][c] === "O") result.push([r, c]);
        }
    }
    return result;
}`,pythonCode:`def solve(board):
    result = []
    for r, row in enumerate(board):
        for c, cell in enumerate(row):
            border = r == 0 or c == 0 or r == len(board) - 1 or c == len(row) - 1
            if border and cell == "O":
                result.append([r, c])
    return result`,englishPseudocode:{javascript:`FUNCTION find the open border cells
    Visit board cells in row-major order
        Test whether the row or column touches an outer edge
        Save each open cell that passes this test
    Return the border openings`,python:`FUNCTION find the open border cells
    Visit board cells in row-major order
        Test whether the row or column touches an outer edge
        Save each open cell that passes this test
    Return the border openings`},walkthrough:`Board ["XOX","XOO","XXX"].
Save [0,1].
Skip the interior [1,1].
Save [1,2].
Return [[0,1],[1,2]].`,pythonWalkthrough:`Board ["XOX","XOO","XXX"].
Save [0,1].
Skip the interior [1,1].
Save [1,2].
Return [[0,1],[1,2]].`,explanation:"In Surrounded Regions, flooding from these openings marks all cells that can escape capture.",timeComplexity:"O(R × C)",spaceComplexity:"O(R + C)",variables:{R:"number of rows",C:"number of columns"},example:`board = ["XOX", "XOO", "XXX"]
Output = [[0, 1], [1, 2]]`}],r=[{args:[["XOX","XOO","XXX"]],want:[[0,1],[1,2]]},{args:[["OO"]],want:[[0,0],[0,1]]}],o={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,o as default,e as descriptionMarkdown,n as solutions};
