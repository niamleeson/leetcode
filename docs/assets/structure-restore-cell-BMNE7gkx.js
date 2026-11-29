const e=`A row contains zeroes and ones. Ones are cells already used by the current path. Index next is valid and unused. Show both snapshots: the row just after picking that cell, and the row after undoing the choice. Return the snapshots in that order.

**Examples**

\`\`\`text
row = [1, 0, 0]
next = 2
Output = [[1, 0, 1], [1, 0, 0]]
\`\`\`

\`\`\`text
row = [0]
next = 0
Output = [[1], [0]]
\`\`\``,n=[{title:"Restore one grid choice before trying its sibling",intuition:"A mark belongs only to the branch that picked the cell. A sibling needs the original board.",hints:["When must you copy the marked state if you also need a restored state?"],approach:"Copy the row, mark the chosen cell and save a snapshot, then clear that mark for the second snapshot.",explanation:"Preserving older marks prevents a path from revisiting itself. Restoring the new mark lets another path use that location.",code:`function solve(row, next) {
    const used = row.slice();
    used[next] = 1;
    const inside = used.slice();
    used[next] = 0;
    return [inside, used];
}`,pythonCode:`def solve(row, nxt):
    used = row.copy()
    used[nxt] = 1
    inside = used.copy()
    used[nxt] = 0
    return [inside, used]`,englishPseudocode:{javascript:`FUNCTION restore one grid choice before trying its sibling
    Copy the path marks and mark the chosen cell as used.
    Save how the row looks inside the branch.
    Undo only that choice.
    Return the saved row and the restored row.`,python:`FUNCTION restore one grid choice before trying its sibling
    Copy the path marks and mark the chosen cell as used.
    Save how the row looks inside the branch.
    Undo only that choice.
    Return the saved row and the restored row.`},walkthrough:`The current marks are [1, 0, 0].
Choose cell 2 and save [1, 0, 1].
Clear its mark. The row is [1, 0, 0] again. Return both snapshots.`,pythonWalkthrough:`The current marks are [1, 0, 0].
Choose cell 2 and save [1, 0, 1].
Clear its mark. The row is [1, 0, 0] again. Return both snapshots.`,timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of cells in the row."},example:`row = [1, 0, 0]
next = 2
Output = [[1, 0, 1], [1, 0, 0]]`}],t=[{args:[[1,0,0],2],want:[[1,0,1],[1,0,0]]},{args:[[0],0],want:[[1],[0]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
