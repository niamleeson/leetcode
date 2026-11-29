const e="A nonempty rectangular grid gives nonnegative block heights. Return each column’s tallest height, from left to right.\n\n**Examples**\n\n```text\ngrid = [[1, 4], [3, 2]]\nOutput = [3, 4]\n```\n\n```text\ngrid = [[0, 2, 1]]\nOutput = [0, 2, 1]\n```",n=[{title:"Find the tallest stack in each column",intuition:"Each column owns one maximum. Every new row can improve each of those maxima independently.",approach:"Start each column’s peak at zero. For each row: For each column, compare its height with the peak for that column. Return the peaks in column order.",hints:["Use the column number to choose which maximum to update."],code:`function solve(grid) {
    const peaks = Array(grid[0].length).fill(0);
    for (const row of grid) {
        for (let c = 0; c < row.length; c++) peaks[c] = Math.max(peaks[c], row[c]);
    }
    return peaks;
}`,pythonCode:`def solve(grid):
    peaks = [0] * len(grid[0])
    for row in grid:
        for c, height in enumerate(row):
            peaks[c] = max(peaks[c], height)
    return peaks`,englishPseudocode:{javascript:`FUNCTION Find the tallest stack in each column with grid
    Start each column’s peak at zero.
    For each row:
        For each column, compare its height with the peak for that column.
    Return the peaks in column order.`,python:`FUNCTION Find the tallest stack in each column with grid
    Start each column’s peak at zero.
    For each row:
        For each column, compare its height with the peak for that column.
    Return the peaks in column order.`},walkthrough:`1. The initial peaks are [0, 0].
2. Row [1, 4] changes them to [1, 4].
3. Row [3, 2] raises the first peak only. Return [3, 4].`,pythonWalkthrough:`1. The initial peaks are [0, 0].
2. Row [1, 4] changes them to [1, 4].
3. Row [3, 2] raises the first peak only. Return [3, 4].`,explanation:"A height from another column never affects a column’s result.",timeComplexity:"O(R × C)",spaceComplexity:"O(C)",variables:{R:"number of rows",C:"number of columns"},example:`grid = [[1, 4], [3, 2]]
Output = [3, 4]`}],t=[{args:[[[1,4],[3,2]]],want:[3,4]},{args:[[[0,2,1]]],want:[0,2,1]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
