const n='Each input line contains the same positive number of fields separated by whitespace. Return one list per column, with its fields in input row order. An empty file gives no columns. This models transposing a text file.\n\n**Examples**\n\n```text\nlines = ["A 2", "B 5"]\nOutput = [["A", "B"], ["2", "5"]]\n```\n\n```text\nlines = ["one"]\nOutput = [["one"]]\n```',t=[{title:"Collect text fields by column",intuition:"A field’s position in its row tells you which result column to extend.",approach:"Start with no columns. For each line: Split the line into fields. For each field position: Start its column if this is the first row. Append the field to that column. Return all columns.",hints:["Make a column the first time you see its position."],code:`function solve(lines) {
    const columns = [];
    for (const line of lines) {
        const fields = line.trim().split(/\\s+/);
        for (let i = 0; i < fields.length; i++) {
            if (!columns[i]) columns[i] = [];
            columns[i].push(fields[i]);
        }
    }
    return columns;
}`,pythonCode:`def solve(lines):
    columns = []
    for line in lines:
        for i, field in enumerate(line.split()):
            if i == len(columns):
                columns.append([])
            columns[i].append(field)
    return columns`,englishPseudocode:{javascript:`FUNCTION Collect text fields by column with lines
    Start with no columns.
    For each line:
        Split the line into fields.
        For each field position:
            Start its column if this is the first row.
            Append the field to that column.
    Return all columns.`,python:`FUNCTION Collect text fields by column with lines
    Start with no columns.
    For each line:
        Split the line into fields.
        For each field position:
            Start its column if this is the first row.
            Append the field to that column.
    Return all columns.`},walkthrough:`1. Split "A 2": start column 1 with A and column 2 with 2.
2. Split "B 5": append B to column 1 and 5 to column 2.
3. Return [["A", "B"], ["2", "5"]].`,pythonWalkthrough:`1. Split "A 2": start column 1 with A and column 2 with 2.
2. Split "B 5": append B to column 1 and 5 to column 2.
3. Return [["A", "B"], ["2", "5"]].`,explanation:"Row order is preserved because each column receives fields in the order the input is read.",timeComplexity:"O(C)",spaceComplexity:"O(C) including the output",variables:{C:"total characters across all input lines"},example:`lines = ["A 2", "B 5"]
Output = [["A", "B"], ["2", "5"]]`}],e=[{args:[["A 2","B 5"]],want:[["A","B"],["2","5"]]},{args:[["one"]],want:[["one"]]},{args:[[]],want:[]}],i={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,i as default,n as descriptionMarkdown,t as solutions};
