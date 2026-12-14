const r=2088,e="2026-12-14",t={kind:"same-approach",summary:"Both solutions compute each apex’s contribution from three neighboring cells and repeat the scan in the opposite direction.",details:["The catalog keeps a full grid of counts. Its value for a fertile cell is the number of heights at least 2 that fit there, and it assigns −1 to barren cells.","The daily solutions store actual heights, with zero for barren cells and one for a single fertile cell. Subtracting one gives the count at a fertile apex. Two rows of heights suffice for each pass."]},o=[{title:"Count pyramid heights one row at a time",code:`var countPyramids = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    function countDirection(start, stop, step) {
        let previous = Array(cols + 2).fill(0);
        let count = 0;

        for (let r = start; r !== stop; r += step) {
            const current = Array(cols + 2).fill(0);
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 0) continue;

                const height = 1 + Math.min(previous[c], previous[c + 1], previous[c + 2]);
                current[c + 1] = height;
                count += height - 1;
            }
            previous = current;
        }
        return count;
    }

    return countDirection(rows - 1, -1, -1) + countDirection(0, rows, 1);
};`,pythonCode:`class Solution:
    def countPyramids(self, grid: list[list[int]]) -> int:
        cols = len(grid[0])

        def count_direction(rows):
            previous = [0] * (cols + 2)
            count = 0

            for row in rows:
                current = [0] * (cols + 2)
                for c, cell in enumerate(row):
                    if cell == 0:
                        continue

                    height = 1 + min(previous[c], previous[c + 1], previous[c + 2])
                    current[c + 1] = height
                    count += height - 1
                previous = current

            return count

        return count_direction(reversed(grid)) + count_direction(grid)`,intuition:"Picture a fertile apex above a row of three fertile cells. That makes a pyramid of height 2. To grow it taller, the three cells below must each support a smaller pyramid. The shortest of those three limits how far the whole shape can grow.",approach:"For upright pyramids, visit rows from bottom to top. Save the tallest pyramid at each column in the previous row. A barren cell has height zero. A fertile cell has height one plus the smallest of the heights below-left, directly below, and below-right. Add height minus one for each fertile apex. Repeat from top to bottom to count inverse pyramids.",hints:["For an upright pyramid of height 2, which three cells have to be fertile immediately below the apex? What happens if just the middle cell is barren?","If the tallest pyramid at an apex has height 4, which smaller heights at the same apex also count?","Which row supplies the heights for an upright apex? Which row supplies them for an inverse apex?"],englishPseudocode:{javascript:`FUNCTION count all fertile pyramids
    Define how to count in one direction
        Start with a row of zero heights and a count of zero
        For each grid row in the chosen order
            Start a new row of zero heights with a spare zero at each edge
            For each fertile cell in the row
                Read the previous heights one column left, straight ahead, and one column right
                Add one to the smallest of those three heights
                Save that height at this column in the new row
                Add the height minus one to the count
            Use the new row as the previous row for the next step
        Return the count for this direction

    Count bottom to top for pyramids with a top apex
    Count top to bottom for pyramids with a bottom apex
    Return the sum of the two counts`,python:`CLASS Solution
    FUNCTION count all fertile pyramids
        Define how to count in one direction
            Start with a row of zero heights and a count of zero
            For each grid row in the chosen order
                Start a new row of zero heights with a spare zero at each edge
                For each fertile cell in the row
                    Read the previous heights one column left, straight ahead, and one column right
                    Add one to the smallest of those three heights
                    Save that height at this column in the new row
                    Add the height minus one to the count
                Use the new row as the previous row for the next step
            Return the count for this direction

        Count bottom to top for pyramids with a top apex
        Count top to bottom for pyramids with a bottom apex
        Return the sum of the two counts`},explanation:`Fix an upright apex and a proposed height H of at least 2. Remove its top cell. Three smaller pyramids of height H − 1, rooted at the adjacent left, center, and right cells in the next row, together cover everything that remains. Each smaller pyramid lies entirely inside the original shape. All three must therefore fit, and when they fit, their union plus the apex fills the required plot. This is why the shortest support determines the height. A zero in the middle can block a plot even when both diagonals are fertile.

A fertile apex with maximum height H has one plot at each height from 2 through H, giving H − 1. Height 1 is a single cell and contributes zero. Reversing the row order applies the same argument to inverse pyramids. The zero at each end of the height row represents land outside the grid.`,timeComplexity:"O(R × C)",spaceComplexity:"O(C) auxiliary space",variables:{R:"number of rows in the grid",C:"number of columns in each row"},timeComplexityBreakdown:{variables:"R is the number of rows and C is the number of columns.",phases:[{label:"Scan R rows from bottom to top, recording one height per cell",cost:"O(R × C)"},{label:"Scan the same cells from top to bottom to count inverse plots",cost:"O(R × C)"}],simplifications:["O(R × C) + O(R × C) = O(R × C). Each fertile cell needs three height reads, one minimum, and a count update."],note:"Only the previous and current height rows are needed. Each holds C heights plus two zero padding cells."},example:`grid = [[0,0,1,0,0], [0,1,1,1,0], [1,1,1,1,1]]
Output = 6`,walkthrough:`Use these three grid rows, from top to bottom:
0 0 1 0 0
0 1 1 1 0
1 1 1 1 1

1. Count upright pyramids from the bottom up. Each fertile bottom cell has height 1, giving heights [1, 1, 1, 1, 1]. This row contributes 0.
2. In the middle row the three fertile cells each sit above three ones. Their heights are [0, 2, 2, 2, 0]. Each height 2 contributes one pyramid, for 3 so far.
3. The top-center cell sees heights 2, 2, and 2 below it. Its height is 3. The height-2 pyramid stops at the middle row. The height-3 pyramid uses all five bottom cells. This apex adds 2, bringing the upright count to 5.
4. Start fresh for inverse pyramids and scan from the top down. The top row has heights [0, 0, 1, 0, 0]. In the middle row no cell has three fertile supports above it, so the heights are [0, 1, 1, 1, 0]. Neither row contributes a plot.
5. In the bottom row only the center cell sees three positive heights above it. The heights are [1, 1, 2, 1, 1], giving one inverse pyramid. Return 5 + 1 = 6.`,pythonWalkthrough:`Use these three grid rows, from top to bottom:
0 0 1 0 0
0 1 1 1 0
1 1 1 1 1

1. Count upright pyramids from the bottom up. Each fertile bottom cell has height 1, giving heights [1, 1, 1, 1, 1]. This row contributes 0.
2. In the middle row the three fertile cells each sit above three ones. Their heights are [0, 2, 2, 2, 0]. Each height 2 contributes one pyramid, for 3 so far.
3. The top-center cell sees heights 2, 2, and 2 below it. Its height is 3. The height-2 pyramid stops at the middle row. The height-3 pyramid uses all five bottom cells. This apex adds 2, bringing the upright count to 5.
4. Start fresh for inverse pyramids and scan from the top down. The top row has heights [0, 0, 1, 0, 0]. In the middle row no cell has three fertile supports above it, so the heights are [0, 1, 1, 1, 0]. Neither row contributes a plot.
5. In the bottom row only the center cell sees three positive heights above it. The heights are [1, 1, 2, 1, 1], giving one inverse pyramid. Return 5 + 1 = 6.`}],i={id:2088,date:e,comparison:t,solutions:o};export{t as comparison,e as date,i as default,r as id,o as solutions};
