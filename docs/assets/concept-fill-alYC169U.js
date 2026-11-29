const e=`Given a numeric column whose missing entries are null, return a copy with each missing entry set to replacement. A reading of zero is present.

**Examples**

\`\`\`text
values = [0, null, 3]
replacement = 7
Output = [0, 7, 3]
\`\`\`

\`\`\`text
values = []
replacement = 0
Output = []
\`\`\``,n=[{title:"Replace missing readings",intuition:"Only the explicit missing marker calls for a replacement.",approach:"Build a new column, substituting the replacement only where a reading is null.",hints:["How will you keep a measured zero?"],code:`function solve(values, replacement) {
    return values.map(value => value === null ? replacement : value);
}`,pythonCode:`def solve(values, replacement):
    return [replacement if value is None else value for value in values]`,englishPseudocode:{javascript:`FUNCTION replace missing readings
    For each reading:
        Use the replacement if the reading is missing
        Otherwise keep the reading as given
    Return the resulting column`,python:`FUNCTION replace missing readings
    For each reading:
        Use the replacement if the reading is missing
        Otherwise keep the reading as given
    Return the resulting column`},walkthrough:`For [0, null, 3] and replacement 7, keep 0.
Replace null with 7 and keep 3.
Return [0, 7, 3].`,pythonWalkthrough:`For [0, null, 3] and replacement 7, keep 0.
Replace null with 7 and keep 3.
Return [0, 7, 3].`,explanation:"Checking for the missing marker explicitly preserves valid readings such as zero.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of readings including the copied output"},example:`values = [0, null, 3]
replacement = 7
Output = [0, 7, 3]`}],a=[{args:[[0,null,3],7],want:[0,7,3]},{args:[[],0],want:[]},{args:[[null,null],0],want:[0,0]}],l={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,l as default,e as descriptionMarkdown,n as solutions};
