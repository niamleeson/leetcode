const t=`Reuse the previous exercise for every row. Match the counts from your full grid table before trying a board with a blocked square.

The input is a nonempty rectangular grid. Use 1 for blocked and 0 for open. Moves go right or down.

**Examples**

\`\`\`text
blocked = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
Output = 2
\`\`\`

\`\`\`text
blocked = [[1, 0]]
Output = 0
\`\`\`

\`\`\`text
blocked = [[0, 0], [0, 0]]
Output = 2
\`\`\``,e=[{title:"Count grid routes in one row of memory",intuition:"A one-row sweep preserves the count from above until its slot is updated. Blocking that slot removes all paths into this square.",approach:"Seed the first slot, then advance the same array through all input rows. Clear a slot at an obstacle.",hints:["What should happen to the saved count when a square is blocked?"],code:`function solve(blocked) {
    let cols = blocked[0].length;
    let counts = Array(cols).fill(0);
    counts[0] = 1;
    for (const row of blocked) {
        for (let c = 0; c < cols; c++) {
            if (row[c]) {
                counts[c] = 0;
            } else {
                if (c > 0) {
                    counts[c] += counts[c - 1];
                }
            }
        }
    }
    return counts.at(-1);
}`,pythonCode:`def solve(blocked):
    cols = len(blocked[0])
    counts = [0] * cols
    counts[0] = 1
    for row in blocked:
        for c in range(cols):
            if row[c]:
                counts[c] = 0
            elif c > 0:
                counts[c] += counts[c-1]
    return counts[-1]`,englishPseudocode:{javascript:`FUNCTION count grid routes with one saved row
    Put a single starting route in the first slot
    For each grid row, scan its columns from left to right:
        Clear the count at any obstacle
        At any other square after the first column, add routes arriving from the left
    Return the last count`,python:`FUNCTION count grid routes with one saved row
    Put a single starting route in the first slot
    For each grid row, scan its columns from left to right:
        Clear the count at any obstacle
        At any other square after the first column, add routes arriving from the left
    Return the last count`},walkthrough:`1. Begin with [1,0,0].
2. On the open top row the updates produce [1,1,1].
3. On row 1 keep the left count, clear the center obstacle, and add 0 at the right: [1,0,1].
4. On the last row the counts are [1,1,2]. Return 2.`,pythonWalkthrough:`1. Begin with [1,0,0].
2. On the open top row the updates produce [1,1,1].
3. On row 1 keep the left count, clear the center obstacle, and add 0 at the right: [1,0,1].
4. On the last row the counts are [1,1,2]. Return 2.`,explanation:"The saved row has two meanings during a sweep. Already-updated slots are current-row counts, and all later slots still hold previous-row counts.",timeComplexity:"O(R × C)",spaceComplexity:"O(C)",variables:{R:"Number of grid rows.",C:"Number of grid columns."},example:`blocked = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
Output = 2`}],n=[{args:[[[0,0,0],[0,1,0],[0,0,0]]],want:2},{args:[[[1,0]]],want:0},{args:[[[0,0],[0,0]]],want:2}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
