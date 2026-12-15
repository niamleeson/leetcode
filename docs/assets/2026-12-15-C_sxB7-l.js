const n=1992,e="2026-12-15",t={kind:"same-approach",summary:"Both solutions recognize a group by its top-left corner and trace two edges to find the opposite corner.",details:["The catalog follows the left edge down, then the bottom edge right. The daily solutions measure the left and top edges from the same starting cell. A filled rectangle has the same rightmost column on both rows.","Both versions read the grid directly and output one record per group in row order. Neither needs a separate collection of visited cells."]},o=[{title:"Find each top-left corner and follow two edges",code:`var findFarmland = function(land) {
    const rows = land.length;
    const cols = land[0].length;
    const groups = [];

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (land[row][col] === 0) continue;
            if (row > 0 && land[row - 1][col] === 1) continue;
            if (col > 0 && land[row][col - 1] === 1) continue;

            let bottom = row;
            while (bottom + 1 < rows && land[bottom + 1][col] === 1) {
                bottom++;
            }
            let right = col;
            while (right + 1 < cols && land[row][right + 1] === 1) {
                right++;
            }
            groups.push([row, col, bottom, right]);
        }
    }

    return groups;
};`,pythonCode:`class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        rows, cols = len(land), len(land[0])
        groups = []

        for row in range(rows):
            for col in range(cols):
                if land[row][col] == 0:
                    continue
                if row > 0 and land[row - 1][col] == 1:
                    continue
                if col > 0 and land[row][col - 1] == 1:
                    continue

                bottom = row
                while bottom + 1 < rows and land[bottom + 1][col] == 1:
                    bottom += 1
                right = col
                while right + 1 < cols and land[row][right + 1] == 1:
                    right += 1
                groups.append([row, col, bottom, right])

        return groups`,intuition:"A filled rectangle has one farmland cell with open space directly above and directly to its left. That cell is its top-left corner. Standing there, you can read the rectangle’s height by following its left edge and its width by following its top edge.",approach:"Scan the grid row by row. Skip a forest cell or a farmland cell with farmland immediately above or to its left. At each remaining cell, walk down its column to the last connected 1 and right along its row to the last connected 1. Append the starting row and column followed by the last row and column. Continue scanning for the next corner.",hints:["In a filled rectangle, which cell has neither farmland above it nor farmland to its left? Treat the outer border as open space.","Once you find that cell, which two straight walks tell you the farthest row and column occupied by its group?","For a one-cell group, what should both corners be? Check the next cell before moving so your coordinates stay on farmland."],englishPseudocode:{javascript:`FUNCTION find the corners of every farmland group
    Start with an empty list of groups

    Visit each row from top to bottom
        Visit each column in that row from left to right
            Skip forest cells
            Skip a farmland cell if it has farmland directly above it or directly to its left

            Start the bottom row and right column at this cell
            While the next cell down the left edge exists and is farmland
                Move the bottom row down one
            While the next cell along the top edge exists and is farmland
                Move the right column right one
            Record the starting row, starting column, bottom row, and right column

    Return the list of groups`,python:`CLASS Solution
    FUNCTION find the corners of every farmland group
        Start with an empty list of groups

        Visit each row from top to bottom
            Visit each column in that row from left to right
                Skip forest cells
                Skip a farmland cell if it has farmland directly above it or directly to its left

                Start the bottom row and right column at this cell
                While the next cell down the left edge exists and is farmland
                    Move the bottom row down one
                While the next cell along the top edge exists and is farmland
                    Move the right column right one
                Record the starting row, starting column, bottom row, and right column

        Return the list of groups`},explanation:`Every cell below its group’s top row has farmland above it. Every top-row cell past the first column has farmland to its left. At the top-left corner, either neighbor is forest or outside the grid because different groups cannot share an edge. Scanning all cells therefore starts exactly once per group. Groups may touch diagonally, which leaves the two neighbor checks unchanged.

Every column of a filled rectangle has the same bottom row, and every row has the same rightmost column. Measuring the left and top edges yields the bottom-right corner directly. A one-cell group repeats its starting coordinates. If the grid is all forest, the result list stays empty.`,timeComplexity:"O(R × C)",spaceComplexity:"O(1) auxiliary space, plus O(G) for the output",variables:{R:"number of rows in land",C:"number of columns in land",G:"number of farmland groups"},timeComplexityBreakdown:{variables:"R and C are the grid dimensions. G is the number of rectangles returned.",phases:[{label:"Check each of the R × C cells for a top-left corner",cost:"O(R × C)"},{label:"Walk the top and left edges once per group and record its corners",cost:"O(R × C) across all groups"}],simplifications:["Each successful edge step reaches a distinct farmland cell across all edge walks. Each group adds two stopping checks and one output record. With G at most R × C, the total is O(R × C)."],note:"The scan only reads the grid. A few indices take constant auxiliary space, and the result stores four integers per group."},example:`land = [[1,1,0,0,1], [1,1,0,0,0], [0,0,1,1,1]]
Output = [[0,0,1,1], [0,4,0,4], [2,2,2,4]]`,walkthrough:`Use this grid. Rows and columns start at zero.
1 1 0 0 1
1 1 0 0 0
0 0 1 1 1

1. At (0, 0) there is farmland and both the top and left neighbors lie outside the grid. Down column 0 the last 1 is in row 1. Across row 0 the last consecutive 1 is in column 1. Record [0, 0, 1, 1]. Cell (0, 1) has farmland on its left, so the scan moves on.
2. At (0, 4) both edges have length one. The next cell down is forest, and the next cell to the right is outside the grid. Record [0, 4, 0, 4]. A single cell supplies both corners.
3. In row 1 the two farmland cells each have farmland above them. The rest of the row is forest, so this row starts no groups.
4. At (2, 2) the cells above and to the left are forest. The diagonal 1 at (1, 1) belongs to the first group. This new group reaches columns 3 and 4 along row 2, with no row below. Record [2, 2, 2, 4]. The last two cells have farmland on their left.
5. Return [[0, 0, 1, 1], [0, 4, 0, 4], [2, 2, 2, 4]]. Each coordinate is the row or column of a farmland cell, including the last cell on each edge.`,pythonWalkthrough:`Use this grid. Rows and columns start at zero.
1 1 0 0 1
1 1 0 0 0
0 0 1 1 1

1. At (0, 0) there is farmland and both the top and left neighbors lie outside the grid. Down column 0 the last 1 is in row 1. Across row 0 the last consecutive 1 is in column 1. Record [0, 0, 1, 1]. Cell (0, 1) has farmland on its left, so the scan moves on.
2. At (0, 4) both edges have length one. The next cell down is forest, and the next cell to the right is outside the grid. Record [0, 4, 0, 4]. A single cell supplies both corners.
3. In row 1 the two farmland cells each have farmland above them. The rest of the row is forest, so this row starts no groups.
4. At (2, 2) the cells above and to the left are forest. The diagonal 1 at (1, 1) belongs to the first group. This new group reaches columns 3 and 4 along row 2, with no row below. Record [2, 2, 2, 4]. The last two cells have farmland on their left.
5. Return [[0, 0, 1, 1], [0, 4, 0, 4], [2, 2, 2, 4]]. Each coordinate is the row or column of a farmland cell, including the last cell on each edge.`}],r={id:1992,date:e,comparison:t,solutions:o};export{t as comparison,e as date,r as default,n as id,o as solutions};
