const e=`A table row uses simple lowercase field names. oldName exists and newName is unused. Return a fresh row with only that field renamed. Preserve every value, including null.

**Examples**

\`\`\`text
row = {"id": 7, "score": 0}
oldName = "id"
newName = "pupil"
Output = {"pupil": 7, "score": 0}
\`\`\`

\`\`\`text
row = {"x": null}
oldName = "x"
newName = "y"
Output = {"y": null}
\`\`\``,n=[{title:"Rename one field while keeping the other columns",intuition:"Changing a label moves its value to a new name. The other fields still describe the same row.",hints:["Does a missing value mean the original named field should be dropped?"],approach:"Copy each field once and change the output key of the selected field.",code:`function solve(row, oldName, newName) {
    const fields = [];
    for (const [key, value] of Object.entries(row)) {
        const outputKey = key === oldName ? newName : key;
        fields.push([outputKey, value]);
    }
    return Object.fromEntries(fields);
}`,pythonCode:`def solve(row, oldName, newName):
    return {(newName if key == oldName else key): value for key, value in row.items()}`,walkthrough:`With {id: 7, score: 0}, rename id to pupil.
Copy value 7 under pupil, keep score under its same name, and return {pupil: 7, score: 0}.`,pythonWalkthrough:`With {id: 7, score: 0}, rename id to pupil.
Copy value 7 under pupil, keep score under its same name, and return {pupil: 7, score: 0}.`,explanation:"All original values are preserved and the input row is untouched.",timeComplexity:"O(C)",spaceComplexity:"O(C)",variables:{C:"number of fields including the result"},englishPseudocode:{javascript:`FUNCTION rename one field while keeping the other columns
    Start a fresh row
    For each field:
        If it has the old name, use the replacement name
        Copy the value under the chosen name
    Return the completed row`,python:`FUNCTION rename one field while keeping the other columns
    Start a fresh row
    For each field:
        If it has the old name, use the replacement name
        Copy the value under the chosen name
    Return the completed row`},example:`row = {"id": 7, "score": 0}
oldName = "id"
newName = "pupil"
Output = {"pupil": 7, "score": 0}`}],t=[{args:[{id:7,score:0},"id","pupil"],want:{pupil:7,score:0}},{args:[{x:null},"x","y"],want:{y:null}},{args:[{x:1,y:2},"y","z"],want:{x:1,z:2}}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
