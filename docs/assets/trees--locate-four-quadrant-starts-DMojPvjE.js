const t=`Given the top-left row and column of a square with even side length at least two, return the top-left coordinates of its four equal quadrants in top-left, top-right, bottom-left, bottom-right order.

**Examples**

\`\`\`text
row = 2
col = 4
size = 4
Output = [[2, 4], [2, 6], [4, 4], [4, 6]]
\`\`\`

\`\`\`text
row = 0
col = 0
size = 2
Output = [[0, 0], [0, 1], [1, 0], [1, 1]]
\`\`\``,e=[{title:"Locate four quadrant starts",intuition:"The middle row and middle column split an even square into four nonoverlapping regions.",approach:"Add half the side length independently to the row and column.",hints:["Only the bottom starts change row, and only the right starts change column."],code:`function solve(row, col, size) {
    let half = Math.floor((size) / (2));
    return [[row, col], [row, col + half], [row + half, col], [row + half, col + half]];
}`,pythonCode:`def solve(row, col, size):
    half = size // 2
    return [[row,col],[row,col+half],[row+half,col],[row+half,col+half]]`,englishPseudocode:{javascript:`FUNCTION subdivide a square into quarters
    Halve its side length
    Use the original corner and move right by half for the top pair
    Move both top starts down by half for the bottom pair
    Return the corners in reading order`,python:`FUNCTION subdivide a square into quarters
    Halve its side length
    Use the original corner and move right by half for the top pair
    Move both top starts down by half for the bottom pair
    Return the corners in reading order`},walkthrough:`1. The square starts at (2,4) with side 4. Each quarter has side 2.
2. The top starts are (2,4) and (2,6).
3. The bottom starts are (4,4) and (4,6). Return all four.`,pythonWalkthrough:`1. The square starts at (2,4) with side 4. Each quarter has side 2.
2. The top starts are (2,4) and (2,6).
3. The bottom starts are (4,4) and (4,6). Return all four.`,explanation:"Passing a start and side length lets recursive calls inspect each region without copying that region into a new grid.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`row = 2
col = 4
size = 4
Output = [[2, 4], [2, 6], [4, 4], [4, 6]]`}],o=[{args:[2,4,4],want:[[2,4],[2,6],[4,4],[4,6]]},{args:[0,0,2],want:[[0,0],[0,1],[1,0],[1,1]]}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
