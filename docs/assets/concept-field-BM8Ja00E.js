const e=`A table is a list of records. Each record contains the requested column. Return that column’s values in row order, including repeated or null values.

**Examples**

\`\`\`text
rows = [{"name": "Ada"}, {"name": "Bo"}, {"name": "Ada"}]
column = "name"
Output = ["Ada", "Bo", "Ada"]
\`\`\`

\`\`\`text
rows = []
column = "name"
Output = []
\`\`\``,n=[{title:"Read one table column",intuition:"A column can be read by asking each row for the same field.",approach:"Read the requested field once for every row and collect the values in order.",hints:["Should two rows with the same field value produce two outputs?"],code:`function solve(rows, column) {
    return rows.map(row => row[column]);
}`,pythonCode:`def solve(rows, column):
    return [row[column] for row in rows]`,englishPseudocode:{javascript:`FUNCTION read one table column
    Visit the table rows in order
    Collect the requested field from each row
    Return the column values`,python:`FUNCTION read one table column
    Visit the table rows in order
    Collect the requested field from each row
    Return the column values`},walkthrough:`The rows have names Ada, Bo and Ada.
Choose the name field from the first, second and third row in that order.
Return ["Ada", "Bo", "Ada"].`,pythonWalkthrough:`The rows have names Ada, Bo and Ada.
Choose the name field from the first, second and third row in that order.
Return ["Ada", "Bo", "Ada"].`,explanation:"Records with equal field values still occupy separate rows of the returned column.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of rows, including one result element per row"},example:`rows = [{"name": "Ada"}, {"name": "Bo"}, {"name": "Ada"}]
column = "name"
Output = ["Ada", "Bo", "Ada"]`}],o=[{args:[[{name:"Ada"},{name:"Bo"},{name:"Ada"}],"name"],want:["Ada","Bo","Ada"]},{args:[[],"name"],want:[]},{args:[[{v:null}],"v"],want:[null]}],a={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,a as default,e as descriptionMarkdown,n as solutions};
