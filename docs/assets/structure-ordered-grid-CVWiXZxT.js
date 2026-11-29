const e=`Every row has the same positive number of entries. Reading the nonempty grid left to right and then top to bottom would give a sorted list with distinct integers. Return whether target occurs, without copying the rows into another list.

**Examples**

\`\`\`text
grid = [[1, 3], [5, 7]]
target = 5
Output = true
\`\`\`

\`\`\`text
grid = [[1, 3], [5, 7]]
target = 4
Output = false
\`\`\``,t=[{title:"Find a target in row-major sorted cells",intuition:"The middle position of the imagined list is an actual cell. Reading it lets you discard a whole half.",hints:["How many columns must you pass to advance one full row?"],approach:"Binary-search the flat positions and translate each middle position into a row and column.",explanation:"The global row-major ordering makes each half-discard safe.",code:`function solve(grid, target) {
    const cols = grid[0].length;
    let lo = 0;
    let hi = grid.length * cols - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const value = grid[Math.floor(mid / cols)][mid % cols];
        if (value === target) return true;
        if (value < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,pythonCode:`def solve(grid, target):
    cols = len(grid[0])
    lo, hi = 0, len(grid) * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = grid[mid // cols][mid % cols]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,englishPseudocode:{javascript:`FUNCTION find a target in row-major sorted cells
    Begin with all flat positions as candidates.
    While at least one position remains:
        Read the middle position by locating its row and column.
        If its value is the target, report success.
        If its value is smaller, keep only the larger half.
        Otherwise keep only the smaller half.
    Report that the target is absent.`,python:`FUNCTION find a target in row-major sorted cells
    Begin with all flat positions as candidates.
    While at least one position remains:
        Read the middle position by locating its row and column.
        If its value is the target, report success.
        If its value is smaller, keep only the larger half.
        Otherwise keep only the smaller half.
    Report that the target is absent.`},walkthrough:`Flat positions 0–3 are possible.
Position 1 means row 0, column 1. Its value 3 is too small. Keep 2–3.
Position 2 means row 1, column 0. Its value 5 matches. Return true.`,pythonWalkthrough:`Flat positions 0–3 are possible.
Position 1 means row 0, column 1. Its value 3 is too small. Keep 2–3.
Position 2 means row 1, column 0. Its value 5 matches. Return true.`,timeComplexity:"O(log (R × C))",spaceComplexity:"O(1)",variables:{R:"Number of rows.",C:"Number of columns."},example:`grid = [[1, 3], [5, 7]]
target = 5
Output = true`}],n=[{args:[[[1,3],[5,7]],5],want:!0},{args:[[[1,3],[5,7]],4],want:!1},{args:[[[0]],0],want:!0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
