const e=`Rows and columns are distinct known lowercase labels in their desired output order. Each cell [row, column, value] names at most one position, with integer values. Pivot these records to a rectangular table; use null for missing cells.

**Examples**

\`\`\`text
rows = ["a", "b"]
columns = ["hot", "cold"]
cells = [["b", "hot", 3], ["a", "cold", 0]]
Output = [[null, 0], [3, null]]
\`\`\`

\`\`\`text
rows = ["a"]
columns = []
cells = []
Output = [[]]
\`\`\``,n=[{title:"Pivot named readings into a small table",intuition:"A pair of labels names exactly one result slot. Two index lookups turn a long record into a write to the wide table.",hints:["If two rows both have a red reading, what keeps the readings separate?"],approach:"Map each label to an index once, then place each cell by its two labels.",code:`function solve(rows, columns, cells) {
    const ri = new Map(rows.map((r, i) => [r, i]));
    const ci = new Map(columns.map((c, i) => [c, i]));
    const table = rows.map(() => Array(columns.length).fill(null));
    for (const [r, c, value] of cells) table[ri.get(r)][ci.get(c)] = value;
    return table;
}`,pythonCode:`def solve(rows, columns, cells):
    ri = {r: i for i, r in enumerate(rows)}
    ci = {c: i for i, c in enumerate(columns)}
    table = [[None] * len(columns) for _ in rows]
    for r, c, value in cells:
        table[ri[r]][ci[c]] = value
    return table`,walkthrough:`Rows [a, b] and columns [hot, cold] give two rows with two empty cells each.
Put [b, hot, 3] at row 1, column 0. Put [a, cold, 0] at row 0, column 1.
Return [[null, 0], [3, null]].`,pythonWalkthrough:`Rows [a, b] and columns [hot, cold] give two rows with two empty cells each.
Put [b, hot, 3] at row 1, column 0. Put [a, cold, 0] at row 0, column 1.
Return [[null, 0], [3, null]].`,explanation:"The row and column orders come from the schema and never depend on the order of the observations.",timeComplexity:"O(R + C + R × C + K)",spaceComplexity:"O(R + C + R × C)",variables:{R:"number of rows",C:"number of columns",K:"number of supplied cells"},englishPseudocode:{javascript:`FUNCTION pivot named readings into a small table
    Record the position of each row and column label
    Create a rectangular table of missing values
    For each named reading:
        Write its value at the intersection of the named row and column
    Return the filled table`,python:`FUNCTION pivot named readings into a small table
    Record the position of each row and column label
    Create a rectangular table of missing values
    For each named reading:
        Write its value at the intersection of the named row and column
    Return the filled table`},example:`rows = ["a", "b"]
columns = ["hot", "cold"]
cells = [["b", "hot", 3], ["a", "cold", 0]]
Output = [[null, 0], [3, null]]`}],o=[{args:[["a","b"],["hot","cold"],[["b","hot",3],["a","cold",0]]],want:[[null,0],[3,null]]},{args:[["a"],[],[]],want:[[]]},{args:[[],["x"],[]],want:[]}],l={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,l as default,e as descriptionMarkdown,n as solutions};
