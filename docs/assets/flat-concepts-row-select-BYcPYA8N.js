const e=`A row has fields name and score. Return a one-element list containing its name if score reaches minimum, or an empty list otherwise.

**Examples**

\`\`\`text
row = {"name": "Bo", "score": 4}
minimum = 4
Output = ["Bo"]
\`\`\`

\`\`\`text
row = {"name": "Ada", "score": 2}
minimum = 4
Output = []
\`\`\``,n=[{title:"Read a column from one qualifying row",intuition:"Filtering answers whether the row survives. Projection answers what the surviving row contributes.",hints:["Should a row exactly at the threshold survive?"],approach:"Apply the condition to one record before selecting its name.",code:`function solve(row, minimum) {
    if (row.score >= minimum) return [row.name];
    return [];
}`,pythonCode:`def solve(row, minimum):
    if row["score"] >= minimum:
        return [row["name"]]
    return []`,walkthrough:`Bo has score 4 and the threshold is 4. The equal score qualifies.
Read the name and return ["Bo"].`,pythonWalkthrough:`Bo has score 4 and the threshold is 4. The equal score qualifies.
Read the name and return ["Bo"].`,explanation:"Repeating this one-row operation in order filters and projects a whole table.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION read a column from one qualifying row
    Check the score before reading the output field
    Return the name in a list for a qualifying row
    Otherwise return an empty list`,python:`FUNCTION read a column from one qualifying row
    Check the score before reading the output field
    Return the name in a list for a qualifying row
    Otherwise return an empty list`},example:`row = {"name": "Bo", "score": 4}
minimum = 4
Output = ["Bo"]`}],o=[{args:[{name:"Bo",score:4},4],want:["Bo"]},{args:[{name:"Ada",score:2},4],want:[]},{args:[{name:"Jo",score:0},0],want:["Jo"]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
