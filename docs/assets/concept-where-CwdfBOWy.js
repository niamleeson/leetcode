const e=`Each table row has a name and a numeric score. Return the names of the rows scoring at least minimum, in input order.

**Examples**

\`\`\`text
rows = [{"name": "Ada", "score": 2}, {"name": "Bo", "score": 5}, {"name": "Jo", "score": 4}]
minimum = 4
Output = ["Bo", "Jo"]
\`\`\`

\`\`\`text
rows = []
minimum = 1
Output = []
\`\`\``,o=[{title:"Select names from passing rows",intuition:"Selecting rows decides which records survive. Selecting a column decides what to read from each surviving record.",approach:"Test the score on each row, and collect the name only when the score meets the mark.",hints:["When a row fails, should you still copy its name?"],code:`function solve(rows, minimum) {
    return rows.filter(row => row.score >= minimum).map(row => row.name);
}`,pythonCode:`def solve(rows, minimum):
    return [row["name"] for row in rows if row["score"] >= minimum]`,englishPseudocode:{javascript:`FUNCTION select names from passing rows
    Visit each row in order
        Keep the row only when its score meets the mark
        For a kept row, collect its name
    Return the collected names`,python:`FUNCTION select names from passing rows
    Visit each row in order
        Keep the row only when its score meets the mark
        For a kept row, collect its name
    Return the collected names`},walkthrough:`The rows are Ada with 2, Bo with 5, and Jo with 4. The mark is 4.
Skip Ada. Keep the names Bo and Jo.
Return ["Bo", "Jo"].`,pythonWalkthrough:`The rows are Ada with 2, Bo with 5, and Jo with 4. The mark is 4.
Skip Ada. Keep the names Bo and Jo.
Return ["Bo", "Jo"].`,explanation:"Two qualifying rows with the same name both contribute because the operation selects rows.",timeComplexity:"O(N)",spaceComplexity:"O(K)",variables:{N:"number of input rows",K:"number of passing rows including the output"},example:`rows = [{"name": "Ada", "score": 2}, {"name": "Bo", "score": 5}, {"name": "Jo", "score": 4}]
minimum = 4
Output = ["Bo", "Jo"]`}],n=[{args:[[{name:"Ada",score:2},{name:"Bo",score:5},{name:"Jo",score:4}],4],want:["Bo","Jo"]},{args:[[],1],want:[]},{args:[[{name:"E",score:0}],0],want:["E"]}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
