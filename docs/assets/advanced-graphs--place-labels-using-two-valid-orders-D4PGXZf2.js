const e=`The row and column orders are permutations of labels 1 through k. Return a k by k matrix with each label at its row and column positions, and zero elsewhere.

**Examples**

\`\`\`text
rows = [3, 1, 2]
cols = [2, 3, 1]
Output = [[0, 3, 0], [0, 0, 1], [2, 0, 0]]
\`\`\`

\`\`\`text
rows = [1]
cols = [1]
Output = [[1]]
\`\`\``,n=[{title:"Place labels using two valid orders",intuition:"The position in the row order and the position in the column order independently fix the two coordinates of a label.",approach:"Index the column order and place every label while walking the row order.",hints:["Which order decides the horizontal position of label 3?"],code:`function solve(rows, cols) {
    const k = rows.length;
    const col = new Map(cols.map((label, i) => [label, i]));
    const matrix = Array.from({length: k}, () => Array(k).fill(0));
    for (let r = 0; r < k; r++) {
        const label = rows[r];
        matrix[r][col.get(label)] = label;
    }
    return matrix;
}`,pythonCode:`def solve(rows, cols):
    k = len(rows)
    col = {label: i for i, label in enumerate(cols)}
    matrix = [[0] * k for _ in range(k)]
    for r, label in enumerate(rows):
        matrix[r][col[label]] = label
    return matrix`,englishPseudocode:{javascript:`FUNCTION place labels using two valid orders
    Record the column position of every label
    Prepare a square matrix filled with zeros
    For each label in row order:
        Place it where its current row meets its recorded column
    Return the completed matrix`,python:`FUNCTION place labels using two valid orders
    Record the column position of every label
    Prepare a square matrix filled with zeros
    For each label in row order:
        Place it where its current row meets its recorded column
    Return the completed matrix`},walkthrough:`Rows [3,1,2], columns [2,3,1].
Place 3 at [0,1], 1 at [1,2], and 2 at [2,0].
Return [[0,3,0],[0,0,1],[2,0,0]].`,pythonWalkthrough:`Rows [3,1,2], columns [2,3,1].
Place 3 at [0,1], 1 at [1,2], and 2 at [2,0].
Return [[0,3,0],[0,0,1],[2,0,0]].`,explanation:"Topologically sort the row constraints and column constraints separately to produce these orders. A cycle in either invalidates the placement.",timeComplexity:"O(K²)",spaceComplexity:"O(K²)",variables:{K:"number of labels and side length of the matrix"},example:`rows = [3, 1, 2]
cols = [2, 3, 1]
Output = [[0, 3, 0], [0, 0, 1], [2, 0, 0]]`}],o=[{args:[[3,1,2],[2,3,1]],want:[[0,3,0],[0,0,1],[2,0,0]]},{args:[[1],[1]],want:[[1]]}],r={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,n as solutions};
