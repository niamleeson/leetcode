const e=`rows is a table represented by ordered value lists. row follows the same column order. Return a new list of rows with this record appended. Preserve the input order.

**Examples**

\`\`\`text
rows = [[1, "A"]]
row = [2, "B"]
Output = [[1, "A"], [2, "B"]]
\`\`\`

\`\`\`text
rows = []
row = [3]
Output = [[3]]
\`\`\``,o=[{title:"Append a row to a table",intuition:"Adding a record extends the row collection and keeps the column positions fixed.",approach:"Copy the outer rows, append the supplied row, and return the result.",hints:["Should a new row become extra entries in the previous row?"],code:`function solve(rows, row) {
    return [...rows, row];
}`,pythonCode:`def solve(rows, row):
    return [*rows, row]`,englishPseudocode:{javascript:`FUNCTION append a row to a table
    Copy the existing list of row references
    Add the incoming complete row after the old last row
    Return the new list`,python:`FUNCTION append a row to a table
    Copy the existing list of row references
    Add the incoming complete row after the old last row
    Return the new list`},walkthrough:`1. Start with [[1, 'A']].
2. The incoming row is [2, 'B'].
3. Keep [1, 'A'] first and place [2, 'B'] second.
4. Return [[1, 'A'], [2, 'B']].`,pythonWalkthrough:`1. Start with [[1, 'A']].
2. The incoming row is [2, 'B'].
3. Keep [1, 'A'] first and place [2, 'B'] second.
4. Return [[1, 'A'], [2, 'B']].`,explanation:"Rows remain whole records. A shallow outer copy is sufficient because no row is modified.",timeComplexity:"O(R + 1)",spaceComplexity:"O(R + 1)",variables:{R:"number of rows before appending"},example:`rows = [[1, "A"]]
row = [2, "B"]
Output = [[1, "A"], [2, "B"]]`}],n=[{args:[[[1,"A"]],[2,"B"]],want:[[1,"A"],[2,"B"]]},{args:[[],[3]],want:[[3]]},{args:[[[]],[]],want:[[],[]]}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
