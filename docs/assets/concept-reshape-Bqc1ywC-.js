const e="Turn each value of a rectangular table into [row number, column number, value]. Read rows from top to bottom and columns from left to right, numbering both from zero.\n\n**Examples**\n\n```text\ntable = [[8, 6], [4, 2]]\nOutput = [[0, 0, 8], [0, 1, 6], [1, 0, 4], [1, 1, 2]]\n```\n\n```text\ntable = []\nOutput = []\n```",n=[{title:"Turn a small table into cell records",intuition:"Adding a row label to each single-row result locates every cell in the original table.",approach:"Walk each row in order. For each cell, save both coordinates and its value.",hints:["When advancing to the next row, which label resets?"],code:`function solve(table) {
    const cells = [];
    for (let r = 0; r < table.length; r++) {
        for (let c = 0; c < table[r].length; c++) {
            cells.push([r, c, table[r][c]]);
        }
    }
    return cells;
}`,pythonCode:`def solve(table):
    cells = []
    for r, row in enumerate(table):
        for c, value in enumerate(row):
            cells.append([r, c, value])
    return cells`,englishPseudocode:{javascript:`FUNCTION turn a small table into cell records
    For each row from top to bottom:
        For each cell in that row:
            Save the row number, column number and value together
    Return all saved records`,python:`FUNCTION turn a small table into cell records
    For each row from top to bottom:
        For each cell in that row:
            Save the row number, column number and value together
    Return all saved records`},walkthrough:`For [[8, 6], [4, 2]] read row 0 into [0, 0, 8] and [0, 1, 6].
In row 1 reset the column to 0. Save [1, 0, 4] and [1, 1, 2].
Return those four records in order.`,pythonWalkthrough:`For [[8, 6], [4, 2]] read row 0 into [0, 0, 8] and [0, 1, 6].
In row 1 reset the column to 0. Save [1, 0, 4] and [1, 1, 2].
Return those four records in order.`,explanation:"Restarting the column number for each row assigns coordinates consistent with the original table.",timeComplexity:"O(R + V)",spaceComplexity:"O(V)",variables:{R:"number of rows",V:"total number of cells, including output records"},example:`table = [[8, 6], [4, 2]]
Output = [[0, 0, 8], [0, 1, 6], [1, 0, 4], [1, 1, 2]]`}],t=[{args:[[[8,6],[4,2]]],want:[[0,0,8],[0,1,6],[1,0,4],[1,1,2]]},{args:[[]],want:[]},{args:[[[],[]]],want:[]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
