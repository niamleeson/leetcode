const e=`A table provides its ordered list of column names and its list of rows. Every row follows that schema. Return [number of rows, number of columns], including when the table has zero rows.

**Examples**

\`\`\`text
columns = ["id", "name"]
rows = [[7, "Ada"]]
Output = [1, 2]
\`\`\`

\`\`\`text
columns = ["id", "name"]
rows = []
Output = [0, 2]
\`\`\``,n=[{title:"Read table dimensions from a schema",intuition:"A table can retain named columns after its last row has been removed.",approach:"Read the row count from the row collection and the column count from the schema.",hints:["Which input tells you the width of an empty table?"],code:`function solve(columns, rows) {
    return [rows.length, columns.length];
}`,pythonCode:`def solve(columns, rows):
    return [len(rows), len(columns)]`,englishPseudocode:{javascript:`FUNCTION read table dimensions from a schema
    Count the rows in the row collection
    Count the column names in the schema
    Return the row count followed by the column count`,python:`FUNCTION read table dimensions from a schema
    Count the rows in the row collection
    Count the column names in the schema
    Return the row count followed by the column count`},walkthrough:`1. The names are ['id', 'name'] and the only row is [7, 'Ada'].
2. There is one row and there are two names.
3. Return [1, 2].`,pythonWalkthrough:`1. The names are ['id', 'name'] and the only row is [7, 'Ada'].
2. There is one row and there are two names.
3. Return [1, 2].`,explanation:"A DataFrame exposes the same two dimensions as its shape, even when the row count is zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`columns = ["id", "name"]
rows = [[7, "Ada"]]
Output = [1, 2]`}],o=[{args:[["id","name"],[[7,"Ada"]]],want:[1,2]},{args:[["id","name"],[]],want:[0,2]},{args:[[],[]],want:[0,0]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
