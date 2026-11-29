const e=`Queens already occupy different columns in successive rows starting at zero. Decide whether the proposed column in the next row shares a column or diagonal with any earlier queen.

**Examples**

\`\`\`text
columns = [1, 3]
column = 0
Output = true
\`\`\`

\`\`\`text
columns = [1]
column = 2
Output = false
\`\`\`

\`\`\`text
columns = [1]
column = 1
Output = false
\`\`\``,n=[{title:"Check one queen placement",intuition:"Two queens share a diagonal precisely when their horizontal and vertical separations are equal.",approach:"Compare the proposed queen with each earlier row and reject the first shared column or diagonal.",hints:["What are the two distances between squares on a diagonal?"],code:`function solve(columns, column) {
    const row = columns.length;
    for (let r = 0; r < row; r++) {
        if (columns[r] === column) return false;
        if (Math.abs(columns[r] - column) === row - r) return false;
    }
    return true;
}`,pythonCode:`def solve(columns, column):
    row = len(columns)
    for r, earlier in enumerate(columns):
        if earlier == column or abs(earlier - column) == row - r:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION check one queen placement
    For each earlier queen:
        Reject a matching column
        Reject equal vertical and horizontal distances
    Accept the placement if every queen passes both checks`,python:`FUNCTION check one queen placement
    For each earlier queen:
        Reject a matching column
        Reject equal vertical and horizontal distances
    Accept the placement if every queen passes both checks`},walkthrough:`Existing columns [1,3], proposed column 0 in row 2.
Relative to row 0: gaps are 2 and 1.
Relative to row 1: gaps are 1 and 3.
Columns differ in both comparisons, so return true.`,pythonWalkthrough:`Existing columns [1,3], proposed column 0 in row 2.
Relative to row 0: gaps are 2 and 1.
Relative to row 1: gaps are 1 and 3.
Columns differ in both comparisons, so return true.`,explanation:"Trying at most one queen per new row already enforces the row constraint.",timeComplexity:"O(Q)",spaceComplexity:"O(1)",variables:{Q:"number of queens already placed"},example:`columns = [1, 3]
column = 0
Output = true`}],o=[{args:[[1,3],0],want:!0},{args:[[1],2],want:!1},{args:[[1],1],want:!1}],a={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,a as default,e as descriptionMarkdown,n as solutions};
