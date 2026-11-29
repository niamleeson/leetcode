const e=`Each candidate row lists its requirements. You have picked one valid row index. Return the indices of remaining rows that share no requirements with the chosen row. A shared requirement would be covered twice.

**Examples**

\`\`\`text
rows = [[0, 2], [1], [2, 3], [4]]
picked = 0
Output = [1, 3]
\`\`\`

\`\`\`text
rows = [[1], [1]]
picked = 1
Output = []
\`\`\``,n=[{title:"Remove conflicting exact-cover choices",intuition:"Choosing a row claims each of its columns and makes all overlapping rows unavailable.",hints:["What can you remember once to test every other row?"],approach:"Remember all columns covered by the chosen row, then keep each other row whose columns are all unused.",explanation:"This is the cover step in Algorithm X. A recursive solver repeats it and restores choices when backtracking.",code:`function solve(rows, picked) {
    const used = new Set(rows[picked]);
    const remaining = [];
    for (let i = 0; i < rows.length; i++) {
        if (i !== picked && rows[i].every(col => !used.has(col))) {
            remaining.push(i);
        }
    }
    return remaining;
}`,pythonCode:`def solve(rows, picked):
    used = set(rows[picked])
    remaining = []
    for i, row in enumerate(rows):
        if i != picked and all(col not in used for col in row):
            remaining.append(i)
    return remaining`,englishPseudocode:{javascript:`FUNCTION remove conflicting exact-cover choices
    Remember the requirements covered by the selected row.
    For every other row:
        If it avoids every claimed requirement:
            Save it as a possible future choice.
    Return the surviving choices.`,python:`FUNCTION remove conflicting exact-cover choices
    Remember the requirements covered by the selected row.
    For every other row:
        If it avoids every claimed requirement:
            Save it as a possible future choice.
    Return the surviving choices.`},walkthrough:`Choosing row 0 claims 0 and 2. Skip the chosen row.
Row 1 needs only 1. Keep it.
Row 2 needs 2 and 3, so discard it.
Row 3 needs 4 alone. Return [1, 3].`,pythonWalkthrough:`Choosing row 0 claims 0 and 2. Skip the chosen row.
Row 1 needs only 1. Keep it.
Row 2 needs 2 and 3, so discard it.
Row 3 needs 4 alone. Return [1, 3].`,timeComplexity:"O(R + E)",spaceComplexity:"O(R + E)",variables:{R:"Number of rows.",E:"Total requirement entries across the rows."},example:`rows = [[0, 2], [1], [2, 3], [4]]
picked = 0
Output = [1, 3]`}],o=[{args:[[[0,2],[1],[2,3],[4]],0],want:[1,3]},{args:[[[1],[1]],1],want:[]},{args:[[[],[1]],0],want:[1]}],r={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,n as solutions};
