const e=`Requirements are IDs zero through n minus one. Each row lists distinct valid requirement IDs. Return whether some subset of the nonempty rows covers every requirement exactly once. Use at most ten rows.

**Examples**

\`\`\`text
n = 3
rows = [[0, 1], [0], [1, 2]]
Output = true
\`\`\`

\`\`\`text
n = 2
rows = [[0]]
Output = false
\`\`\``,r=[{title:"Cover every badge requirement exactly once",intuition:"Every exact solution must contain one compatible row covering the first missing requirement.",hints:["What information needs restoring when a row cannot be extended?"],approach:"Branch on rows covering a single chosen missing requirement and reject intersecting rows.",explanation:"The first uncovered requirement forces progress; trying all its compatible rows preserves every possible exact solution.",code:`function solve(n, rows) {
    const covered = new Set();
    function search() {
        if (covered.size === n) return true;
        let first = 0;
        while (covered.has(first)) first++;
        for (const row of rows) {
            if (!row.includes(first) || row.some(col => covered.has(col))) continue;
            for (const col of row) covered.add(col);
            if (search()) return true;
            for (const col of row) covered.delete(col);
        }
        return false;
    }
    return search();
}`,pythonCode:`def solve(n, rows):
    covered = set()
    def search():
        if len(covered) == n:
            return True
        first = next(i for i in range(n) if i not in covered)
        for row in rows:
            if first not in row or any(col in covered for col in row):
                continue
            covered.update(row)
            if search():
                return True
            covered.difference_update(row)
        return False
    return search()`,englishPseudocode:{javascript:`FUNCTION cover every badge requirement exactly once
    If every requirement is covered, accept this selection
    Choose the first uncovered requirement
    Try each row that includes it and touches no covered requirement:
        Mark this row’s requirements and search for the rest
        If that search succeeds, accept; otherwise undo the marks
    Reject when every possible row fails`,python:`FUNCTION cover every badge requirement exactly once
    If every requirement is covered, accept this selection
    Choose the first uncovered requirement
    Try each row that includes it and touches no covered requirement:
        Mark this row’s requirements and search for the rest
        If that search succeeds, accept; otherwise undo the marks
    Reject when every possible row fails`},walkthrough:"With requirements 0, 1, 2 and rows [[0,1],[0],[1,2]], try [0,1] first. No nonoverlapping row can supply 2, so undo it. Try [0], then [1,2]. Every requirement is covered once. Return true.",pythonWalkthrough:"With requirements 0, 1, 2 and rows [[0,1],[0],[1,2]], try [0,1] first. No nonoverlapping row can supply 2, so undo it. Try [0], then [1,2]. Every requirement is covered once. Return true.",timeComplexity:"O((N + S + 1) * 2^R)",spaceComplexity:"O(N + R)",variables:{N:"number of requirements",R:"number of rows",S:"total number of requirement IDs in all rows"},example:`n = 3
rows = [[0, 1], [0], [1, 2]]
Output = true`}],n=[{args:[3,[[0,1],[0],[1,2]]],want:!0},{args:[2,[[0]]],want:!1}],t={descriptionMarkdown:e,solutions:r,cases:n};export{n as cases,t as default,e as descriptionMarkdown,r as solutions};
