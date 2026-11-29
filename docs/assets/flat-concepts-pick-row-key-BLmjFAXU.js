const e=`Given the emails already seen and a new row with an email field, return whether this row should be kept when only the first row for each email survives. Emails are exact strings.

**Examples**

\`\`\`text
seen = ["x", "y"]
row = {"email": "y", "name": "New"}
Output = false
\`\`\`

\`\`\`text
seen = []
row = {"email": "x"}
Output = true
\`\`\``,a=[{title:"Remember one email address",intuition:"A duplicate is determined by the chosen key, so two different records can be duplicates for this operation.",hints:["Should a different name matter if the two email keys are identical?"],approach:"Read the chosen key and test membership before admitting the row.",code:`function solve(seen, row) {
    return !seen.includes(row.email);
}`,pythonCode:`def solve(seen, row):
    return row["email"] not in seen`,walkthrough:`The saved list contains x and y. The incoming row has email y and a new display name.
The key y was already seen, so return false.`,pythonWalkthrough:`The saved list contains x and y. The incoming row has email y and a new display name.
The key y was already seen, so return false.`,explanation:"Fields outside the key have no bearing on whether a row is a duplicate.",timeComplexity:"O(S + 1)",spaceComplexity:"O(1)",variables:{S:"number of saved email keys (string comparisons treated as single operations)"},englishPseudocode:{javascript:`FUNCTION remember one email address
    Read the email field from the row
    Return whether that email has not appeared among the saved keys`,python:`FUNCTION remember one email address
    Read the email field from the row
    Return whether that email has not appeared among the saved keys`},example:`seen = ["x", "y"]
row = {"email": "y", "name": "New"}
Output = false`}],n=[{args:[["x","y"],{email:"y",name:"New"}],want:!1},{args:[[],{email:"x"}],want:!0},{args:[["x"],{email:"z"}],want:!0}],t={descriptionMarkdown:e,solutions:a,cases:n};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
