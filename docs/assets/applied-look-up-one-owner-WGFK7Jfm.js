const e=`Given an owner ID and a dictionary of IDs to names, return the matching name. Return null if no owner is present. IDs contain only uppercase letters. This models matching one left-table row to a unique right-table key.

**Examples**

\`\`\`text
id = "B"
names = {"A": "Ana", "B": "Bo"}
Output = "Bo"
\`\`\`

\`\`\`text
id = "Z"
names = {"A": "Ana"}
Output = null
\`\`\``,n=[{title:"Find the owner for one order",intuition:"The owner ID connects the order to a name.",approach:"Look for the order’s owner ID in the name directory. Return its name if present, otherwise return an empty database value.",hints:["A missing right-hand row produces a null field in a left join."],code:`function solve(id, names) {
    return names[id] ?? null;
}`,pythonCode:`def solve(id, names):
    return names.get(id)`,englishPseudocode:{javascript:`FUNCTION Find the owner for one order with id, names
    Look for the order’s owner ID in the name directory.
    Return its name if present, otherwise return an empty database value.`,python:`FUNCTION Find the owner for one order with id, names
    Look for the order’s owner ID in the name directory.
    Return its name if present, otherwise return an empty database value.`},walkthrough:`1. The requested ID is B.
2. The directory maps B to Bo. Return "Bo".`,pythonWalkthrough:`1. The requested ID is B.
2. The directory maps B to Bo. Return "Bo".`,explanation:"A unique owner ID ensures at most one match. JavaScript null and Python None represent the missing SQL field.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`id = "B"
names = {"A": "Ana", "B": "Bo"}
Output = "Bo"`}],t=[{args:["B",{A:"Ana",B:"Bo"}],want:"Bo"},{args:["Z",{A:"Ana"}],want:null},{args:["A",{}],want:null}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
