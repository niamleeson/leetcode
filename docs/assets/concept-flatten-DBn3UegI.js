const e="A single row holds cell values in column order. Return [column number, value] for each cell, numbering columns from zero.\n\n**Examples**\n\n```text\nrow = [8, 6]\nOutput = [[0, 8], [1, 6]]\n```\n\n```text\nrow = []\nOutput = []\n```",n=[{title:"Read the cells of one row",intuition:"Turning one wide row into records requires keeping the column associated with each value.",approach:"Pair each cell with its zero-based position as you walk across one row.",hints:["Which information would be lost if you copied only the values?"],code:`function solve(row) {
    const cells = [];
    for (let col = 0; col < row.length; col++) {
        cells.push([col, row[col]]);
    }
    return cells;
}`,pythonCode:`def solve(row):
    cells = []
    for col in range(len(row)):
        cells.append([col, row[col]])
    return cells`,englishPseudocode:{javascript:`FUNCTION read the cells of one row
    Visit the cell positions from left to right
    Pair each cell with its column number
    Return the pairs in that order`,python:`FUNCTION read the cells of one row
    Visit the cell positions from left to right
    Pair each cell with its column number
    Return the pairs in that order`},walkthrough:`In row [8, 6], the value 8 has column 0 and 6 has column 1.
Return [[0, 8], [1, 6]].`,pythonWalkthrough:`In row [8, 6], the value 8 has column 0 and 6 has column 1.
Return [[0, 8], [1, 6]].`,explanation:"Retaining the column number distinguishes two identical values stored in different cells.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"number of columns including the result pairs"},example:`row = [8, 6]
Output = [[0, 8], [1, 6]]`}],o=[{args:[[8,6]],want:[[0,8],[1,6]]},{args:[[]],want:[]},{args:[[4]],want:[[0,4]]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
