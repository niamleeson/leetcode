const e=`An exact-cover puzzle has numbered requirements. Each row lists the distinct requirements it covers. Given one required column, return all indices of rows that could cover it, in row order.

**Examples**

\`\`\`text
rows = [[0, 2], [1], [0, 1]]
column = 0
Output = [0, 2]
\`\`\`

\`\`\`text
rows = [[0]]
column = 2
Output = []
\`\`\``,n=[{title:"Choose a row covering a required column",intuition:"A complete exact cover must choose exactly one row containing the selected requirement.",hints:["Can a row that misses the selected requirement satisfy it?"],approach:"Scan the rows and collect those that include the column.",explanation:"Selecting one requirement narrows the branching choices before any recursive search.",code:`function solve(rows, column) {
    const choices = [];
    for (let i = 0; i < rows.length; i++) {
        if (rows[i].includes(column)) choices.push(i);
    }
    return choices;
}`,pythonCode:`def solve(rows, column):
    return [i for i, row in enumerate(rows) if column in row]`,englishPseudocode:{javascript:`FUNCTION choose a row covering a required column
    For each candidate row in order:
        If it supplies the chosen requirement:
            Save its position as a possible choice.
    Return the saved positions.`,python:`FUNCTION choose a row covering a required column
    For each candidate row in order:
        If it supplies the chosen requirement:
            Save its position as a possible choice.
    Return the saved positions.`},walkthrough:`Row 0 contains column 0. Keep it.
Row 1 contains only 1. Skip it.
Row 2 contains 0. Return [0, 2].`,pythonWalkthrough:`Row 0 contains column 0. Keep it.
Row 1 contains only 1. Skip it.
Row 2 contains 0. Return [0, 2].`,timeComplexity:"O(R + E)",spaceComplexity:"O(R)",variables:{R:"Number of rows.",E:"Total requirement entries across the rows."},example:`rows = [[0, 2], [1], [0, 1]]
column = 0
Output = [0, 2]`}],o=[{args:[[[0,2],[1],[0,1]],0],want:[0,2]},{args:[[[0]],2],want:[]},{args:[[],1],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
