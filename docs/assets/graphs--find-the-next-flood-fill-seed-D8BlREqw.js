const e="The grid uses 1 for fresh land, 2 for already visited land and 0 for water. Return the first fresh cell in row-major order or an empty list.\n\n**Examples**\n\n```text\ngrid = [[2, 2, 0], [0, 0, 1]]\nOutput = [1, 2]\n```\n\n```text\ngrid = [[2, 0]]\nOutput = []\n```",n=[{title:"Find the next flood-fill seed",intuition:"After a complete flood fill, any remaining fresh land belongs to a different island.",approach:"Scan rows from top to bottom and columns from left to right for fresh land.",hints:["Which cell value can begin a new island?"],code:`function solve(grid) {
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            if (grid[r][c] === 1) return [r, c];
        }
    }
    return [];
}`,pythonCode:`def solve(grid):
    for r, row in enumerate(grid):
        for c, cell in enumerate(row):
            if cell == 1:
                return [r, c]
    return []`,englishPseudocode:{javascript:`FUNCTION find the next flood-fill seed
    Inspect each row from the top
        Inspect its cells from the left
            Return the coordinates of the first fresh land cell
    Return an empty list after checking the whole grid`,python:`FUNCTION find the next flood-fill seed
    Inspect each row from the top
        Inspect its cells from the left
            Return the coordinates of the first fresh land cell
    Return an empty list after checking the whole grid`},walkthrough:`Grid [[2,2,0],[0,0,1]].
Skip the filled island and the water.
The first remaining land is [1,2].`,pythonWalkthrough:`Grid [[2,2,0],[0,0,1]].
Skip the filled island and the water.
The first remaining land is [1,2].`,explanation:"In the full island counter, continue scanning once after each flood and increment the count once per new seed.",timeComplexity:"O(R × C)",spaceComplexity:"O(1)",variables:{R:"number of rows",C:"number of columns"},example:`grid = [[2, 2, 0], [0, 0, 1]]
Output = [1, 2]`}],t=[{args:[[[2,2,0],[0,0,1]]],want:[1,2]},{args:[[[2,0]]],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
